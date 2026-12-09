# Competitive Analysis — Portfolio Trackers

> Status: **desk research (Dec 9, 2026) + hands-on audit of CoinGecko, CoinStats and KoinX web apps (Dec 9, 2026, see [`audit/`](audit/README.md)).** CoinMarketCap is still desk research only.
> Cells marked **Verify** are not confirmed yet; cells marked **[A]** come from the hands-on audit. Don't fill gaps from memory.

## 1. Products compared
| Product | What it is | Business model (public info) |
|---|---|---|
| **CoinGecko Portfolio** | Portfolio feature inside CoinGecko's market data site/app (same data source as CoinPulse) | Free with account [1] |
| **CoinStats** | Dedicated portfolio tracker app with exchange/wallet sync | Freemium; manual-portfolio API is on the paid "Degen" plan [4] |
| **CoinMarketCap Portfolio** | Portfolio feature inside CoinMarketCap | Free with account [6] |
| **KoinX** | India-focused crypto tax platform with portfolio tracking | Paid plans by transaction volume; free tier reported inconsistently [10][11] |

## 2. Comparison
| | CoinGecko Portfolio | CoinStats | CoinMarketCap Portfolio | KoinX |
|---|---|---|---|---|
| **Ways to add holdings** | Manual coins + transactions [1][2] | Manual, exchange and wallet sync [4][5] | Manual transactions, on-chain address, or exchange sign-in [6] | Manual, plus API/CSV/direct sync with 800+ exchanges, wallets, chains [9] |
| **Add-transaction steps** | 1. Portfolio tab → "Add Coin to Portfolio" (or ⭐ on a coin page) 2. Search coin, add 3. ⋯ next to the coin → "Add Transaction" 4. Fill buy/sell, total spent/received, quantity, price, date & time [1] | Buy / sell / transfer supported [4]. **[A]** 1. Briefcase → Connect Other → scroll past 20 platforms → "Add Manual Portfolio" → name → Save (7 clicks; not findable by searching "manual") 2. Open portfolio → Add Transaction → Bitcoin → quantity → Save (4 clicks) | 1. Start with a "buy" or "transfer in" entry 2. Add more with "+" 3. Set amount, time, fees, notes [6][7] | 1. Transactions tab 2. "Add Transaction" (top right) 3. Choose type 4. Market price, optional fee %, date [8]. **[A]** With no integration there is no Add Transaction button; every path leads to "Add Integration", and the only non-exchange option (Custom File) needs a file upload |
| **Fields asked** | Type, total, quantity, price, date, time [1]. **[A]** Asset pre-selected; price empty until "Use Market"; fees and notes folded away. From an empty portfolio: 8 clicks, 2 typed fields, 3 scrolls, 1 popup | Coin, amount, price, currency (default USD), date [4]. **[A]** Price pre-filled with the current price; date optional; exchange pair, fees and notes folded away | Amount, price, time, fees, notes [6] | Type, price, fee %, date; stresses that a wrong date breaks tax numbers [8] |
| **How P/L is shown** | **[A]** "Total Profit / Loss" card + PNL column (column 16 of 17, needs sideways scroll on small screens) + per-coin Total Cost, Average Net Cost. No realised/unrealised split; per-transaction PNL and coin total disagreed | Total cost, unrealised P/L, realised P/L; per-transaction P/L in history, filterable by coin; per-transaction "Include in P/L" switch [5]. **[A]** P/L column dropdown: All Time (explained), Unrealized, Realized, Last Trade, 24 Hours; dashboard showed three different P/L numbers at once | Total P/L and P&L % since purchase [6] | Capital-gains summaries and tax reports [9]. **[A]** Not observable without an integration; Overview is grouped by Indian financial year (FY 2025-26) |
| **INR support** | Coin pages can convert to other currencies [3]. **[A]** INR in the site currency picker and for transaction price (search only, not in suggested list); INR portfolio view not observed | Transaction price currency is configurable, default USD [4]. **[A]** INR in the currency menu (search only); INR portfolio view not observed | **Verify** | India-first product with Indian tax reports (30% tax, 1% TDS) [9][12]. **[A]** Indian exchanges listed first, Indian FY, rewards in ₹; INR display not observable (no data) |
| **Strengths** | Fast entry from any coin page (⭐); same trusted data source | Clear realised vs unrealised split; granular control over what counts in P/L; sync saves manual work | Free; multiple portfolios; can track without sharing wallet credentials [6][7] | Solves an India-specific job (tax/TDS); many Indian exchange integrations; warns about data problems like "missing acquisition price" [13] |
| **Weaknesses / risks** | Two-step flow (add coin, then transaction) per sources. **[A]** Confirmed; plus a wallet upsell popup mid-flow and Bitcoin 4th in search below RWA/ETF entries | Useful features gated behind paid tiers [4]. **[A]** Manual tracking is hidden behind exchange/wallet options; sign-up promotes wallet and Coinbase over Google | Steps described differently across CMC's own guides — suggests UI changes often [6][7] | Built around tax, may be heavy for "am I up or down?"; pricing unclear for casual users [10][11]. **[A]** A single manual buy is impossible without connecting an exchange/wallet or uploading a file |

