# Hands-on audit — CoinGecko Portfolio, CoinStats, KoinX

> **Observed Dec 9, 2026** on the web apps, in a narrow desktop window (~710 px wide, so sites showed their small-screen layout). Mobile apps not audited. CoinMarketCap not audited yet (still open in U3).
> Each product: new account via Google sign-in, then try to record **one manual buy of 0.01 BTC at market price**. No payment, KYC, wallet or exchange connection.
> Screenshots are in the product folders; anything personal (name, username, avatar) was cropped or greyed out.
> **Time per task was not measured**: steps were driven by an automated browser, so a stopwatch would not reflect a real user. Measure it in the U5 usability test instead.

## Summary

| | CoinGecko Portfolio | CoinStats | KoinX |
|---|---|---|---|
| Sign-up | 2 clicks + Google account choice, then a 2-step intro carousel | 2 clicks + Google; Google is a small icon below "Continue with Wallet" / "Coinbase" | 1 click (opens a new tab) + Cloudflare check + Google, then name/country and a **required** "where you traded" step |
| Find where to add holdings | Obvious: empty state has "Add Assets" | **Hard**: after sign-in the portfolio page is still marketing; "Add Manual Portfolio" sits below 20 exchanges in "Connect Other", and searching "manual" does not find it. Found only via the help centre | **Not possible** without an integration |
| Add one BTC buy | **8 clicks**, 2 typed fields, 3 scrolls, 4 screens, 1 interrupt popup | Creating the manual portfolio: **7 clicks**, 1 typed field, 1 scroll. Then the buy: **4 clicks**, 1 typed field | **Blocked**: "Add Transactions" always leads to "Add Integration"; the only non-exchange option ("Custom File") needs a file upload before Submit enables |
| Price field | Empty; "Use Market" fills it (shown with 11 decimals: 48206.30912502556) | Pre-filled with the current price | — |
| Confirmation | Lands on summary cards | Toast "Transaction added successfully!" (but creating the portfolio gave no confirmation) | — |
| Empty state | "What assets are you researching today?" + Add Assets / Get Recommendations | "Nothing so far. Invest in some crypto to get started!" with no button inside it | "Please add a integration" + Add Integration; Overview: "There are no transactions for the selected duration." |
| Upsells seen during the task | Wallet tracking banner + wallet popup mid-flow; green "Buy" tag on the coin row | "Swap" is the most prominent dashboard button; Time Machine is premium | Partner exchanges with referral rewards ("Get ₹500 Reward") on the integration page |

## How P/L is shown

- **CoinGecko**
  - Summary cards: Current Balance, 24h Portfolio Change, **Total Profit / Loss** and Top Performer (24H).
  - The holdings table has 17 columns. Holdings and PNL are columns 15–16, so on a narrow screen they only appear after scrolling sideways.
  - The coin page shows Holdings Value, Total Cost, Average Net Cost and Total Profit / Loss, plus a PNL figure for each transaction.
  - The page never uses the words "realised" or "unrealised".
  - Two numbers disagreed: the transaction's PNL was +$0.03, while the coin's Total P/L was +$2.85.
- **CoinStats**
  - The P/L column has a dropdown: **All Time** (with a one-line explanation), **Unrealized**, **Realized**, **Last Trade** and **24 Hours**.
  - The dashboard showed three different numbers at once: "Today +$9.37", "1 trade today −$0.34 P/L" and an all-time P/L of −$0.12.
- **KoinX**
  - No P/L could be seen, because no transaction could be added.
  - The Overview page is grouped by Indian financial year ("FY 2025-26") and focuses on tax.

**Seen in two products:** a coin bought one minute earlier already showed a 24-hour gain (CoinGecko "+$7.61 24h Portfolio Change", CoinStats "Today +$9.37, +1.9% in 24 hours"). Both apply the 24-hour price change to everything held now, including coins bought today.

## Currency (INR)

