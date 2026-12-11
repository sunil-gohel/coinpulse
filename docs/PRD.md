# PRD — CoinPulse (Crypto Portfolio Tracker)

## 1. Overview
CoinPulse lets crypto investors see all their holdings in one place. Users log the coins they buy and sell, and the app shows the current value, profit/loss and allocation using live market prices.

## 2. Problem
Beginner investors often buy crypto on several exchanges and wallets. They have no single view of what they own, what they paid, and whether they are in profit. Spreadsheets work but need manual price updates.

> **Research update (Dec 9, 2026, secondary research — [`ux/findings.md`](ux/findings.md)):** in 250 app-store reviews of CoinStats and CoinGecko, the biggest pain was not a missing view but **numbers people can't trust** (wrong P/L or average price: 56 reviewers), mostly caused by unreliable exchange sync (39). Paywalls and ads on basic tracking came next (50). So the problem we solve is: *a free tracker whose numbers you can check yourself.*

## 3. Goals
- Show a user's total portfolio value and profit/loss in real time (refreshed every 1–2 minutes).
- Make logging a buy/sell transaction take under 15 seconds.
- Demonstrate full-stack skills: REST API, auth, database modelling, third-party API integration, caching, responsive UI, deployment.

### Non-goals
- No real trading, wallets, or exchange connections.
- No real money, payments or KYC.
- No mobile app (responsive web only). Mobile layout is first-class: every source in our research was a phone app *(A15)*.
- No ads, upsells, paywalls or popups — ever *(finding F5: 50 reviewers)*.

## 4. Target users
> **Proto-personas from secondary research** (no interviews yet) replace these as the design target: [`ux/proto-personas.md`](ux/proto-personas.md) — P1 burned syncer, P2 glance checker, P3 careful manual logger. Riya's need is supported; Arjun's is challenged ([`ux/assumptions.md`](ux/assumptions.md)).
>
> **Assumptions, not validated yet.** These personas come from desk thinking, not research. They stay marked as assumptions until interviews and the survey confirm or change them — see [`ux/assumptions.md`](ux/assumptions.md).

| Persona | Need |
|---|---|
| **Riya, 24, new investor** *(assumption)* | Owns 3–5 coins bought at different prices; wants to know if she is up or down overall. |
| **Arjun, 29, active hobbyist** *(assumption)* | Watches 15+ coins; wants a fast watchlist and a clear allocation breakdown. |

## 5. Scope

### MVP (must ship)
| # | Feature | Summary |
|---|---|---|
| F1 | Authentication | Register, login, logout, persistent session (httpOnly cookie JWT). |
| F2 | Market list | Top 100 coins by market cap: price, 24h %, market cap, sparkline. Search + pagination. |
| F3 | Coin detail | Price chart (24h / 7d / 30d / 1y), key stats, "Add to watchlist", "Add transaction". |
| F4 | Watchlist | Add/remove coins; list shows live price and 24h change. |
| F5 | Transactions | Add, edit, delete buy/sell transactions (coin, quantity, price per coin **or total spent**, date, optional fee and note). A price the user typed is never auto-changed. *(F3)* |
| F6 | Holdings & P/L | Holdings computed from transactions: quantity, average buy price, **invested (cost basis)**, current value, unrealised P/L ($ and %; ₹ is stretch S1). A short note explains how the numbers are calculated. *(F1, F4)* |
| F7 | Dashboard | Total value, **invested**, total P/L, 24h change first; then holdings preview, allocation donut, top gainer/loser. *(F4; donut moved down because A13 is challenged)* |
| F8 | Responsive UI | Works from 360px mobile to 1440px desktop. Dark theme by default. |
| F9 | Deployment | Live on Vercel (client) + Render (server) + MongoDB Atlas (DB). |

### Stretch (only after MVP is done)
| # | Feature |
|---|---|
| S1 | Currency toggle USD / INR |
| S2 | Light theme toggle |
| S3 | Export transactions to CSV — **first stretch item** *(F6: losing hand-entered data is the worst outcome, 13 reviewers)* |
| S4 | In-app price alerts (checked when the user opens the app) |
| S5 | Unit + integration tests in CI (GitHub Actions) |
| S6 | Portfolio value-over-time chart *(T12: 5 reviewers asked for it instead of only a pie)* — **moved into the design refresh as D2 (Dec 11, 2026)**, see TASKS.md Phase D |

## 6. Constraints
- **Free only:** CoinGecko Demo API (10,000 calls/month, 100 calls/min, attribution required), MongoDB Atlas free cluster (512 MB), Render free (sleeps after 15 min idle), Vercel Hobby.
- Market data must be cached on the server to stay within the API budget.
- Footer must show "Data provided by CoinGecko" with a link.

## 7. Success metrics (for the portfolio)
- Live demo link works and loads within ~60 s on a cold start.
- Lighthouse (desktop): Performance ≥ 85, Accessibility ≥ 90.
- README lets a reviewer run the project locally in under 10 minutes.
- Clean commit history: one commit per task, Conventional Commit messages.

## 8. Risks
| Risk | Mitigation |
|---|---|
| CoinGecko rate limit / monthly cap | Server-side cache with TTL, store last good snapshot in MongoDB as fallback. |
| Render cold start looks "broken" | Show a friendly "Waking up the server…" loader; note it in README. |
| Cross-site cookie blocked between vercel.app and onrender.com | Proxy `/api/*` through Vercel rewrites so cookies are same-origin. |
