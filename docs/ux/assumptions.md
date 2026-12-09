# Assumptions Register

> Everything below is an **assumption** taken from `PRD.md`, `USER_FLOWS.md` or the MVP scope. None of it is validated yet.
> Update **Status** only with real evidence (link to notes or survey counts): `Unvalidated` → `Validated` / `Partly validated` / `Rejected`.
> Question refs: S = [`survey.md`](survey.md), I = [`interview-script.md`](interview-script.md), UT = usability test after T9.

## 1. Personas (assumption)
| Persona | Assumed traits (PRD §4) | Status |
|---|---|---|
| **Riya, 24, new investor** — *assumption* | Owns 3–5 coins bought at different prices; main need: "am I up or down overall?" | Unvalidated |
| **Arjun, 29, active hobbyist** — *assumption* | Watches 15+ coins; needs a fast watchlist and a clear allocation breakdown | Unvalidated |

Validate by: comparing interview participants' real behaviour against each trait (S2, S3, S5, S7; I3–I6). Rewrite, merge or drop personas based on the patterns found, not on demographics alone.

## 2. Problem and behaviour
| ID | Assumption | Source | Risk if wrong | How we'll validate | Status |
|---|---|---|---|---|---|
| A1 | Beginner investors buy crypto on **several** exchanges and wallets | PRD §2 | High — the "single view" value shrinks if most use one exchange | S3 distribution; I3 | Unvalidated |
| A2 | They have **no single view** of what they own, what they paid and whether they're in profit | PRD §2 | High | I4–I5 (last time they checked); S4 | Unvalidated |
| A3 | Spreadsheets are a common workaround, and **manual price updates** are their main pain | PRD §2 | Medium | S4 (spreadsheet share), S8; I8 | Unvalidated |
| A4 | Users are willing to **log trades by hand** (no exchange sync in our scope) | PRD non-goals | **Critical** — the whole product depends on it | S8, S10; I8–I9; UT: do they finish logging 3 trades? | Unvalidated |
| A5 | When checking, users mostly want **total value and overall P/L** first | PRD goals, Riya | Medium — decides what the Dashboard leads with | S7; I4, I6 | Unvalidated |
| A6 | **Average buy price** is how users think about cost (we use average cost, not FIFO) | F6, `portfolioService` | Medium — mismatch confuses P/L | I5–I6 ("kaise nikaalte ho"); UT comprehension | Unvalidated |
| A7 | **USD** is acceptable as the default currency; INR can wait (stretch S1) | PRD S1 (note: F6 mentions ₹/$) | High for Indian users | S6; I6 probe | Unvalidated |
| A8 | Logging a transaction in **< 15 s** is achievable and fast enough to keep people logging | PRD goals | Medium | UT: timed task; I9 | Unvalidated |
| A9 | Prices refreshing every **1–2 minutes** is fresh enough | PRD goals | Low | S5 (check frequency); I4 | Unvalidated |
| A10 | Tax/TDS support is **not needed** for the MVP | PRD scope | Medium — a key reason Indians track at all | S7 (tax option); I10 | Unvalidated |
| A11 | Users will trust a new app with their holdings because it needs **no exchange login or KYC** | PRD non-goals | Medium | I11; S10 themes | Unvalidated |

## 3. Features and UI
| ID | Assumption | Source | How we'll validate | Status |
|---|---|---|---|---|
| A12 | A **watchlist** is valuable (Arjun) | F4 | S5 (frequent checkers); I4 probe on coins they watch but don't own | Unvalidated |
| A13 | An **allocation donut** helps decisions | F7 | I6–I7; UT: "which coin is the biggest part of your portfolio?" | Unvalidated |
| A14 | **Top 100** coins cover most users' holdings | F2 | I3 (coins they hold); S open answers | Unvalidated |
| A15 | **Responsive web** is enough; no native app needed | PRD non-goals | I4 (device used to check); UT on mobile | Unvalidated |
| A16 | **Dark theme** by default suits users | F8 | UT post-task question | Unvalidated |
| A17 | **Top gainer / top loser** among holdings is useful on the Dashboard | F7 | I6 probe; UT | Unvalidated |

## 4. How this file is used
1. Before T8: update statuses from survey + interviews; any **Rejected** or **Critical** item gets a design decision in `USER_FLOWS.md` or a PRD change (agreed first).
2. After T9: update from the usability test.
3. In the case study: show this table before and after research — it is the story of what we learned.
