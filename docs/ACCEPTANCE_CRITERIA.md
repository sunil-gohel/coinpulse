# ACCEPTANCE CRITERIA — Definition of Done

A task is **done** only when every box for it is checked.

## Global Definition of Done (applies to every task)
- [ ] Works locally with `npm run dev` on client and server, no console errors.
- [ ] Matches `DESIGN.md` (tokens, spacing, components) and works at 360px, 768px and 1440px.
- [ ] Loading, empty and error states are handled.
- [ ] Inputs validated on the server (zod) and the client (react-hook-form + zod).
- [ ] No secrets in code; new env vars added to `.env.example`.
- [ ] `API_DOCUMENTATION.md` / other docs updated if behaviour changed.
- [ ] I can explain the code in my own words (Claude's explanation read and understood).
- [ ] Committed with a Conventional Commit message.

---

## F1 — Authentication
- [ ] Given a new email, when I register with valid details, then I am logged in and redirected to `/dashboard`.
- [ ] Given an existing email, when I register, then I see "Email already in use" under the email field (409).
- [ ] Given wrong credentials, when I log in, then I see a generic error and no cookie is set.
- [ ] Passwords are stored as bcrypt hashes; `passwordHash` never appears in any API response.
- [ ] Auth cookie is `httpOnly`, `sameSite=lax`, and `secure` in production.
- [ ] Refreshing the page keeps me logged in (via `/api/auth/me`).
- [ ] Protected routes redirect to `/login?next=<path>` when logged out, and back after login.
- [ ] Logout clears the cookie and cached user data.
- [ ] More than 20 login/register requests in 15 min from one IP returns 429 (`/me` is not counted).

## F2 — Market list
- [ ] Shows 20 coins per page out of the top 100, with price, 24h %, 7d %, market cap, sparkline.
- [ ] Search filters by name or symbol (case-insensitive) with 300 ms debounce.
- [ ] Data auto-refreshes every 120 s without a full-page reload.
- [ ] The browser never calls CoinGecko directly (check Network tab).
- [ ] Two requests within 120 s result in only one CoinGecko call (verify with a server log).
- [ ] If CoinGecko fails, the last snapshot is shown with a "Prices may be delayed" banner.
- [ ] Footer shows "Data provided by CoinGecko" with a link.

## F3 — Coin detail
- [ ] Chart switches between 24H / 7D / 30D / 1Y with a skeleton while loading.
- [ ] Stats grid shows market cap, volume, 24h high/low, ATH and supply.
- [ ] Unknown coin id shows a 404 state, not a crash.
- [ ] If I hold the coin, a "Your position" card shows quantity, average price and P/L.

## F4 — Watchlist
- [ ] Adding the same coin twice does not create a duplicate.
- [ ] Removing a coin updates the UI instantly (optimistic) and offers Undo.
- [ ] Limit of 50 coins is enforced with a clear message.
- [ ] A user can never see or change another user's watchlist.

## F5 — Transactions
- [ ] I can add buy and sell transactions; totals preview updates as I type.
- [ ] Quantity must be > 0, price ≥ 0, date not in the future.
- [ ] Selling more than I hold is rejected with "You only hold X SYMBOL".
- [ ] Editing or deleting a transaction that would make holdings negative is rejected.
- [ ] Transactions list is newest first, paginated, and filterable by coin.
- [ ] Editing/deleting someone else's transaction returns 404.
- [ ] *(Research F3)* I can switch between "Price per coin" and "Total spent"; in total mode the derived price per coin is shown and saved.
- [ ] *(Research F3)* A price I typed is never replaced by the current price (not on refetch, not on changing the coin).
- [ ] *(Research F3)* "Save & add another" saves and keeps the form open with the same coin and type; on an error, everything I typed stays.
- [ ] *(Research F3)* I can add a transaction for any coin without adding it to my watchlist first.

## F6 — Holdings & P/L
- [ ] Quantity, average buy price, cost basis, value and P/L match a hand-calculated example (documented in a test or in the PR description).
- [ ] Coins with zero quantity are hidden from holdings.
- [ ] P/L shows sign, color and ▲/▼ icon.
- [ ] *(Research F4)* The holdings list shows avg buy price, invested and P/L without opening a coin, at 360px and 1440px.

## F7 — Dashboard
- [ ] Shows total value, invested, total P/L ($ and %), and 24h change as the first row. *(Research F4)*
- [ ] *(Research F1)* A "How is this calculated?" note explains average cost, invested and P/L.
- [ ] *(Research F8)* While data refetches, the last numbers stay on screen (no blank cards).
- [ ] Allocation donut shows max 6 slices + "Others"; percentages add up to 100% (±0.1 rounding).
- [ ] Top gainer and top loser are correct for the current holdings.
- [ ] New user sees the empty state with an "Add your first transaction" button.

## F8 — Responsive UI & accessibility
- [ ] No horizontal scroll at 360px on any page.
- [ ] All actions are usable with keyboard only; focus ring visible.
- [ ] Lighthouse Accessibility ≥ 90 on Dashboard and Markets.

## F9 — Deployment
- [ ] Client live on Vercel; `/api/*` rewrites to Render.
- [ ] Login works on the live site (cookie set on the Vercel domain).
- [ ] Cold-start loader message appears when the API is sleeping.
- [ ] Demo account works on the live site.
- [ ] README has live link, screenshots, and local setup steps that work on a fresh clone.
