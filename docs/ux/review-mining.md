# Review mining — secondary research (Dec 9, 2026)

> **Secondary research, not interviews.** Primary interviews could not be run, so this replaces U1 for now.
> These are public app-store reviews written by strangers about *other* products. They show what hurts people who already track crypto. They do not show what CoinPulse's own users want, and they are not a random sample.
> Every quote below is copied word for word and links to its source. Full list of coded reviews: [`review-evidence.csv`](review-evidence.csv) (no reviewer names kept).

## 1. Sources

| Source | Opened? | Reviews loaded | Notes |
|---|---|---|---|
| App Store — CoinStats (id1247849330), IN + US | Yes, public RSS feed | 169 | India store had only 19 reviews |
| App Store — CoinGecko (id1390323960), IN + US | Yes, public RSS feed | 300 | |
| Google Play — CoinStats (`com.coinstats.crypto.portfolio`) | Yes, "See all reviews" in the browser | 340 | Play does not show the reviewer's country |
| Google Play — CoinGecko (`com.coingecko.coingeckoapp`) | Yes, same way | 380 | |
| App Store / Play — **KoinX** | **Skipped** | 0 | No KoinX crypto app found in either store for India; `com.koinx.app` is an unrelated expense tracker |
| Reddit — r/CryptoIndia, r/IndiaInvestments, r/CryptoCurrency | **Skipped** | 0 | Blocked from this setup: Reddit returned 403, the browser pane refuses reddit.com, and web search can't reach it |

**What this means:** the evidence is about CoinStats and CoinGecko users, mostly writing in English from unknown countries. There is **no Indian-specific and no Reddit evidence** in this round. KoinX appears only through our own hands-on audit ([`competitive-analysis.md`](competitive-analysis.md)).

## 2. Method
1. Loaded 1,189 reviews (newest first, as each store shows them). Kept 955 that mention portfolio words (portfolio, P/L, transaction, sync, paywall, average…).
2. Shortlisted 585 that are at least 10 words long and mention a tracking topic.
3. Read **every** 1–3★ shortlisted review (317) and the 4–5★ ones that ask for something ("wish", "please add", "would be"…).
4. Coded each relevant review into one or more themes (affinity mapping). **250 reviews** ended up coded. A review can sit in more than one theme, so the counts below add up to more than 250.
5. Pure billing/refund complaints (auto-renewal, support not answering) were read but **not coded**: they are about a paid business, and CoinPulse is free.
6. Quotes kept under 15 words and checked by script to be exact substrings of the review.

## 3. Themes (how many reviewers said it)

| # | Theme | Reviewers | Play | App Store |
|---|---|---|---|---|
| T1 | P/L and average-cost numbers are wrong, so the app can't be trusted | **56** | 48 | 8 |
| T2 | Paywall, limits and ads on basic portfolio tracking | **50** | 33 | 17 |
| T3 | Exchange/wallet auto-sync is unreliable | **39** | 36 | 3 |
| T4 | Logging and editing trades by hand is clunky | **25** | 23 | 2 |
| T5 | Want total, money invested and P/L at a glance | **21** | 17 | 4 |
| T8 | Slow or down when the market moves | **21** | 14 | 7 |
| T6 | Lost data they had entered by hand | **13** | 7 | 6 |
| T7 | Don't want to connect wallets or share personal data | **8** | 7 | 1 |
| T9 | Local currency (not USD) | **6** | 6 | 0 |
| T10 | Watchlist and portfolio are different things | **4** | 4 | 0 |
| T11 | Red/green colour alone is hard to read | **1** | 1 | 0 |
| T12 | Want a value-over-time chart, not only a pie | **5** | 5 | 0 |
| P1 | *(positive)* Manual entry works and gives them control | **10** | 9 | 1 |
| P2 | *(positive)* One place for holdings across exchanges | **12** | 10 | 2 |
| W | Spreadsheet or paper is the benchmark or the fallback | **9** | 7 | 2 |

T3 is almost all CoinStats (39 of 39), because CoinGecko has no exchange sync. T4 is mostly CoinGecko (20 of 25), because CoinGecko is manual-only. So each theme partly reflects the product, not only the user.

