# CoinPulse — Crypto Portfolio Tracker

> Track your crypto holdings, profit/loss and allocation with live market prices.
> Built with the MERN stack (MongoDB, Express, React, Node.js).

**🔗 Live demo:** [coinpulse-sunil.vercel.app](https://coinpulse-sunil.vercel.app) · **Demo login:** `demo@coinpulse.dev` / `Demo@1234`

> ⏳ The API runs on Render's free plan and sleeps when idle. The first load can take up to a minute — after that it's fast.

<!-- Add screenshots and a demo GIF here once the UI is built -->
<!-- ![Dashboard](docs/screenshots/dashboard.png) -->

## ✨ Features
- 🔐 Secure auth with JWT in httpOnly cookies and bcrypt-hashed passwords
- 📈 Live market data for the top 100 coins with search, pagination and 7-day sparklines
- 📊 Coin detail pages with 24H / 7D / 30D / 1Y price charts
- ⭐ Personal watchlist with optimistic updates
- 💼 Buy/sell transaction log with validation (can't sell more than you hold)
- 🧮 Holdings, average buy price, unrealised & realised P/L
- 🍩 Dashboard with total value, 24h change and allocation chart
- ⚡ Server-side caching + database fallback to stay within free API limits
- 📱 Fully responsive, keyboard accessible, dark UI

## 🛠 Tech Stack
**Frontend:** React, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Router, react-hook-form, zod, Recharts
**Backend:** Node.js, Express, Mongoose, JWT, bcryptjs, zod, helmet, express-rate-limit, node-cache
**Database:** MongoDB Atlas
**Deployment:** Vercel (client) · Render (API) · MongoDB Atlas (DB)
**Data:** CoinGecko API

## 🏗 Architecture
```
React (Vercel) ──/api/*──▶ Vercel rewrite ──▶ Express API (Render) ──▶ MongoDB Atlas
                                                     │
                                                     └──▶ CoinGecko (cached in node-cache + DB snapshot)
```
More detail in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## 🚀 Run locally
**Prerequisites:** Node.js LTS, a free MongoDB Atlas cluster, a free CoinGecko Demo API key.

```bash
git clone https://github.com/<your-username>/coinpulse.git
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
**Discover** (survey + interviews with Indian crypto investors) → **Define** (findings, personas, journey) → **Competitive analysis** → **Update flows** before the portfolio features are built → **Usability test** on the live app → **Case study**.

| Doc | Description |
|---|---|
| [Research plan](docs/ux/research-plan.md) | Goals, research questions, participants, timeline |
| [Interview script](docs/ux/interview-script.md) | 20-minute semi-structured interview (Hinglish) |
| [Survey](docs/ux/survey.md) | Google Form questions and screener |
| [Recruitment messages](docs/ux/recruitment-message.md) | WhatsApp and LinkedIn copy |
| [Competitive analysis](docs/ux/competitive-analysis.md) | CoinGecko, CoinStats, CoinMarketCap, KoinX |
| [Assumptions](docs/ux/assumptions.md) | Every PRD assumption and how it will be validated |

> Status: research kit ready; no research has been run yet. Personas in the PRD are **assumptions** until validated. Findings will only ever come from real participants.

## 🧠 What I learned
<!-- Fill this in at the end: 3–5 bullet points about real problems you solved
     (e.g. cross-site cookies, API rate limits, P/L calculation edge cases). -->

## 👤 Author
**Sunil Gohel** — Product Designer moving into Full Stack development
[LinkedIn](https://www.linkedin.com/in/sunil-gohel-9949ba147/)

---
Market data provided by [CoinGecko](https://www.coingecko.com/en/api).
