# API DOCUMENTATION

Base URL: `/api` (local: `http://localhost:5050/api`, production: proxied through Vercel).
All requests and responses are JSON. Auth uses an httpOnly cookie named `token`; the client must send requests with `withCredentials: true`.

## Response format
Success:
```json
{ "success": true, "data": { } }
```
Error:
```json
{ "success": false, "error": { "message": "Human readable message", "code": "ERROR_CODE", "details": [] } }
```

### Common error codes
| HTTP | code | When |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Body/query/params failed zod validation (`details` lists fields) |
| 400 | `INSUFFICIENT_QUANTITY` | Sell quantity is more than held |
| 400 | `WATCHLIST_FULL` | Adding a 51st coin to the watchlist |
| 401 | `UNAUTHORIZED` | Missing/invalid/expired token |
| 401 | `INVALID_CREDENTIALS` | Wrong email or password |
| 404 | `NOT_FOUND` | Resource or route does not exist |
| 409 | `EMAIL_TAKEN` | Register with existing email |
| 409 | `DUPLICATE_KEY` | A unique field already exists (generic fallback) |
| 429 | `RATE_LIMITED` | Too many requests |
| 502 | `UPSTREAM_ERROR` | CoinGecko failed and no snapshot exists |
| 500 | `INTERNAL_ERROR` | Anything else |

---

## Health
### `GET /api/health`
Public. Used to wake Render and for uptime checks.
```json
{ "success": true, "data": { "status": "ok", "uptime": 123.4 } }
```

## Auth
### `POST /api/auth/register`
Body:
```json
{ "name": "Riya Shah", "email": "riya@example.com", "password": "Secret@123" }
```
Rules: name 2–50 chars; valid email; password ≥ 8 chars with a letter and a number.
`201` → sets cookie, returns user:
```json
{ "success": true, "data": { "user": { "id": "665f...", "name": "Riya Shah", "email": "riya@example.com", "currency": "usd" } } }
```

### `POST /api/auth/login`
Body: `{ "email": "...", "password": "..." }` → `200` sets cookie, returns `{ user }`. Wrong details → `401 INVALID_CREDENTIALS`.

### `POST /api/auth/logout`
Auth required. Clears cookie → `200 { "success": true, "data": null }`.

### `GET /api/auth/me`
Always `200`: `{ user }` when logged in, `{ user: null }` when not (no cookie, an expired or invalid token, or a deleted account). Not a 401, because "logged out" is a normal answer here and a 4xx shows as a console error on every public page (D6).

## Market (public, cached)
### `GET /api/market/coins?page=1&perPage=20&search=sol`
Returns coins from the cached top-100 list, filtered and paginated on the server.
Query: `page` ≥ 1 (default 1), `perPage` 1–100 (default 20), `search` optional, max 50 chars, matches name or symbol (case-insensitive). `total` is the count after filtering.
`sparkline7d` is downsampled on the server from CoinGecko's 168 hourly points to 40 evenly spaced points (first and last kept, so the 7d trend direction is unchanged). This cut a 20-coin page from ~67 KB to ~20 KB.
```json
{
  "success": true,
  "data": {
    "coins": [
      {
        "id": "solana", "symbol": "SOL", "name": "Solana",
        "image": "https://...", "currentPrice": 142.31, "marketCap": 66000000000,
        "marketCapRank": 5, "change24h": -1.24, "change7d": 4.8,
        "sparkline7d": [140.1, 141.3, "..."]
      }
    ],
    "page": 1, "perPage": 20, "total": 100,
    "stale": false, "updatedAt": "2026-12-08T07:00:00.000Z"
  }
}
```

### `GET /api/market/coins/:id`
`id` is a CoinGecko id: lowercase letters, digits and `-` only, max 100 chars (else `400 VALIDATION_ERROR`). Unknown coin → `404 NOT_FOUND`.
Coin detail: `id, symbol, name, image, description (short), currentPrice, marketCap, marketCapRank, totalVolume, high24h, low24h, ath, athDate, circulatingSupply, maxSupply, change24h, change7d, change30d`.

### `GET /api/market/coins/:id/chart?days=7`
`days` ∈ `1 | 7 | 30 | 365` (default 7). Same `id` rules as above.
```json
{ "success": true, "data": { "prices": [[1733641200000, 97000.12], ["..."]] } }
```

### `GET /api/market/search?q=pepe`
Search any coin (for adding transactions for coins outside the top 100). `q` is required, 1–50 chars.
```json
{ "success": true, "data": { "results": [ { "id": "pepe", "symbol": "PEPE", "name": "Pepe", "thumb": "https://..." } ] } }
```

## Watchlist (auth required)
Every route only reads or changes the logged-in user's own list. `coinId` follows the same id rules as market routes.

### `GET /api/watchlist`
The user's coins with live market data (same shape as market coin objects), sorted by market cap rank. Coins outside the top 100 are fetched in one extra cached call; if that call fails they are left out of `coins` (still in `coinIds`) and `stale` is `true`.
```json
{ "success": true, "data": { "coinIds": ["bitcoin", "solana"], "coins": [ { "id": "bitcoin", "...": "..." } ], "stale": false, "updatedAt": "2026-12-08T07:00:00.000Z" } }
```

### `POST /api/watchlist`
Body: `{ "coinId": "bitcoin" }` → `201 { "coinIds": [...] }`. Duplicate is ignored (still `201`). Unknown coin → `404 NOT_FOUND`. Already 50 coins → `400 WATCHLIST_FULL`. The add is one atomic update, so the limit also holds under parallel requests.