- **CoinGecko:** INR is available in the site currency picker and for a transaction's price. It is not in the suggested list, so you have to search for it.
- **CoinStats:** INR is available in the currency menu, again only through search.
- **KoinX:** India-first (Indian exchanges listed first, Indian financial year, rewards in ₹). No values were on screen, so INR display could not be checked.
- **Display not observed:** none of these settings was changed, so no portfolio was actually seen in INR.

## Step logs

### CoinGecko (`coingecko/`)
1. `01` Portfolio landing → "Build Portfolio" → `02` sign-up wall (Google / Apple / email) → Google.
2. `03` Two-step intro carousel, then `04` a wallet-tracking upsell banner above the empty portfolio and `05` the empty state.
3. `06` "Add Assets" opens a search sheet → type "bitcoin" → `07` Bitcoin is the **4th result**, below three RWA/ETF entries.
4. `08` Select Bitcoin, then scroll to reach "Add Assets (1 assets selected)" → `09` the popup "Tired of adding coins manually?" → "Maybe later".
5. `10` Bitcoin now appears as a row without any holdings. `11` Scroll sideways to "Actions", then "+" (tooltip "Add transaction").
6. `12` The form has tabs Buy/Sell/Transfer, with Bitcoin pre-selected. It asks for Total spent, Quantity, Price per asset (with a "Use Market" link) and Date & Time (filled with now). Fees & Notes are folded away.
   - `13` The currency list for the price includes INR when searched.
7. `14` Enter quantity 0.01 → "Use Market" → `15` "Add Transaction" → summary cards.
8. `16` Holdings and PNL columns (after scrolling sideways) → `17` coin page with the transaction list → `18` site currency picker: INR found by search.

### CoinStats (`coinstats/`)
1. `01` The landing page pushes "Connect Binance / MetaMask / Coinbase".
   - The cookie banner's first layer offers only "Accept". Its settings had all non-essential cookies **on by default**; I switched them off.
2. `02` Profile menu → "Get Started" → `03` sign-up box: email, large "Continue with Wallet" and "Continue with Coinbase" buttons, social icons below.
3. After Google sign-in the user stays on the marketing page. `04` The currency menu lists INR (found by search).
4. `05` Briefcase icon → "Select Portfolio to Connect" shows only exchanges and wallets.
   - `06` "Connect Other" opens "300+ platforms".
   - `07` Searching "manual" gives only Custom Exchange / Custom Wallet. Custom Exchange turned out to be CSV upload only.
5. `08` "Add Manual Portfolio" is pinned below the list → `09` form with Portfolio Name, Total Cost and a "Calculate Amount on Total" toggle (unexplained) → Save.
   - Nothing confirmed the save; I had to reopen the briefcase.
6. `10` Portfolio list → `11` dashboard → `12` empty state with no button.
7. `13` "Add Transaction" → coin list with Bitcoin first → `14` form: Buy/Sell/Transfer, portfolio pre-selected, price pre-filled, date optional, "Add another" checkbox.
8. `15` Quantity 0.01 → `16` Save → toast → `17` "Today +$9.37" card.
9. `18` P/L column → `19` P/L modes dropdown.

### KoinX (`koinx/`)
1. `01` Landing: "Simplify Your Crypto Taxes"; "Calculate My Taxes" opens the app in a new tab. `02` The cookie banner has a clear "Reject All".
2. `03` Get Started: email or mobile, Cloudflare check, Google → `04` name (filled from Google) + country (India).
3. `05` "Select where you traded crypto" lists Indian exchanges first.
   - `06` Clicking Next without a choice gives "Please select at least one integration to continue".
   - `07` Searching "manual" finds only wallets.
4. `08` Transactions page (opened directly by URL): "Please add a integration".
5. `09` Add Integration: partner offers and 14 pages of integrations → `10` "custom" → `11` Custom File needs a template upload before Submit enables. **Stopped here.**
6. `12` Overview: FY 2025-26 selector; its "Add Transactions" button leads back to Add Integration.
