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
> **Research (Dec 9, 2026):** changes marked *(Fx)* come from [`ux/findings.md`](ux/findings.md) — secondary research, not yet tested with users.

1. Trigger: **+ Add transaction** on Dashboard, Portfolio or Coin detail. No need to add the coin to the watchlist first *(F3: R421; audit: CoinGecko needs "add coin" before "add transaction")*.
2. Modal (desktop) / bottom sheet (mobile), the only glass surface in the flow. No upsell, popup or tip inside it *(F5)*:
   - Buy / Sell segmented toggle
   - Coin search (combobox, uses `/api/market/search`) — pre-filled when coming from coin detail
   - Quantity
   - **Price mode switch: "Price per coin" · "Total spent"** (Sell: "Total received"). In total mode the user types what they paid for the coins (fee not included) and the form shows the derived price per coin; the API still receives `pricePerCoin` *(F3: R32)*
   - Price is pre-filled with the current price **once**. After the user edits it, nothing overwrites it (not a refetch, not a coin change) *(F3: R280, R306)*
   - Date (default today), Fee (optional), Note (optional, folded under "More details")
   - Sell: a **Max** link fills the full holding
   - Live preview: "Total spent / received" and, for a buy, the new average price ("New avg buy: $X") so the user sees how the average-cost number moves *(F1: T1)*
3. **Save** → spinner → toast "Transaction added" → holdings, summary and transactions refetch. **Save & add another** keeps the sheet open with the same coin and type, for logging several trades *(F3: T4; A8)*.
4. Errors stay inline under the field and the typed values are kept: sell > holding → "You only hold 0.05 BTC"; future date → inline error *(F3: R207, saves that need retries)*.

## Flow 7 — Portfolio page, edit / delete transaction
0. `/portfolio` has two tabs, **Holdings** (default) and **Transactions**, and a **+ Add transaction** button. The tab lives in the URL (`?tab=transactions`).
   - Holdings: coin, quantity, avg buy price, invested, current price, value, P/L ($ and %). Avg buy, invested and P/L are columns in the list, not hidden one tap deeper *(F4: R433, R234)*. Mobile: one card per coin with value and P/L on top, quantity · avg buy · invested below. A row opens `/coins/:id`.
   - Transactions: newest first, 20 per page, filter by coin; date, type, coin, quantity, price, total, ⋯ menu.
1. Transactions tab → row menu (⋯) → **Edit** or **Delete**. Every transaction can be edited, including price and date *(F1, F3: R286, R283 could not edit)*.
2. Edit opens the same form pre-filled, in "Price per coin" mode. Save → toast.
3. Delete → confirm dialog "Delete this transaction? This can't be undone." → toast *(F6: data loss is the worst outcome)*.

## Flow 8 — Dashboard
1. First row of stat cards answers "how much did I put in, what is it worth, am I up?" *(F4: T5, R578, R358)*: **Total value · Invested · Total P/L ($ and %) · 24h change**. Every change shows sign, ▲/▼ and colour, never colour alone *(F9: R318)*. 24h counts only coins held for 24 h (O6).
2. A small "How is this calculated?" link opens a short note: average cost method, P/L = value − invested, realised P/L from sells, and that every trade is listed on Portfolio *(F1: T1)*.
3. Holdings preview (top 5 by value) with avg buy price and P/L in the list itself → "View all" → `/portfolio` *(F4: R433, R234)*.
4. Allocation donut + legend, placed **after** the numbers, not as the hero *(A13 challenged: T12)*.
5. Top gainer / top loser cards (A17 still unvalidated; keep them small).
6. While refetching or when prices are stale, the last numbers stay on screen with "Prices may be delayed" *(F8: T8)*.
7. Empty state when no transactions: "Your portfolio is empty. Add your first transaction." + **+ Add transaction**, and a line "No exchange login needed — you type your trades, we do the maths" *(F2, F7)*.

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
