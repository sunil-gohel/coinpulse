# TASKS — Development Roadmap

Work top to bottom, one task at a time. Each task = one plan → code → test → explain → commit.
Mark `[x]` when the task meets `ACCEPTANCE_CRITERIA.md`.

Estimated total: ~3 weeks at 2–3 hours/day.

## Phase 0 — Setup (Day 1)
- [x] **T0.1** Create GitHub repo `coinpulse`, add these docs, `.gitignore` (node_modules, .env, dist), `.nvmrc`. → `docs: add project planning documents`
- [x] **T0.2** Create MongoDB Atlas free cluster, DB user, allow network access; get connection string.
- [x] **T0.3** Create CoinGecko Demo account and API key.

## Phase 1 — Backend foundation (Days 2–3)
- [x] **T1.1** Scaffold `server/`: Express app, `server.js`/`app.js`, nodemon, morgan, helmet, cors, cookie-parser, `GET /api/health`. → `chore(server): scaffold express app`
- [x] **T1.2** `config/env.js` (zod-validated env), `config/db.js` (Mongoose connect), `AppError`, `errorHandler`, `notFound`, `validate` middleware. → `feat(server): add config, db connection and error handling`

## Phase 2 — Auth backend (Days 3–4)
- [x] **T2.1** `User` model + register/login/logout/me controllers, JWT cookie, `requireAuth`, auth rate limit (20 req / 15 min, login and register only; moved off `/me` in T5.1). Also adds the global API limiter (300 req / 15 min on all `/api` routes except `/api/health`). → `feat(auth): add jwt cookie authentication`
- [x] **T2.2** Test all auth endpoints with the VS Code REST Client extension; save the requests in `docs/api.http`. → `docs: add rest client requests for auth`

## Phase 3 — Market backend (Days 4–5)
- [x] **T3.1** `marketService`: CoinGecko axios client, node-cache, in-flight de-dupe, `MarketSnapshot` fallback. → `feat(market): add coingecko service with caching`
- [x] **T3.2** Market routes: coins list (search + pagination), coin detail, chart, search. → `feat(market): add market endpoints`

## Phase 4 — Frontend foundation (Days 6–7)
- [x] **T4.1** Scaffold `client/` with Vite + React, Tailwind, shadcn/ui init, Inter font, design tokens from DESIGN.md, Vite proxy for `/api`. → `chore(client): scaffold vite react app with tailwind and shadcn`
- [x] **T4.2** App shell: router, layout with sidebar/bottom nav, axios instance, TanStack Query provider, toast, 404 page, cold-start loader. → `feat(client): add app shell and routing`
- [x] **T4.2b** Glass design pass: glass tokens + `.glass` utility, floating pill bottom nav, glass header/top nav/sidebar/dropdown/toast, background glows, reduced-transparency fallback, `/design` preview (DESIGN.md §10). → `feat(ui): add glass design system`
- [x] **T4.3** Shared components: StatCard, ChangePill, CoinCell, Sparkline, DataTable, Skeletons, EmptyState, number formatters. → `feat(ui): add shared components and formatters`

## Phase 5 — Auth frontend (Day 8)
- [x] **T5.1** Login + Register pages, `useAuth` hook (`/me`), ProtectedRoute with `next` redirect, logout, demo login button. Demo login needs the demo user from the T9.1 seed. → `feat(auth): add login and register pages`

## Phase 6 — Markets frontend (Days 9–10)
- [x] **T6.1** Markets page: table/cards, search, pagination, auto-refresh, stale banner, CoinGecko footer. Also downsample `sparkline7d` on the server from 168 to ~40 points (a 20-coin page is ~67 KB today; a 100×32px sparkline does not need more). → `feat(market): add markets page`
- [x] **T6.2** Coin detail page: header, chart with ranges, stats grid. → `feat(market): add coin detail page`

## Phase 7 — Watchlist (Day 11)
- [x] **T7.1** Backend: `Watchlist` model + routes. → `feat(watchlist): add watchlist api`
- [x] **T7.2** Frontend: watchlist page, ☆ toggle on markets/detail with optimistic update + undo. → `feat(watchlist): add watchlist ui`

