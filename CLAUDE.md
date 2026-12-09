# CLAUDE.md — Instructions for Claude Code

This file is read by Claude Code at the start of every session. Follow it strictly.

## Project
**CoinPulse** — a MERN crypto portfolio tracker. Users sign up, browse live market prices, keep a watchlist, record buy/sell transactions, and see holdings, profit/loss and allocation charts.

Purpose: portfolio project for a MERN / Full Stack Developer Intern job application. Code quality, readability and a clean git history matter more than feature count.

## Read these before writing code
All planning docs live in `/docs`. Read the relevant ones before starting any task:

| File | Use it for |
|---|---|
| `docs/PRD.md` | What we are building and why (scope, MVP vs stretch) |
| `docs/DESIGN.md` | Colors, typography, spacing, components, UI rules |
| `docs/TECH_STACK.md` | Allowed libraries and versions |
| `docs/ARCHITECTURE.md` | Folder structure, data flow, caching, auth |
| `docs/DATABASE_SCHEMA.md` | Mongoose models and indexes |
| `docs/API_DOCUMENTATION.md` | Every endpoint, request and response shape |
| `docs/USER_FLOWS.md` | Screen-by-screen user journeys |
| `docs/ACCEPTANCE_CRITERIA.md` | Definition of done for each feature |
| `docs/TASKS.md` | Ordered roadmap — work on ONE task at a time |
| `docs/ux/` | UX research track: research plan, interview script, survey, competitive analysis, assumptions |

If code and docs disagree, stop and ask me. Update the docs when we agree on a change.

## Hard rules
1. **100% free stack only.** MongoDB Atlas free cluster, CoinGecko Demo API, Vercel Hobby, Render Free, GitHub. Never suggest a paid service, paid API tier or paid npm package.
2. **One task at a time** from `docs/TASKS.md`. Do not jump ahead or add features that are not in the PRD.
3. **Plan first.** Before writing code for a task, show me a short plan (files to create/change). Wait for my OK.
4. **Explain after.** After finishing a task, give me a short explanation of what the code does and 2–3 interview questions I could be asked about it, with answers.
5. **Never call CoinGecko from the frontend.** All market data goes through our backend, which caches it (see ARCHITECTURE.md). The free plan has a monthly call limit.
6. **Never commit secrets.** `.env` files stay in `.gitignore`. Only `.env.example` is committed.
7. **Suggest a commit message** at the end of each task using Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`, `test:`). I will run the commit myself.
8. Keep files small (< ~200 lines). Prefer clear names over comments; comment only the "why".
9. **Kabhi bhi nakli user research data (quotes, interviews, survey results) mat banana. Personas tab tak 'assumption' marked rahenge jab tak real research se validate na hon.** (Never invent user research data. Personas stay marked as assumptions until real research validates them; see `docs/ux/assumptions.md`.)

## Code style
- JavaScript (ES modules) on both client and server. No TypeScript for now.
- Server: `async/await`, a central error handler, `zod` for request validation.
- Client: functional components + hooks, TanStack Query for server state, no Redux.
- Formatting: Prettier defaults, 2-space indent, single quotes, semicolons.
- Naming: `camelCase` for variables/functions, `PascalCase` for React components and Mongoose models, `kebab-case` for non-component file names.

## Commands
```bash
# server
cd server && npm install && npm run dev    # http://localhost:5050
# client
cd client && npm install && npm run dev    # http://localhost:5173
```
