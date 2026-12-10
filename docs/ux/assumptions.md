# Assumptions Register

> Everything below started as an **assumption** taken from `PRD.md`, `USER_FLOWS.md` or the MVP scope.
> **Dec 9, 2026 update:** statuses now use secondary research — 250 coded app-store reviews ([`review-mining.md`](review-mining.md)) and our hands-on audit. No interviews or survey answers yet, so nothing is fully **Validated**.
> Status values: `Unvalidated` (no evidence) · `Supported (secondary)` · `Mixed (secondary)` · `Challenged (secondary)` · later, with primary research: `Validated` / `Partly validated` / `Rejected`.
> Evidence refs: `T1`… theme in review-mining (count = reviewers), `R123` row in [`review-evidence.csv`](review-evidence.csv), `[A]` our audit, `F1`… [`findings.md`](findings.md).
> Question refs: S = [`survey.md`](survey.md), I = [`interview-script.md`](interview-script.md), UT = usability test after T9.

## 1. Personas (assumption)
| Persona | Assumed traits (PRD §4) | Status | Evidence |
|---|---|---|---|
| **Riya, 24, new investor** — *assumption* | Owns 3–5 coins bought at different prices; main need: "am I up or down overall?" | **Supported (secondary)** for the *need*; age/beginner status unknown | Need matches T5 (21), R578. Reviewers are mostly long-time users, not beginners. See proto-persona P2 |
| **Arjun, 29, active hobbyist** — *assumption* | Watches 15+ coins; needs a fast watchlist and a clear allocation breakdown | **Challenged (secondary)** | No one asked for a faster watchlist or allocation view; T10 (4) only says keep watchlist separate from portfolio; T12 (5) want value-over-time more than a pie |

New proto-personas (secondary research based): [`proto-personas.md`](proto-personas.md).

## 2. Problem and behaviour
| ID | Assumption | Risk if wrong | How we'll validate | Status | Evidence |
|---|---|---|---|---|---|
| A1 | Investors buy crypto on **several** exchanges and wallets | High | S3; I3 | **Supported (secondary)** | P2 (12), T3 (39) people syncing many accounts. Not India-specific |
| A2 | They have **no single view** of holdings, cost and profit | High | I4–I5; S4 | **Supported (secondary)** | P2 (12) value "one place"; W (9) still need a spreadsheet to be sure |
| A3 | Spreadsheets are a common workaround; **manual price updates** are the main pain | Medium | S4, S8; I8 | **Mixed (secondary)** | Spreadsheet as fallback: W (9), R549, R487. Main pain is *wrong P/L* (T1, 56), manual price updates did not come up as a theme |
| A4 | Users are willing to **log trades by hand** | **Critical** | S8, S10; I8–I9; UT | **Mixed (secondary)** | For: P1 (10), R306; sync is unreliable T3 (39). Against: R85, R442 don't want manual entry; T4 (25) friction. Manual works *if the form is quick* |
| A5 | Users want **total value and overall P/L** first | Medium | S7; I4, I6 | **Supported (secondary)** | T5 (21): R578, R358, R433 |
| A6 | **Average buy price** is how users think about cost | Medium | I5–I6; UT | **Supported (secondary)** | Reviewers use "average buy in" (R8), "avg buy price", "cost basis"; but distrust it when it's unexplained (T1) |
| A7 | **USD** default is acceptable; INR can wait | High for Indian users | S6; I6 | **Unvalidated** (weak signal) | T9 (6) want local currency (R393). Only 19 India-store reviews, so no Indian evidence either way |
| A8 | Logging a transaction in **< 15 s** is fast enough | Medium | UT timed task; I9 | **Supported (secondary)** as a goal | T4 (25) complain about slow/clunky entry; [A] competitors take 8–11 clicks. Time itself not measured |
| A9 | Prices refreshing every **1–2 min** is fresh enough | Low | S5; I4 | **Unvalidated** | A few want live prices; bigger complaint is the app failing on busy days (T8, 21) |
| A10 | Tax/TDS support is **not needed** for the MVP | Medium | S7; I10 | **Unvalidated** | Barely mentioned; sources are not tax apps, so silence proves nothing |
| A11 | Users trust an app that needs **no exchange login or KYC** | Medium | I11; S10 | **Supported (secondary)** | T7 (8): R304, R28; sync failures T3 (39). Caveat: R85 doesn't want an account at all |

## 3. Features and UI
| ID | Assumption | How we'll validate | Status | Evidence |
|---|---|---|---|---|
| A12 | A **watchlist** is valuable | S5; I4 | **Mixed (secondary)** | Valued only as separate from the portfolio (T10, 4: R337) |
| A13 | An **allocation donut** helps decisions | I6–I7; UT | **Challenged (secondary)** | 0 asks; T12 (5) want value-over-time instead (R382, R315). Keep donut as secondary, not the hero |
| A14 | **Top 100** coins cover most users' holdings | I3 | **Unvalidated** | Not coded; a few reviews ask for meme/new chains |
| A15 | **Responsive web** is enough; no native app | I4; UT on mobile | **Unvalidated** (risk) | All sources are mobile-app reviews; many widget complaints show phone "glance" use. Mobile layout must be first-class |
| A16 | **Dark theme** by default suits users | UT | **Unvalidated** | One positive mention only |
| A17 | **Top gainer / top loser** among holdings is useful | I6; UT | **Unvalidated** | No mentions |
| A18 *(new)* | Users want to enter the **total paid** instead of price per coin | UT | **Supported (secondary)** | R32; CoinGecko already offers "total spent" [A] |
| A19 *(new)* | A typed price must **never be auto-changed** | UT | **Supported (secondary)** | R280, R306, R283 |
| A20 *(new)* | Users want to see their **exposure by theme / narrative** (DeFi, Meme, AI…) | U5 usability test; survey if it gets responses | **Unvalidated** | No mention in the 250 coded reviews; idea comes from a competitor feature (CoinGecko Learn). Basis for Phase N in `TASKS.md`. |

## 4. How this file is used
1. Before T8 (done Dec 9, 2026 with secondary research): any **Challenged** or **Critical** item got a design decision in `USER_FLOWS.md` or the PRD (see their "Research" notes).
2. After T9: update from the usability test, and from survey answers if any arrive.
3. In the case study: show this table before and after research — it is the story of what we learned.