## Phase 8 — Portfolio (Days 12–15)
- [x] **T8.1** Backend: `Transaction` model + CRUD routes with ownership and quantity checks. → `feat(portfolio): add transactions api`
- [x] **T8.2** Backend: `portfolioService` (avg cost, P/L, allocation) + summary/holdings routes. Add a hand-calculated example as a unit test. → `feat(portfolio): add holdings and summary calculations`
- [x] **T8.3** Frontend: Add/Edit transaction modal/sheet with coin search combobox and total preview. → `feat(portfolio): add transaction form`
- [x] **T8.4** Frontend: Portfolio page (holdings table + transactions tab with edit/delete). → `feat(portfolio): add portfolio page`
- [x] **T8.5** Frontend: Dashboard (stat cards, allocation donut, top holdings, gainer/loser, empty state). "Your position" card on coin detail. → `feat(dashboard): add portfolio dashboard`

## Phase 9 — Polish (Days 16–17)
- [x] **T9.1** Seed script with demo user + transactions. → `chore: add demo seed script`
- [x] **T9.2** Responsive pass at 360 / 768 / 1440; keyboard + Lighthouse accessibility pass. → `fix(ui): responsive and accessibility improvements`
- [x] **T9.3** Landing page (hero, features, CTA). → `feat: add landing page`

## Phase 10 — Deploy (Day 18)
- [x] **T10.1** Deploy API on Render (env vars, start command, health check path `/api/health`). → `chore: add render deploy config`
- [x] **T10.2** Deploy client on Vercel with `vercel.json` rewrites; test login on the live URL. → `chore: add vercel config`
- [ ] **T10.3** Run seed against production DB; final check against every item in ACCEPTANCE_CRITERIA.md.
- [ ] **T10.4** Add PostHog (analytics, funnels, session replay with input masking) and Sentry (client + server error tracking), both free tier. Keys only in env vars; mask every input in replays and send no emails or names (Sentry `sendDefaultPii: false`). → `feat: add posthog analytics and sentry error tracking`

## Phase 11 — Showcase (Day 19)
- [x] **T11.1** README: live link, demo login, screenshots (desktop + mobile), 30-sec demo GIF, features, tech stack, architecture diagram, setup steps, "What I learned". → `docs: complete readme`
- [ ] **T11.2** Pin repo on GitHub profile, add topics (`mern`, `react`, `nodejs`, `mongodb`, `express`, `crypto`), add to resume + LinkedIn.

## UX track (runs alongside dev)
Research-led case study. Kit and rules: [`docs/ux/`](ux/research-plan.md). Never invent research data (see `CLAUDE.md`).
- [x] **U0** Research kit: research plan, interview script, survey, recruitment messages, competitive desk research, assumptions register. → `docs(ux): add research plan and ux track`
- [ ] **U1 Discover** — _(Dec 9, 2026: interviews not possible; replaced for now by app-store review mining, see `docs/ux/review-mining.md`. Survey stays open as a bonus.)_ Pilot the script with 1 person, launch the survey (40–60 responses), run 6–8 interviews, write notes per participant (codes, no names). → `docs(ux): add interview notes and survey results`
- [x] **U2 Define** _(secondary research based)_ — Affinity map → `docs/ux/findings.md` (each insight linked to evidence), validated/updated personas, journey map, update statuses in `assumptions.md`. → `docs(ux): add research findings`
- [ ] **U3 Competitive analysis** — Hands-on audit of CoinGecko, CoinStats, CoinMarketCap and KoinX; replace every "Verify" cell. _(CoinGecko, CoinStats, KoinX done Dec 9, 2026; CoinMarketCap left.)_ → `docs(ux): complete competitive audit`
- [x] **U4 Update flows** — **Before T8.3 starts:** turn findings into changes to `USER_FLOWS.md`, `ACCEPTANCE_CRITERIA.md` and, if agreed, the PRD. → `docs(ux): update flows from research`
- [ ] **U5 Usability test** — **After T9:** 5 participants on the live app (log a buy, read P/L, find allocation); task success, time, issues by severity. → `docs(ux): add usability test report`
- [ ] **U6 Case study** — Discover → Define → Design → Test → Outcome, with before/after assumptions and design changes; link from README. → `docs(ux): add case study`

## Phase D — Design refresh (after Phase 11) — _done_
> Direction: **"Calm by default (Robinhood/Mercury), bold at moments (Phantom/Zerion), dense when needed (Kraken Pro/Linear)."**
> Rules: free tools only; font stays Inter (a free Google font only if clearly needed); references are inspiration only, never copied (no logos, artwork, copy or screenshots in the repo). One task at a time; D1 starts only after a variant is chosen in D0.
- [x] **D0** Explore: look at public pages of Robinhood, Mercury, Phantom, Zerion, Kraken Pro and Linear; build 2 Dashboard and 2 Landing variants on `/design/variants` (dev only) with demo data; screenshots at 1440 and 360px; pick one direction. → `feat(design): add design refresh variants`
  - **Decision (Dec 11, 2026):** Dashboard B on desktop, with a Dashboard A-style start on mobile (big total value first, then the P/L card). Landing A plus Landing B's "P/L, with the math showing" section. Tweaks: P/L card gets a light tint, not a full red/green gradient; no duplicate "Invested"; keep the existing labelled sidebar (no icon rail); landing hero shows no red loss number; the landing preview shows portfolio value and a chart; no colourful icon tiles.