## 4. Quotes by theme

**T1 — wrong numbers**
- "My average buy in number does not go lower" — CoinStats, Play, 1★, 9 Feb 2020 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=db645e2d-a445-48e4-ab70-ebc2f036776b))
- "The all time formula is completely inaccurate." — CoinStats, App Store US, 1★, 2025-07-11 ([source](https://apps.apple.com/us/app/id1247849330?see-all=reviews), review id 12880716860)
- "treats deposits/withdrawals across wallets & exchanges as trades" — CoinStats, Play, 3★, 15 Jul 2021 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=ac8a6a48-3817-4deb-bf22-9cef918179db))
- "if i can not trust my numbers what i see" — CoinStats, Play, 2★, 2 Apr 2021 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=00c88951-ec09-40e6-ac9f-48c8a2388fd3))
- "The best thing is to calculate cost manually right after transaction." — CoinStats, Play, 2★, 9 Sep 2020 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=a6b06a12-253d-4aa9-a8c6-a46a8df5f9d5))

**T2 — paywall and ads**
- "They now have a paywall to track your portfolio." — CoinGecko, App Store US, 1★, 2026-04-23 ([source](https://apps.apple.com/us/app/id1390323960?see-all=reviews), review id 13990873113)
- "I am NOT paying for such a simple feature." — CoinGecko, Play, 1★, 22 Apr 2026 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=7f559f0e-184b-462a-8c02-5596bfdc8a5a))
- "transaction limits for the free portfolio have completely ruined the user experience" — CoinGecko, Play, 1★, 28 Aug 2026 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=1a0d17de-0e4c-40d2-a190-155cc0565ef4))
- "getting an advert every time you open the app is just ridiculous" — CoinStats, Play, 2★, 17 Dec 2024 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=f992e19e-a435-4321-9643-f20447a6fafd))
- "you can track your portfolio if your portfolio value is greater than $40K" — CoinStats, App Store **IN**, 1★, 2024-11-08 ([source](https://apps.apple.com/in/app/id1247849330?see-all=reviews), review id 11926076083)

**T3 — sync breaks**
- "i never saw a true portfolio on the app reflecting my assets in binance" — CoinStats, Play, 1★, 23 Aug 2026 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=715721f8-ae9d-4a9f-b734-e76d7bc7737e))
- "transactional data import misses or lumps transactions" — CoinStats, Play, 2★, 9 Apr 2021 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=517e62e2-0116-43ac-a217-36a8aaec8fdd))
- "I still have to check my wallets manually to get a true picture." — CoinStats, Play, 2★, 12 Jun 2024 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=2eeb46b0-bbcf-456b-a1f1-3a1dec9d5903))

**T4 — manual entry friction**
- "I want to enter not the price per coin but total price spent" — CoinStats, Play, 5★, 12 May 2022 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=8f061649-0d18-413e-b7c0-ed52f1ee731d))
- "it autochanges what you input" — CoinGecko, Play, 2★, 25 Jul 2026 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=85918b91-bc7c-4b18-9714-e9f63e672951))
- "you need to add a coin to favourites before you can add transactions" — CoinGecko, Play, 1★, 25 Dec 2020 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=87b085a2-49fe-4f87-a78b-cd21b9e14b5f))
- "I find the portfolio manual transactions logging a bit cumbersome" — CoinGecko, Play, 4★, 13 Nov 2021 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=5b32cccb-e025-4a79-ad50-7f7cc56c4213))
- "it sometimes takes 2 or 3 attempts to manually enter a transaction." — CoinStats, Play, 4★, 15 Aug 2021 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=e4513fce-34cd-43d9-903a-863eac9feed3))
- Counter-view: "I wish you didn't have to enter the exact price you paid etc." — CoinGecko, Play, 4★, 4 Feb 2021 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=ee43b619-3dcb-40e9-b862-5987fbaad8dd))

