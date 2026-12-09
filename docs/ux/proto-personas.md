# Proto-personas and journey map — *secondary research based*

> **Label: proto-personas (secondary research based).** Built from patterns in 250 app-store reviews ([`review-mining.md`](review-mining.md)) and our hands-on audit. They are **not** real people and were **not** validated with interviews. No names, ages or cities are given on purpose: the reviews don't tell us those, and inventing them would be fake data (CLAUDE.md rule 9).
> The old desk personas (Riya, Arjun) stay in [`assumptions.md`](assumptions.md) with their updated status.

## P1 — The burned syncer *(secondary research based)*
**Pattern:** holds coins on more than one exchange or wallet, tried automatic sync, got numbers that didn't match, now double-checks in a spreadsheet.
- **Goal:** one correct number for "what did I pay, what is it worth".
- **Pain:** P/L or average price wrong (T1, 56); sync misses or lumps trades (T3, 39); transfers counted as buys (R89).
- **Behaviour:** keeps a spreadsheet as the "real" record (W, 9).
- **What would win them:** a number they can check by hand — every trade visible and editable, the average-cost method explained.

## P2 — The glance checker *(secondary research based)*
**Pattern:** opens the app many times a day, mostly on the phone, just to see if they're up or down.
- **Goal:** total, invested amount and P/L in one look; today's up/down.
- **Pain:** totals hidden or one tap too deep (T5, 21); ads and upgrade popups on open (T2, 50); app slow when the market moves (T8, 21).
- **What would win them:** a dashboard that answers "am I up?" in the first screen, no popups, last data still visible while loading.

## P3 — The careful manual logger *(secondary research based)*
**Pattern:** enters trades by hand on purpose; does not want to connect wallets or share keys.
- **Goal:** a private, reliable record of their own trades.
- **Pain:** small form frictions — price that changes itself (R280), must favourite a coin first (R421), has to work out price per coin when they know the total (R32) (T4, 25); fear of losing hours of entries (T6, 13).
- **Values:** being in control (P1, 10); privacy (T7, 8).
- **What would win them:** a fast form that respects what they type, and data that is safe and exportable.

**Overlap with the desk personas:** "Riya" (wants to know if she's up or down overall) ≈ P2. "Arjun" (watches 15+ coins, fast watchlist) has **no support** in this data: watchlists came up only as "keep it separate from the portfolio" (T10, 4).

## Journey map — logging a buy and checking the result (P3 → P2)

| Stage | Doing | Thinking / feeling (from reviews) | Pain | CoinPulse response |
|---|---|---|---|---|
| 1. Bought coins on an exchange | Has the receipt: amount paid, quantity | "I know what I paid in total" | Apps ask for price per coin (R32) | Form accepts **total spent** or **price per coin** |
| 2. Opens tracker to log it | Looks for "Add" | Wants it done fast | 8–11 clicks in competitors **[A]**; must favourite first (R421); upsell popup mid-flow **[A]** | One **+ Add transaction** button on Dashboard, Portfolio, Coin page; coin search inside the form; no popups |
| 3. Fills the form | Types quantity and price | "Don't change my number" | Price autochanges (R280) | Price pre-filled once; never overwritten after the user edits it |
| 4. Saves | Taps Save | Expects it to just work | Saves needing retries (R207) | One Save with spinner, clear inline errors, toast; "Save & add another" for batches |
| 5. Checks the result | Opens dashboard | "Am I up? How much did I put in?" | Total/invested hidden (R578, R358) | Value · Invested · P/L · 24h as the first row |
| 6. Doubts a number | Compares with own sum | "Is this right?" | Wrong avg/P/L, no explanation (T1) | "How is this calculated?" note: average cost, every trade listed and editable |
| 7. Comes back tomorrow | Quick glance on phone | Wants today's change | Slow on volatile days (T8); daily up/down removed (R566) | Last data stays on screen; 24h change counts only coins held 24 h (O6) |