- [x] **D1** Foundations: type scale (hero 48–56px), spacing, fewer borders, colour rules (colour only on P/L and the primary action). Update DESIGN.md. → `feat(design): refresh design foundations`
- [x] **D2** Dashboard: chosen layout + portfolio value chart (1W / 1M / ALL). New backend endpoint for value over time, built from the user's transactions + CoinGecko price history, with caching. → `feat(dashboard): refresh layout and add portfolio value chart`
- [x] **D3** Data surfaces: Comfortable / Compact density toggle on Markets and Transactions; keyboard shortcuts (`/` focuses search, `N` opens a new transaction). → `feat(ui): add density toggle and keyboard shortcuts`
- [x] **D4** Landing: Landing A + the "P/L, with the math showing" section. → `feat: refresh landing page`
- [x] **D5** Motion: number tick animation, success animation when a transaction is saved, respect `prefers-reduced-motion`. → `feat(ui): add motion`
- [x] **D6** QA: Lighthouse accessibility 100, 360 / 768 / 1440 check, contrast check, live verify. → `fix(ui): design refresh qa`
  - Logged-out `GET /api/auth/me` returns 401, which the browser logs as a console error (Lighthouse best-practices 96). A 401 there is expected: answer "not logged in" without an error status, or otherwise stop logging it as an error.
  - Done: `/me` answers `200 { user: null }` when logged out. Add `robots.txt` (Lighthouse SEO 91 without it).
  - **Result (Dec 12, 2026):** accessibility 100 and best-practices 100 on every page (mobile + desktop); all text tokens ≥ 4.5:1 on every background (lowest 4.95:1); no horizontal overflow at 360 / 768 / 1440; coin page CLS 0.105 → 0.004 when logged in. SEO is 100 on public pages; login, register and pages behind login score lower on purpose (robots.txt disallows them).
- [x] **D7** Performance (asked after D6): route-level code splitting (React.lazy + Suspense with skeletons; Recharts only on the dashboard and coin pages), Inter self-hosted with `@fontsource/inter` (400–700, `font-display: swap`) instead of Google Fonts; README refresh. → `perf: split routes and self-host Inter`
  - **Result (Dec 12, 2026):** main JS 1,232 KB → 508 KB (gzip 374 → 164 KB). Live mobile performance: landing 72 → 94, markets 74 → 95, coin 75 → 95, login 75 → 97, register 78 → 96, 404 79 → 97. Desktop 99–100.

## Phase N — Narratives (after Phase 11, before Stretch) — _proposed, not built_
> **Evidence status: assumption, not a research finding.** None of the themes in the 250 coded reviews (`ux/review-mining.md`) is about narratives or sector exposure. The idea comes from a competitor feature (CoinGecko Learn, `ux/competitive-analysis.md` source 2). Tracked as **A20** in `ux/assumptions.md`; check it in U5 (usability test) before N2–N3. Add to the PRD only once we agree to build it.
> Data rule: categories come from CoinGecko through our backend and are cached (CLAUDE.md rule 5); no extra paid calls.
- [ ] **N1** Backend + Dashboard: "Exposure by theme" card in the slot next to the allocation donut. Map each coin's CoinGecko categories to a short fixed list (e.g. Layer 1, DeFi, Meme, AI, Stablecoin, Other); show % of portfolio value per theme. A coin can sit in more than one theme, so label it as "exposure", not a split that adds up to 100%. → `feat(dashboard): add exposure by theme`
- [ ] **N2** Frontend: theme tags on holdings rows and the coin page, plus a theme filter on the Holdings tab. → `feat(portfolio): add theme tags and filter`
- [ ] **N3** Backend + Frontend: Narratives market view: each theme's market cap and 24h change (CoinGecko `/coins/categories`, cached), with "you hold X% here" next to the themes the user owns. → `feat(market): add narratives view`

## Stretch (only after Phase 11)
- [ ] S1 Currency toggle USD/INR
- [ ] S2 Light theme
- [ ] S3 CSV export of transactions
- [ ] S4 In-app price alerts
- [ ] S5 Tests (Vitest + Supertest) + GitHub Actions CI
