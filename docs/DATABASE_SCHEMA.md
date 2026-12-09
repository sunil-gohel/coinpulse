# DATABASE SCHEMA (MongoDB + Mongoose)

Database: MongoDB Atlas free cluster. All models use `{ timestamps: true }` (adds `createdAt`, `updatedAt`).

## Relationships
```
User 1 ── 1 Watchlist        (coinIds array)
User 1 ── * Transaction      (buy/sell records)
MarketSnapshot               (single cached document, not linked to users)
```
Holdings are **not stored**. They are calculated from transactions on each request (see ARCHITECTURE.md §7). This keeps one source of truth.

## 1. User
| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | auto |
| `name` | String | required, trim, 2–50 chars |
| `email` | String | required, unique, lowercase, trim, valid email |
| `passwordHash` | String | required, `select: false` |
| `currency` | String | enum `['usd','inr']`, default `'usd'` (stretch S1) |

Indexes: `{ email: 1 }` unique.
`toJSON` transform removes `passwordHash` and `__v`.

## 2. Watchlist
| Field | Type | Rules |
|---|---|---|
| `userId` | ObjectId → User | required, unique |
| `coinIds` | [String] | CoinGecko ids, e.g. `"bitcoin"`; max 50; no duplicates (`$addToSet`) |

Indexes: `{ userId: 1 }` unique.

## 3. Transaction
| Field | Type | Rules |
|---|---|---|
| `userId` | ObjectId → User | required |
| `coinId` | String | required, CoinGecko id |
| `symbol` | String | required, uppercase (e.g. `BTC`) |
| `coinName` | String | required |
| `image` | String | coin logo URL |
| `type` | String | enum `['buy','sell']`, required |
| `quantity` | Number | required, > 0 |
| `pricePerCoin` | Number | required, ≥ 0 (USD) |
| `fee` | Number | default 0, ≥ 0 |
| `date` | Date | required, not in the future |
| `note` | String | optional, max 200 chars |

Indexes:
- `{ userId: 1, date: -1 }` — list a user's transactions, newest first
- `{ userId: 1, coinId: 1 }` — holdings per coin

## 4. MarketSnapshot
Fallback copy of the last successful top-100 markets response.
| Field | Type | Rules |
|---|---|---|
| `key` | String | unique, e.g. `"markets:usd:top100"` |
| `data` | Mixed | raw array from CoinGecko |
| `fetchedAt` | Date | required |

Indexes: `{ key: 1 }` unique. Upsert on each successful fetch.

## Storage estimate (512 MB free limit)
- Snapshot: ~250 KB (one document, overwritten).
- Transaction: ~300 bytes → 100,000 transactions ≈ 30 MB.
Well inside the free limit.

## Seed data
`server/src/scripts/seed.js` creates a demo user (`demo@coinpulse.dev` / `Demo@1234`) with 11 transactions across BTC, ETH, SOL over the last ~3 months, so reviewers can try the app without signing up. Run with `npm run seed` (in `server/`).
- Prices are real daily closes from CoinGecko (4 API calls per run). Dates are picked by rule (e.g. "cheapest day 3–14 days ago"), so the story holds whenever it runs: early buys, profit taken near a peak, a recent dip buy, with some holdings up, some down and some realised profit.
- Safe to re-run: it resets the demo password and replaces the demo user's transactions (visitors may have changed them). No other user is touched.
