# ARCHITECTURE

## 1. High-level diagram
```
 Browser (React, Vite)                 Vercel
 ┌──────────────────────┐   /api/*   ┌──────────────────────────┐
 │  client.vercel.app   │ ─────────▶ │ rewrite → Render API URL │
 └──────────────────────┘            └────────────┬─────────────┘
                                                  ▼
                                   Render (Express API, Node)
                                   ┌────────────────────────────┐
                                   │ routes → controllers →      │
                                   │ services → models           │
                                   │                             │
                                   │ marketService ──▶ node-cache│
                                   └──────┬──────────────┬───────┘
                                          ▼              ▼
                                  MongoDB Atlas     CoinGecko Demo API
                                  (users, txns,     (prices, charts)
                                   watchlist,
                                   market snapshot)
```

## 2. Why the Vercel proxy?
The client (`*.vercel.app`) and API (`*.onrender.com`) are different sites. Browsers increasingly block third-party cookies, which would break login. A rewrite in `client/vercel.json` sends `/api/*` to Render, so the browser sees one origin and the httpOnly cookie works.

```json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://coinpulse-api-3mje.onrender.com/api/:path*" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
In local dev, Vite's `server.proxy` does the same job (`/api` → `http://localhost:5050`).

## 3. Folder structure (monorepo)
```
coinpulse/
├── CLAUDE.md
├── README.md
├── docs/                      # all planning docs
├── client/
│   ├── vercel.json
│   ├── .env.example
│   └── src/
│       ├── main.jsx, App.jsx
│       ├── routes/            # page components (Dashboard, Markets, CoinDetail, ...)
│       ├── components/
│       │   ├── ui/            # shadcn/ui components
│       │   └── ...            # StatCard, ChangePill, CoinCell, Sparkline, ...
│       ├── features/          # auth/, market/, watchlist/, portfolio/  (hooks + api per feature)
│       ├── lib/               # axios instance, formatters, queryClient
│       └── index.css          # design tokens
└── server/
    ├── .env.example
    └── src/
        ├── server.js          # starts app, connects DB
        ├── app.js             # express app, middleware, routes
        ├── config/            # env.js (validated with zod), db.js
        ├── routes/            # auth, market, watchlist, transactions, portfolio
        ├── controllers/
        ├── services/          # marketService (CoinGecko + cache), portfolioService (P/L math)
        ├── models/            # User, Watchlist, Transaction, MarketSnapshot
        ├── middleware/        # requireAuth, validate, errorHandler, notFound
        └── utils/             # AppError
```

## 4. Request flow
`route → validate(zod) → requireAuth (if protected) → controller → service → model/API → JSON response`
All errors are thrown as `AppError(status, message)` and formatted by one `errorHandler` middleware. Express 5 forwards errors from async route handlers to it automatically, so no `asyncHandler` wrapper is needed:
```json
{ "success": false, "error": { "message": "Invalid credentials", "code": "INVALID_CREDENTIALS" } }
```

### Code splitting (client)
- Every page except the landing is a `React.lazy` chunk (`client/src/routes/lazy-pages.js`); `AppLayout` and `PublicLayout` wrap `<Outlet />` in `<Suspense fallback={<PageSkeleton />}>`.
- The app shell (`AppLayout`: account menu, transaction dialog, shortcuts) is lazy too (`LazyAppLayout`), so the landing, login and register pages skip Radix menus and dialogs.
- Recharts is only used by the dashboard value chart and the coin price chart. Both are lazy inside their page with a same-size `ChartCardSkeleton`, so the price and totals (the LCP) render without waiting for the chart library.
- On a full page load `preloadPage(pathname)` (main.jsx) starts the current page's chunk and the shell at once, so they download in parallel instead of main → shell → page.
- The transaction form (react-hook-form, zod, coin search) is lazy inside the app-wide dialog and downloads when the dialog first opens.
- The landing's "Try demo" reads the demo account from `lib/demo-credentials.js`, not `auth-schemas.js`, so zod stays out of the main bundle.

## 5. Authentication
1. `POST /api/auth/register` or `/login` → server checks password with bcrypt → signs JWT `{ sub: userId }` (expires 7d).
2. JWT is set as cookie `token`: `httpOnly`, `secure` in production, `sameSite: 'lax'`, `maxAge` 7d.
3. `requireAuth` middleware reads the cookie, verifies the JWT, attaches `req.user`.
4. Client calls `GET /api/auth/me` on load to know if the user is logged in.
5. `POST /api/auth/logout` clears the cookie.

## 6. Market data & caching (protect the free API budget)
The CoinGecko Demo plan allows **10,000 calls per month**. Only `marketService` talks to CoinGecko.

| Data | CoinGecko endpoint | Cache TTL |
|---|---|---|
| Top 100 markets + sparkline | `/coins/markets?vs_currency=usd&per_page=100&sparkline=true&price_change_percentage=24h,7d` | 120 s |
| Coin detail | `/coins/{id}` (no tickers/community/dev data) | 300 s |
| Price chart | `/coins/{id}/market_chart?days={1,7,30,365}` | 10 min (1d) / 1 h (others) |
| Search | `/search?query=` | 1 h |