**T5 — at a glance**
- "I want to know my total." — CoinStats, App Store US, 2★, 2024-12-31 ([source](https://apps.apple.com/us/app/id1247849330?see-all=reviews), review id 12127914273)
- "There is NO amount of money that was invested (costs)." — CoinGecko, Play, 3★, 29 Dec 2021 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=971a3683-09bb-4370-8589-9ddb4fbbae34))
- "donot show P/L in main portfolio screen" — CoinGecko, Play, 4★, 13 Mar 2021 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=d5e75188-19ab-4405-99bb-a41220da9ae0))
- "display the initial cost of each coin/token in the main portfolio" — CoinStats, Play, 4★, 1 Jun 2021 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=a228a05d-2f4c-4c98-9656-feb58c2c633f))
- "see in the graph how much I invested vs the market value" — CoinStats, Play, 4★, 25 Apr 2021 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=f9067f6b-fd18-4baf-93cc-0f0beddebc72))
- "improving or not on a daily basis" — CoinStats, App Store US, 1★, 2025-03-29 ([source](https://apps.apple.com/us/app/id1247849330?see-all=reviews), review id 12479920691)

**T6 — lost data**
- "now I have to spend hours manually re-adding all my coins" — CoinStats, App Store US, 1★, 2025-04-10 ([source](https://apps.apple.com/us/app/id1247849330?see-all=reviews), review id 12528217546)
- "Lost all my data that I meticulously added" — CoinGecko, App Store US, 1★, 2026-05-28 ([source](https://apps.apple.com/us/app/id1390323960?see-all=reviews), review id 14115626577)

**T7 — privacy**
- "without me ever having to give my wallet info or anything personal." — CoinGecko, Play, 5★, 25 Dec 2021 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=e5b6de29-2f53-4eeb-a5d8-0c7d71fd0d24))
- "connect an account at an exchange to it so I deleted it" — CoinStats, Play, 1★, 25 Oct 2021 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=82f1e1c6-e741-483e-99e2-7adc145899d5))
- "We don't want to create an account, connect a wallet, or connect an exchange." — CoinStats, Play, 1★, 8 Sep 2023 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=4076f6cb-0230-4f1e-ae9d-21fad1d908aa)) — note: CoinPulse *does* need an account.

**T8, T9, T10, T11, W**
- "when you MOST need this, it can't get data" — CoinGecko, Play, 1★, 3 May 2026 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=481dacc6-8607-448f-95fe-36836bee4bfc))
- "quick switch between two fiat currencies (usd and my local currency)" — CoinGecko, Play, 3★, 16 Oct 2021 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=6cbf8286-9789-40be-9850-5c47bb7fae2a))
- "a watchlist is a different thing to a portfolio" — CoinGecko, Play, 3★, 5 Dec 2021 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=bfbc6938-d3eb-4d4a-867e-009e4b76aa1f))
- "I can no longer distinguish the red and green of the percent change" — CoinGecko, Play, 4★, 10 Jan 2022 ([source](https://play.google.com/store/apps/details?id=com.coingecko.coingeckoapp&reviewId=3d8a4e90-2650-47eb-b5fd-12030373a331))
- "track your transactions on a separate spreadsheet for true accurate snapshots" — CoinStats, App Store US, 5★, 2025-08-25 ([source](https://apps.apple.com/us/app/id1247849330?see-all=reviews), review id 13059154406)
- "I realized I could stop calculating profits/ losses with paper." — CoinStats, Play, 5★, 7 Feb 2020 ([source](https://play.google.com/store/apps/details?id=com.coinstats.crypto.portfolio&reviewId=64b5dfc4-f932-4fd0-8c19-a53eeb180a8f))

App Store reviews have no per-review link; the link opens the app's reviews and the review id identifies it in the public feed (`itunes.apple.com/<cc>/rss/customerreviews/id=<app>/json`).

## 5. Limits
- Reviews over-represent angry and very happy people, and people who had a *bug that day*.
- Most reviewers are long-time users of big apps, not beginners trying a tracker for the first time.
- Counts are reviewers in this sample, not a share of all users. Use them to rank themes, not to say "X% of users".
- One coder (Claude, as the research assistant) did the coding; there was no second coder. Spot-check a few rows in the CSV before quoting the counts.
