# Research findings (U2) — secondary research based

> Built from [`review-mining.md`](review-mining.md) (250 coded app-store reviews of CoinStats and CoinGecko) and our hands-on audit ([`competitive-analysis.md`](competitive-analysis.md), [`audit/README.md`](audit/README.md)).
> **No interviews and no survey responses yet.** Treat every finding as strong-enough-to-design-for, not proven. If the survey ([`survey.md`](survey.md)) gets answers later, re-check these.
> Evidence refs: `T1`… = theme in review-mining (count = reviewers), `R123` = row in [`review-evidence.csv`](review-evidence.csv), `[A]` = our audit.

## 1. Affinity map

```
TRUST THE NUMBERS                  COST OF KEEPING IT UP TO DATE        WHAT I WANT TO SEE
├ T1 P/L / avg cost wrong (56)     ├ T3 auto-sync breaks (39)           ├ T5 total, invested, P/L
├ T6 lost my data (13)             ├ T4 manual entry clunky (25)        │      at a glance (21)
└ W  spreadsheet is the check (9)  └ P1 manual works, gives control(10)├ T10 watchlist ≠ portfolio (4)
                                                                        └ T11 colour-only is hard (1)
DON'T MAKE ME PAY / BE SOLD TO     RELIABILITY                          CONTEXT
├ T2 paywall, limits, ads (50)     └ T8 slow/down when market moves(21)├ T9 local currency (6)
└ T7 don't connect my wallet (8)                                        └ P2 one place for all (12)
```

## 2. Top findings

| # | Finding | Evidence | What it means for CoinPulse |
|---|---|---|---|
| F1 | **Trust in the P/L number is the job.** The most common complaint is not a missing feature but a number that looks wrong — average buy price, all-time P/L, transfers counted as trades. | T1 (56), W (9), R8, R553, R89, R249 | Show *how* each number is made: avg cost formula, invested amount, which trades count. Let users see and fix every trade. |
| F2 | **Auto-sync is where numbers go wrong; manual entry is where users feel in control.** 39 reviewers say sync misses or lumps trades; 10 say entering trades themselves works. | T3 (39), P1 (10), R5, R168, R306 | Manual-first is a strength, not a gap — say so on the landing page. Matches audit opportunity O7. |
| F3 | **Manual entry fails on small frictions:** price that overwrites itself, "price per coin" when they know the total paid, having to favourite a coin before adding a trade, saves that need retries. | T4 (25), R32, R280, R421, R207; [A] CoinGecko 8 clicks, CoinStats 11 | Form: enter **either** total spent **or** price per coin; never overwrite a typed price; search any coin inside the form; one Save. |
| F4 | **People open the app to answer "how much did I put in, what is it worth, am I up?"** They ask for total, invested amount and P/L on the main screen, and for daily up/down. | T5 (21), R578, R358, R433, R234, R566 | Dashboard leads with Value · Invested · P/L · 24h. Holdings table shows avg buy, invested and P/L in the list, not one tap deeper. |
| F5 | **Being sold to while checking a portfolio drives people away.** Paywalls on basic tracking, transaction limits, full-screen ads. | T2 (50), R492, R298, R281, R99; [A] CoinGecko wallet popup mid-flow | No upsell, no popups in the add flow. "Free, no limits" is a real message, since the stack is free (CLAUDE.md rule 1). |
| F6 | **Losing hand-entered data is the worst outcome** for manual trackers. | T6 (13), R564, R485 | Data lives in the account (already). Raise CSV export (S3) priority; confirm before delete. |
| F7 | Some users refuse to connect wallets or exchanges; a few don't even want an account. | T7 (8), R28, R304, R85 | Keep "no exchange login" (A11). Demo account lets people look before signing up. |
| F8 | Slow loading hurts most on volatile days. | T8 (21), R310, R311 | Keep last data on screen with "Prices may be delayed"; never blank the dashboard while refetching. |
| F9 | Local currency and colour-blind-safe P/L were asked for, but rarely. | T9 (6), T11 (1), R393, R318 | Keep ▲/▼ and +/− sign next to colour (already in F6 criteria). INR stays stretch S1 — evidence too thin to move it. |

## 3. How Might We
1. HMW make the P/L number **explain itself**, so a user can check it against their own sum? (F1)
2. HMW let someone log a trade the way they remember it — "I paid ₹/$X total" — in under 15 seconds? (F3)
3. HMW make sure a price the user typed is **never silently changed**? (F3)
4. HMW show "what I put in vs what it's worth now" in one glance, on a phone? (F4)
5. HMW make a manual tracker feel safe from data loss? (F6)
6. HMW keep the dashboard useful when the server or CoinGecko is slow? (F8)
7. HMW make "free, no exchange login, no ads" believable to a first-time visitor? (F5, F7)

## 4. What did not come up
- **Tax/TDS** barely appears in these reviews (both apps are not tax tools). No evidence for or against A10.
- **Allocation donut**: nobody asked for it; 5 asked for *more* than a pie chart, mostly a value-over-time graph (T12: R269, R382, R315).
- **Indian users specifically**: only 19 reviews came from the India App Store. Indian needs remain unknown.

Personas and journey map: [`proto-personas.md`](proto-personas.md). Assumption status changes: [`assumptions.md`](assumptions.md).
