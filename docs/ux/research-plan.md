# Research Plan — CoinPulse

> Status: **Plan only. No research has been run yet.** Every finding added later must come from a real session or response (see the rule in `CLAUDE.md`).

## 1. Background
CoinPulse was scoped from desk assumptions (see `PRD.md` §4 and [`assumptions.md`](assumptions.md)). Before building the portfolio features (T8), we want to check those assumptions with real Indian crypto investors, and after the build (T9) we want to test the product with them.

## 2. Goals
1. Understand how Indian retail investors keep track of crypto they hold across exchanges and wallets today.
2. Find the biggest pain points in that tracking: effort, trust in numbers, tax, currency.
3. Validate or reject the PRD personas (Riya, Arjun) and the MVP feature priorities.
4. Collect inputs that change the design of the Add-transaction, Portfolio and Dashboard flows before T8 starts.

## 3. Research questions
| # | Question | Linked assumptions |
|---|---|---|
| RQ1 | Where do people buy and hold crypto (how many exchanges/wallets), and how do they know what they own today? | A1, A2 |
| RQ2 | What tools do they use to track (exchange app, spreadsheet, tracker app, nothing), and why? | A3, A4 |
| RQ3 | What do they want to know when they check their portfolio, and how often do they check? | A5, A9 |
| RQ4 | How do they think about profit/loss: total, per coin, realised vs unrealised, INR vs USD? | A6, A7 |
| RQ5 | How much effort are they willing to spend logging trades by hand? What makes it feel worth it? | A8 |
| RQ6 | How do tax (30% on gains, 1% TDS) and record-keeping affect how they track? | A10 |
| RQ7 | What would make them trust (or distrust) a tracker with their data? | A11 |

## 4. Methods
| Method | Why | Size | Output |
|---|---|---|---|
| Survey (Google Form) — [`survey.md`](survey.md) | Breadth: habits, tools, currency, frequency; also a screener for interviews | Target 40–60 responses | Response counts, open-text themes |
| 1:1 interviews (20 min, video/call) — [`interview-script.md`](interview-script.md) | Depth: stories, workarounds, motivations | 6–8 participants | Notes, affinity map, insights |
| Competitive analysis — [`competitive-analysis.md`](competitive-analysis.md) | What users already compare us to | 4 products | Comparison table, opportunities |
| Usability test (after T9) | Can people complete core tasks on the live app? | 5 participants | Task success, issues by severity |

## 5. Participants
**Who:** Indian residents, 20–35, who currently hold crypto (any amount) bought through an Indian or global exchange.

**Mix we want (interviews):**
- 3–4 people who started in the last 2 years and hold a few coins.
- 3–4 people who trade or check often and hold 10+ coins or use 2+ exchanges.
- At least 2 people who do **not** use any tracker today (non-users tell us why trackers fail).
- A spread of cities/tier, gender and occupation where possible.

**Exclude:** people working at crypto exchanges or tracker companies; close friends who already know the project well (bias).

**Screener (from the survey):** owns crypto now (Q1), number of exchanges/wallets (Q3), tracking method (Q4), willing to talk (last question).

## 6. Recruitment
- Channels: personal WhatsApp groups, LinkedIn post, college/alumni groups, crypto community groups where posting is allowed.
- Message: [`recruitment-message.md`](recruitment-message.md).
- Incentive: none promised by default (₹0 budget). A thank-you note and a summary of findings once published.

## 7. Ethics and data handling
- Ask for consent before recording; note-taking only if they say no.
- Never ask for exact holdings, amounts, wallet addresses, exchange logins or screenshots of balances. Ranges are enough.
- Store notes with participant codes (P1, P2, …), not names. Delete recordings after notes are written.
- Quotes used in the case study are anonymised and only used with permission.

## 8. Timeline (suggested; adjust to real progress)
| Week | Dev track | UX track |
|---|---|---|
| 1 (Dec 14–20, 2026) | T7 Watchlist | Finalise kit, pilot the script with 1 person, launch survey, start recruiting |
| 2 (Dec 21–27) | T7 / start T8.1 backend | Interviews 1–4, competitive hands-on audit |
| 3 (Dec 28–Jan 3) | T8.1–T8.2 backend | Interviews 5–8, close survey, synthesis (affinity map) |
| 4 (Jan 4–10) | — | Define: insights, revised personas, journey map, update `USER_FLOWS.md` **before T8.3 starts** |
| After T9 | Polish | Usability test on the live app, then write the case study |

## 9. Deliverables
- Raw notes per participant (private, not committed if they contain identifying details).
- `findings.md`: themes and insights, each linked to real evidence.
- Updated personas (marked validated / changed / rejected) and updated `assumptions.md` statuses.
- Updated user flows and a list of design changes for T8.
- Usability test report.
- Case study (Discover → Define → Design → Test → Outcome).

## 10. Success criteria for the research
- At least 6 interviews and 40 survey responses completed.
- Every assumption in `assumptions.md` has a status (validated / rejected / still unknown) backed by evidence.
- At least one design decision for T8 changes because of what we learned, or we can say clearly why nothing changed.