Rules:
- Use one in-memory `node-cache`. Key = endpoint + params.
- Holdings/watchlist prices are read from the cached top-100 list first; only coins outside it trigger `/simple/price` (batched, one call for all ids, TTL 120 s).
- After each successful markets fetch, save it to the `MarketSnapshot` collection. If CoinGecko fails or returns 429, serve the last snapshot and add `"stale": true` to the response.
- In-flight de-duplication: if a fetch for the same key is already running, await the same promise.
- **Portfolio value history (D2, `GET /api/portfolio/history`)** makes no CoinGecko calls of its own: it reuses the price-chart cache above (`days=7` for 1W, `30` for 1M, `365` for ALL), one entry per coin the user ever traded, shared by every user and by the coin page. The computed result is cached per user for 120 s under `history:{userId}:{range}:{count}:{newest updatedAt}`, so any create/edit/delete of a transaction misses the cache at once. Worst case: 3 ranges × coins traded × 24 calls/day while someone is active.
- Budget check: ~120 s TTL ≈ max 720 market calls/day only while someone is using the app; Render sleeps when idle, so real usage stays far below the cap.

## 7. Portfolio math (server, `portfolioService`)
For each coin, from the user's transactions sorted by date:
- `quantity = Σ buy.qty − Σ sell.qty`
- Average cost method: on each buy, `avgCost = (avgCost × qty + price × buyQty + fee) / (qty + buyQty)` (the fee is part of what the coins cost); sells reduce quantity and do not change `avgCost`.
- Same-date transactions are replayed in the order they were entered (`createdAt`).
- `costBasis = quantity × avgCost`
- `currentValue = quantity × currentPrice`
- `unrealisedPnL = currentValue − costBasis`, `pnlPercent = unrealisedPnL / costBasis × 100`
- `realisedPnL += (sellPrice − avgCost) × sellQty − fee` on each sell
- 24 h change counts only the quantity held for the **whole** last 24 h (`heldThrough24h`: the holding 24 h ago, lowered by any sell since): `change24hValue = Σ heldThrough24h × (currentPrice − price24hAgo)`, `change24hPercent = change24hValue / Σ heldThrough24h × price24hAgo × 100`. Coins bought today add nothing, so they never show a daily gain they did not have (competitor audit, `docs/ux/competitive-analysis.md` O6). Their gain since purchase shows in unrealised P/L.
- A sell larger than the quantity held **at its date** is rejected with `400 INSUFFICIENT_QUANTITY`. Create, edit and delete all replay the coin's whole history with the change applied, so a backdated sell or deleting an earlier buy cannot leave a later sell invalid.
- Writes for one user go through an in-memory per-user queue (`utils/user-lock.js`), so two parallel sells cannot both pass the check. This covers our single server instance; more instances would need a database transaction instead.
- The pure math lives in `services/portfolio-math.js` and is unit tested against a hand-calculated example (`server/tests/portfolio-math.test.js`, `npm test`).

## 8. Environments
| Env | Client | API | DB |
|---|---|---|---|
| Local | `localhost:5173` (Vite proxy) | `localhost:5050` | Atlas free cluster, db `coinpulse_dev` |
| Production | `coinpulse-sunil.vercel.app` | `coinpulse-api-3mje.onrender.com` (Singapore, `render.yaml`) | Atlas free cluster, db `coinpulse` |

Deploy notes:
- The API is a Render Blueprint (`render.yaml`). Secrets (`MONGODB_URI`, `JWT_SECRET`, `COINGECKO_API_KEY`) are `sync: false`, so they live only in the Render dashboard. Production has its own `JWT_SECRET`.
- `coinpulse-sunil.vercel.app` is the primary domain; the auto-assigned `coinpulse-lac-chi.vercel.app` 308-redirects to it. The Render and Vercel GitHub apps can only see this repository.
- The client is a Vercel project with root directory `client` (Vite preset, no env vars needed: `VITE_API_BASE_URL` defaults to `/api`).
- Atlas Network Access must allow `0.0.0.0/0`, because Render's free plan has no fixed outbound IPs.
- Behind the Vercel rewrite the rate limiter still sees each visitor's own IP (checked: the same key via Vercel and direct), so users don't share one limit.
- Seeding production: run `npm run seed` in `server/` with `MONGODB_URI` pointing at the `coinpulse` database.

## 9. Security checklist
- Passwords hashed with bcrypt (cost 10).
- `helmet()`, CORS limited to `CLIENT_URL`, `express-rate-limit`: 20 requests / 15 min / IP on login and register, 300 / 15 min on all other `/api` routes.
- All input validated with zod; Mongo ObjectIds validated before queries.
- Users can only read/modify their own watchlist and transactions (always filter by `userId`).
- Secrets only in env vars; `.env` is git-ignored.