## 3. Opportunities for CoinPulse (hypotheses — validate, don't assume)
| # | Hypothesis | Why we think so | Validate with |
|---|---|---|---|
| O1 | One flow to add a transaction from a coin page (coin pre-filled) beats "add coin, then add transaction" | CoinGecko's two-step flow [1]; PRD goal of < 15 s per log | Usability test: time to log a buy |
| O2 | Showing realised and unrealised P/L separately, in plain words, reduces confusion | CoinStats added this split [5] | Interviews Q6–Q7; usability test comprehension question |
| O3 | INR display matters more for Indian users than we planned (currently stretch S1) | KoinX is India-first [9]; PRD F6 already mentions ₹ | Survey Q6; interview Q6 probe |
| O4 | "No exchange login needed" is a trust advantage for beginners | CMC highlights not sharing wallet credentials [7] | Interview Q11; survey Q10 themes |
| O6 | Show "today's change" only for what was held 24 h ago, so a coin bought this morning doesn't show a fake daily gain | **[A]** CoinGecko and CoinStats both showed a 24 h gain on a coin bought one minute earlier. CoinPulse's `change24hValue` had the same behaviour; fixed Dec 9, 2026 (counts only coins held all 24 h) | Usability test: ask what "24h change" means right after logging a buy |
| O7 | A manual-first product that never requires connecting an exchange is a real gap, not a nice-to-have | **[A]** CoinStats hides manual tracking; KoinX blocks it without an integration | Interviews Q8 (tools dropped and why); survey Q10 themes |
| O5 | Tax is a strong pull but out of MVP scope; we should know how many users need it before ignoring it | KoinX's whole product is built on it [9] | Survey Q7 ("Tax ke liye record"); interview Q10 |

## 4. Hands-on audit (CoinGecko, CoinStats, KoinX done Dec 9, 2026; CoinMarketCap to do)
For each product, on the web and mobile app, record:
- [x] Sign-up friction (steps, what's asked)
- [x] Add one BTC buy: number of screens/taps, fields, any errors (time not measured: automated browser; measure in U5)
- [x] Where P/L appears, which kinds (total / per coin / realised / unrealised), and the words used
- [x] Currency settings: is INR available for portfolio values?
- [x] Empty state for a new user
- [x] Screenshots of each step into `docs/ux/audit/<product>/` (no personal data in them)
- [ ] Same audit for CoinMarketCap and for the mobile apps

Then replace every **Verify** above with what was observed, and add the audit date. Full step logs and click counts: [`audit/README.md`](audit/README.md).

## 5. Sources
1. CoinGecko on Threads — create your portfolio and add a transaction: https://www.threads.com/@coingecko/post/DC4GVSQM19R
2. CoinGecko Learn — portfolio tracking tips: https://www.coingecko.com/learn/coingecko-portfolios-crypto-narratives
3. CoinGecko Learn — beginner's guide to CoinGecko: https://www.coingecko.com/learn/how-to-coingecko
4. CoinStats API docs — add portfolio transaction: https://coinstats.app/docs/openapi/add-portfolio-transaction
5. CoinStats blog — "What We Added: Profit and Loss Control…": https://coinstats.app/blog/oct-16-nov-16-2026/
6. CoinMarketCap Academy — How to use the CoinMarketCap Portfolio: https://coinmarketcap.com/academy/article/how-to-use-the-coinmarketcap-portfolio
7. CoinMarketCap — How to track your crypto portfolio: https://coinmarketcap.com/api/resources/how-to-track-your-crypto-portfolio
8. KoinX guide — How to add a crypto trade transaction: https://www.koinx.com/guides/transactions/how-to-add-crypto-trade-transaction-koinx
9. KoinX India site: https://www.koinx.com/in
10. KoinX guide — pricing explained: https://www.koinx.com/guides/billing/koinx-pricing-explained
11. G2 — KoinX pricing: https://www.g2.com/products/koinx/pricing
12. YourStory — crypto tax platform KoinX: https://yourstory.com/the-decrypting-story/crypto-tax-platform-koinx-web3-blockchain
13. KoinX release notes, April 2026: https://www.koinx.com/releases/2026/april
14. CoinStats Help — How to add transactions to your manual portfolio: http://help.coinstats.app/en/articles/3592645-how-to-add-transactions-to-your-manual-portfolio
