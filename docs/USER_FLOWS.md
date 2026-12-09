# USER FLOWS

## Sitemap
```
Public
├── /                Landing (hero, features, "Try demo" + "Sign up")
├── /login
├── /register
├── /markets         Market list (public)
└── /coins/:id       Coin detail (public; actions need login)

Protected (redirect to /login?next=... if logged out)
├── /dashboard       Portfolio overview
├── /portfolio       Holdings table + transactions
└── /watchlist
```
Navigation: Sidebar (desktop) / bottom tabs (mobile): Dashboard · Markets · Portfolio · Watchlist · Account menu.
Logged out (on `/markets` and `/coins/:id`): the same app shell, with **Log in** and **Sign up** (both carry `next=<current page>`) in place of the account menu. Dashboard, Portfolio and Watchlist stay in the nav and lead to `/login?next=...`.

---

## Flow 1 — Sign up
1. Visitor opens `/` → clicks **Sign up**.
2. `/register`: name, email, password (show/hide), **Create account**.
3. Inline validation on blur; button shows spinner on submit.
4. Success → cookie set → redirect to `/dashboard` → empty state: "Your portfolio is empty. Add your first transaction."
5. Errors: email taken → message under email field; network/server → toast with retry.

## Flow 2 — Log in / demo
1. `/login`: email, password, **Log in**, link to register, **Try the demo account** button.
2. Demo button fills `demo@coinpulse.dev` and logs in.
3. Success → redirect to `next` param or `/dashboard`.
4. Wrong details → "Email or password is incorrect" (never say which one).

## Flow 3 — App start / session check
1. App loads → full-page loader → `GET /api/auth/me`.
2. If it takes > 3 s, loader text changes to "Waking up the server, this can take up to a minute on free hosting."
3. `200` → logged-in state. `401` → logged-out state (public pages still work).

## Flow 4 — Browse markets
1. `/markets` shows a table: #, coin, price, 24h %, 7d %, market cap, 7d sparkline, ☆.
2. Search box filters by name/symbol (debounced 300 ms). Search text and page live in the URL (`/markets?search=sol&page=2`), so refresh, back/forward and shared links open the same view.
3. Pagination 20 per page. Data refreshes every 120 s (TanStack Query `refetchInterval`); the current rows stay on screen while new data loads.
4. If response has `stale: true` → small banner "Prices may be delayed".
5. Click a row → `/coins/:id`. Click ☆ → add to watchlist (if logged out → redirect to login with `next`; the coin is remembered in `sessionStorage` for 10 min and added right after login, with a toast "Bitcoin added to your watchlist").
6. Mobile: table becomes stacked cards (coin, price, 24h pill, ☆). So the table fits with the ☆ column, `#` and the sparkline show from 768px, 7d % and market cap from 1280px.

## Flow 5 — Coin detail
1. Header: logo, name, symbol, rank, price, 24h pill.
2. Chart with range tabs **24H · 7D · 30D · 1Y**; skeleton while loading.
3. Stats grid: market cap, volume, 24h high/low, ATH, supply.
4. Actions: **☆ Watchlist**, **+ Add transaction** (opens Flow 6 with coin pre-filled).
5. If user holds this coin: "Your position" card (quantity, avg price, P/L).

## Flow 6 — Add transaction
1. Trigger: **+ Add transaction** on Dashboard, Portfolio or Coin detail.
2. Modal (desktop) / bottom sheet (mobile):
   - Buy / Sell segmented toggle
   - Coin search (combobox, uses `/api/market/search`) — pre-filled when coming from coin detail
   - Quantity, Price per coin (pre-filled with current price, editable), Date (default today), Fee (optional), Note (optional)
   - Live "Total spent / received" preview
3. **Save** → spinner → success toast "Transaction added" → holdings, summary and transactions refetch.
4. Errors: sell > holding → inline error "You only hold 0.05 BTC"; future date → inline error.

## Flow 7 — Edit / delete transaction
1. `/portfolio` → Transactions tab → row menu (⋯) → **Edit** or **Delete**.
2. Edit opens the same form pre-filled. Save → toast.
3. Delete → confirm dialog "Delete this transaction? This can't be undone." → toast.

## Flow 8 — Dashboard
1. Stat cards: Total value · Total P/L ($ and %) · 24h change.
2. Allocation donut + legend.
3. Holdings preview (top 5 by value) → "View all" → `/portfolio`.
4. Top gainer / top loser cards.
5. Empty state when no transactions.

## Flow 9 — Watchlist
1. `/watchlist` shows saved coins in the market table format.
2. ☆ toggles remove (optimistic update with undo toast).
3. Empty state: "No coins yet. Browse markets to add some." → **Go to markets**.

## Flow 10 — Log out
Account menu → **Log out** → `POST /api/auth/logout` → clear query cache → redirect to `/`.

## Error & edge cases (all flows)
| Case | Behaviour |
|---|---|
| Session expired (401 on any call) | Clear cache, toast "Session expired, please log in again", redirect to `/login?next=...` |
| Offline / network error | Toast with **Retry**; keep last data on screen |
| Unknown route | 404 page with link to Dashboard |
| CoinGecko down | Show snapshot data with "Prices may be delayed" banner |
