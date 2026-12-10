# CoinPulse — Crypto Portfolio Tracker

> Track your crypto holdings, profit/loss and allocation with live market prices.
> Built with the MERN stack (MongoDB, Express, React, Node.js).

**🔗 Live demo:** [coinpulse-sunil.vercel.app](https://coinpulse-sunil.vercel.app) · **Demo login:** `demo@coinpulse.dev` / `Demo@1234`

> ⏳ The API runs on Render's free plan and sleeps when idle. The first load can take up to a minute — after that it's fast.

![CoinPulse demo: landing page, Try demo, dashboard, markets, coin detail and portfolio](docs/screenshots/demo.gif)

**Why CoinPulse?** In 250 app-store reviews of CoinStats and CoinGecko, the top complaint was numbers people couldn't trust (wrong P/L or average price), mostly caused by exchange sync, followed by ads and paywalls on basic tracking ([findings](docs/ux/findings.md)). So CoinPulse is **manual-first, needs no exchange login, has no ads, and shows P/L you can check yourself.**

## 📸 Screenshots
| Dashboard | Markets |
|---|---|
| ![Dashboard with total value, invested, P/L, top holdings and allocation](docs/screenshots/dashboard.png) | ![Markets table with prices, 24h change and 7-day sparklines](docs/screenshots/markets.png) |
| **Portfolio** | **Coin detail** |
| ![Portfolio holdings table](docs/screenshots/portfolio.png) | ![Bitcoin price chart and stats](docs/screenshots/coins-bitcoin.png) |

**Mobile (390px)**

<p>
  <img src="docs/screenshots/mobile-landing.png" alt="Landing page on mobile with the Try demo button" width="240" />
  <img src="docs/screenshots/mobile-dashboard.png" alt="Dashboard on mobile" width="240" />
  <img src="docs/screenshots/mobile-portfolio.png" alt="Portfolio holdings as cards on mobile" width="240" />
</p>

## ✨ Features
- 🔐 Secure auth with JWT in httpOnly cookies and bcrypt-hashed passwords; one-click **Try demo**
- 📈 Live market data for the top 100 coins with search, pagination and 7-day sparklines
- 📊 Coin detail pages with 24H / 7D / 30D / 1Y price charts
- ⭐ Personal watchlist with optimistic updates and undo
- 💼 Buy/sell transaction log: price per coin **or** total spent, fees, notes, and validation (can't sell more than you hold)
- 🧮 Holdings with average buy price, invested, unrealised & realised P/L, plus a "How is this calculated?" note
- 🍩 Dashboard with total value, 24h change, top gainer/loser and allocation chart
- ⚡ Server-side caching + database fallback to stay within free API limits
- 📱 Responsive from 360px to 1440px, keyboard accessible, Lighthouse accessibility 100

## 🛠 Tech Stack
**Frontend:** React, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Router, react-hook-form, zod, Recharts
**Backend:** Node.js, Express, Mongoose, JWT, bcryptjs, zod, helmet, express-rate-limit, node-cache
**Database:** MongoDB Atlas
**Deployment:** Vercel (client) · Render (API) · MongoDB Atlas (DB)
**Data:** CoinGecko API

## 🏗 Architecture
```mermaid
flowchart LR
  B["Browser<br/>React + Vite"] -- "/api/*" --> V["Vercel<br/>static client + rewrite"]
  V -- "same-origin proxy" --> A["Express API<br/>Render"]
  A --> M[("MongoDB Atlas<br/>users, transactions,<br/>watchlist, market snapshot")]
  A --> C["node-cache<br/>in-memory TTL cache"]
  C -- "cache miss only" --> G["CoinGecko Demo API"]
```
- The browser only ever talks to `/api` on its own origin, so the httpOnly auth cookie is first-party. Vercel rewrites `/api/*` to Render (Vite's proxy does the same locally).
- The frontend never calls CoinGecko. The API caches every market response, de-duplicates identical in-flight requests and falls back to the last snapshot in MongoDB if CoinGecko fails.

More detail in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## 🚀 Run locally
**Prerequisites:** Node.js 24 (see `.nvmrc`), a free MongoDB Atlas cluster, a free CoinGecko Demo API key.

```bash
git clone https://github.com/sunil-gohel/coinpulse.git
cd coinpulse

# 1. API
cd server
cp .env.example .env      # fill in MONGODB_URI, JWT_SECRET, COINGECKO_API_KEY
npm install
npm run seed              # optional: creates the demo user
npm run dev               # http://localhost:5050
npm test                  # unit tests (Vitest), incl. the hand-calculated P/L example

# 2. Client (new terminal)
cd client
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

## 📚 Project docs
| Doc | Description |
|---|---|
| [PRD](docs/PRD.md) | Product requirements and scope |
| [Design](docs/DESIGN.md) | UI/UX guidelines and design tokens |
| [Tech Stack](docs/TECH_STACK.md) | Libraries and services |
| [Architecture](docs/ARCHITECTURE.md) | System design, auth, caching |
| [Database Schema](docs/DATABASE_SCHEMA.md) | Mongoose models |
| [API](docs/API_DOCUMENTATION.md) | Endpoint reference |
| [API requests](docs/api.http) | Ready-to-run requests for the VS Code REST Client extension |
| [User Flows](docs/USER_FLOWS.md) | User journeys |
| [Acceptance Criteria](docs/ACCEPTANCE_CRITERIA.md) | Definition of done |
| [Tasks](docs/TASKS.md) | Development roadmap and UX track |

## 🔍 UX Research
CoinPulse is also a research-led product design case study. The UX track runs alongside development (see the [UX track in TASKS](docs/TASKS.md#ux-track-runs-alongside-dev)):
**Discover** (app-store review mining; survey and interviews planned) → **Define** (findings, personas, journey) → **Competitive analysis** → **Update flows** before the portfolio features are built → **Usability test** on the live app → **Case study**.

| Doc | Description |
|---|---|
| [Research plan](docs/ux/research-plan.md) | Goals, research questions, participants, timeline |
| [Interview script](docs/ux/interview-script.md) | 20-minute semi-structured interview (Hinglish) |
| [Survey](docs/ux/survey.md) | Google Form questions and screener |
| [Recruitment messages](docs/ux/recruitment-message.md) | WhatsApp and LinkedIn copy |
| [Review mining](docs/ux/review-mining.md) | Method for coding 250 public app-store reviews |
| [Findings](docs/ux/findings.md) | Insights, each linked to its evidence |
| [Proto-personas](docs/ux/proto-personas.md) | Personas from secondary research (assumptions) |
| [Competitive analysis](docs/ux/competitive-analysis.md) | CoinGecko, CoinStats, CoinMarketCap, KoinX |
| [Assumptions](docs/ux/assumptions.md) | Every PRD assumption and how it will be validated |

> Status: secondary research is done: 250 public app-store reviews coded into themes ([review mining](docs/ux/review-mining.md), [findings](docs/ux/findings.md)). Interviews have not been run yet, so the personas are **proto-personas (assumptions)** until real participants validate them. Findings only ever come from real sources.

## 🧠 What I learned
- **Cross-site cookies break login.** Vercel and Render are different sites, so the auth cookie was third-party. Proxying `/api/*` through a Vercel rewrite made it same-origin, with no CORS cookie tricks.
- **Free API limits shape the architecture.** CoinGecko's free plan has a monthly cap, so the API caches every market call, merges identical in-flight requests and keeps a MongoDB snapshot as a fallback. Downsampling 7-day sparklines from 168 to ~40 points also cut the markets payload a lot.
- **P/L has edge cases.** The average cost method, fees, partial sells and realised vs unrealised P/L are pinned down by a hand-calculated example in a unit test.
- **Accessibility needs checking, not assuming.** A keyboard walk found an `outline-none` that hid focus on every coin link, and Lighthouse caught a focusable chart inside an `aria-hidden` wrapper.
- **Research changes what you build.** Review mining showed trust in the numbers mattered more than features, so manual entry and "How is this calculated?" became the product's main message.

## 👤 Author
**Sunil Gohel** — Product Designer moving into Full Stack development
[LinkedIn](https://www.linkedin.com/in/sunil-gohel-9949ba147/)

---
Market data provided by [CoinGecko](https://www.coingecko.com/en/api).