### `DELETE /api/watchlist/:coinId`
`200 { "coinIds": [...] }`. Removing a coin that is not in the list is not an error.

## Transactions (auth required)
### `GET /api/transactions?coinId=bitcoin&page=1&limit=20`
Newest first. `coinId` optional.
```json
{ "success": true, "data": { "transactions": [ { "id": "...", "coinId": "bitcoin", "symbol": "BTC", "coinName": "Bitcoin", "image": "...", "type": "buy", "quantity": 0.05, "pricePerCoin": 60000, "fee": 2, "date": "2026-10-01T00:00:00.000Z", "note": "" } ], "page": 1, "limit": 20, "total": 12 } }
```

### `POST /api/transactions`
Body:
```json
{ "coinId": "bitcoin", "symbol": "BTC", "coinName": "Bitcoin", "image": "https://...", "type": "buy", "quantity": 0.05, "pricePerCoin": 60000, "fee": 2, "date": "2026-10-01", "note": "First buy" }
```
`201` created transaction. `fee` (default 0), `image` (https URL or empty) and `note` (max 200) are optional.
- Sell more than held on that date → `400 INSUFFICIENT_QUANTITY`, message `"You only hold 0.6 BTC"`, `details: [{ coinId, held }]`.
- Future date → `400 VALIDATION_ERROR` (14 h of grace for time zones ahead of UTC). Quantity ≤ 0, price or fee < 0 → `400`.
- Unknown `coinId` → `404 NOT_FOUND`.
- Writes for one user run one after another, so parallel sells cannot together sell more than is held.

### `PATCH /api/transactions/:id`
Any subset of the fields above → `200` updated. Must belong to the user, else `404`. Re-checks that holdings never go below zero (both coins, if `coinId` changes); the message names the sale that would break, e.g. `"This change would make the sale on Oct 10, 2026 invalid: you would only hold 0.5 BTC then"`.

### `DELETE /api/transactions/:id`
`200 { "success": true, "data": null }`. Rejected with `400 INSUFFICIENT_QUANTITY` if deleting a buy would make a later sell invalid.

## Portfolio (auth required)
### `GET /api/portfolio/summary`
```json
{
  "success": true,
  "data": {
    "totalValue": 5234.12, "totalCost": 4100.00,
    "unrealisedPnL": 1134.12, "unrealisedPnLPercent": 27.66,
    "realisedPnL": 120.50, "change24hValue": -45.10, "change24hPercent": -0.85,
    "allocation": [ { "coinId": "bitcoin", "symbol": "BTC", "value": 3100.00, "percent": 59.2 } ],
    "topGainer": { "coinId": "solana", "symbol": "SOL", "pnlPercent": 64.2 },
    "topLoser": { "coinId": "cardano", "symbol": "ADA", "pnlPercent": -12.4 },
    "stale": false, "updatedAt": "2026-12-08T07:00:00.000Z"
  }
}
```
- `allocation`: the 6 largest holdings by value, then one `{ "coinId": "others", "symbol": "Others" }` slice; percents (0.1 precision) always add up to exactly 100.
- `topGainer` / `topLoser` are `null` unless some holding is actually up / down. Percent fields are `null` when there is nothing to divide by (empty portfolio, zero cost).
- `change24hValue` / `change24hPercent` count only coins held for the whole last 24 h; a coin bought today adds 0 (see ARCHITECTURE.md §7). Both are `0` / `null` when nothing was held 24 h ago.
- `realisedPnL` includes closed positions. A holding without a current price is left out of value and unrealised P/L (never shown as a fake loss) and `stale` is `true`.

### `GET /api/portfolio/holdings`
```json
{ "success": true, "data": { "holdings": [ { "coinId": "bitcoin", "symbol": "BTC", "name": "Bitcoin", "image": "...", "quantity": 0.05, "avgBuyPrice": 60000, "currentPrice": 97000, "costBasis": 3000, "currentValue": 4850, "unrealisedPnL": 1850, "pnlPercent": 61.67, "change24h": 1.2 } ], "stale": false, "updatedAt": "2026-12-08T07:00:00.000Z" } }
```
Coins with quantity 0 are excluded. Sorted by `currentValue`, largest first. If a coin's price is unavailable, `currentPrice`, `currentValue`, `unrealisedPnL`, `pnlPercent` and `change24h` are `null`.

### `GET /api/portfolio/history?range=1m`
Portfolio value over time for the dashboard chart (D2). `range`: `1w` | `1m` (default) | `all` (from the first trade, at most 365 days back: the CoinGecko Demo plan limit).
```json
{ "success": true, "data": { "range": "1m", "points": [ { "t": 1762905600000, "value": 10785.54, "invested": 14900.11 } ], "partial": false, "stale": false, "updatedAt": "2026-12-11T06:00:00.000Z" } }
```
- `t` is a Unix timestamp in ms. 84 / 90 / 120 evenly spaced points for 1w / 1m / all; the chart starts at the first trade if that is newer than the range.
- Each point replays the trades made up to `t` (average cost method, same as the summary) and prices open positions with CoinGecko history. The last point uses the current price, so it equals `summary.totalValue`.
- A coin with no price at `t` is left out of that point (never counted as $0) and the point has `"partial": true`; `data.partial` is true if any point is.
- Empty portfolio: `points: []`. Invalid `range`: 400 `VALIDATION_ERROR`.

## Rate limits
- `POST /api/auth/login` and `POST /api/auth/register`: 20 requests / 15 min / IP (`/me` and `/logout` use the general limit, because `/me` runs on every page load)
- All other routes: 300 requests / 15 min / IP
