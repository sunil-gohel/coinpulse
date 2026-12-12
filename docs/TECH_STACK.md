# TECH STACK

Everything here is free and open source, or has a free tier that is enough for this project.

## Frontend (`/client`)
| Purpose | Library | Why |
|---|---|---|
| Build tool | **Vite** | Fast dev server, simple config |
| UI | **React 18+** | Required by MERN |
| Routing | **React Router** | Standard routing, protected routes |
| Styling | **Tailwind CSS** | Utility-first, design tokens in config |
| Components | **shadcn/ui** (Radix UI) | Accessible, copy-in components we own |
| Server state | **TanStack Query** | Caching, refetch interval, loading/error states |
| HTTP | **axios** | Interceptors, `withCredentials` |
| Forms | **react-hook-form** + **zod** | Simple forms with shared validation |
| Charts | **Recharts** | Line, area, donut charts |
| Icons | **lucide-react** | Comes with shadcn/ui |
| Font | **@fontsource/inter** (OFL, free) | Inter self-hosted from our own domain: 400/500/600/700, `font-display: swap`. Replaced the Google Fonts `<link>`, which blocked rendering for ~1 s on mobile. |
| Toasts | **sonner** | shadcn/ui default toast |

## Backend (`/server`)
| Purpose | Library | Why |
|---|---|---|
| Runtime | **Node.js (LTS)** | Required by MERN |
| Framework | **Express** | Required by MERN |
| Database ODM | **Mongoose** | Schemas, validation, indexes |
| Auth | **jsonwebtoken** + **bcryptjs** | JWT in httpOnly cookie, hashed passwords |
| Cookies | **cookie-parser** | Read auth cookie |
| Validation | **zod** | Validate body/params/query |
| Security | **helmet**, **cors**, **express-rate-limit** | Basic hardening |
| Cache | **node-cache** | In-memory TTL cache for CoinGecko responses |
| HTTP client | **axios** | Calls to CoinGecko |
| Logging | **morgan** | Request logs in dev |
| Dev | **nodemon** | Auto-restart |

## Analytics & monitoring (T10.4, not added yet)
| Purpose | Library | Why |
|---|---|---|
| Product analytics, funnels, session replay | **posthog-js** (client) | See where users drop off (e.g. sign-up → first transaction); replays mask all inputs |
| Error tracking | **@sentry/react** (client) + **@sentry/node** (server) | Errors with stack traces from production, on both sides |

Privacy: no emails, names or typed values leave the app (replay input masking on, `sendDefaultPii: false`); keys live in env vars.

## Testing (stretch S5)
| Purpose | Library |
|---|---|
| Server tests | **Vitest** + **Supertest** + **mongodb-memory-server** |
| Client tests | **Vitest** + **React Testing Library** |
| CI | **GitHub Actions** (free for public repos) |

## Services
| Service | Plan | Used for |
|---|---|---|
| MongoDB Atlas | Free cluster (512 MB) | Database |
| CoinGecko API | Demo (free key, 10k calls/month, attribution required) | Market data |
| Vercel | Hobby (free) | Host the React app + proxy `/api` |
| Render | Free web service | Host the Express API |
| GitHub | Free | Code, issues, Actions |
| PostHog | Free tier | Analytics, funnels, session replay (T10.4) |
| Sentry | Developer (free) | Client + server error tracking (T10.4) |

## Tooling
- **Prettier** + **ESLint** (default React/Node configs)
- **Conventional Commits** for messages
- Node version pinned in `.nvmrc` and `"engines"` in `package.json`
- **VS Code REST Client** extension for manual API testing (requests saved in `docs/api.http`)

## Not allowed
- Paid APIs or paid tiers of any service
- Redux / Zustand (TanStack Query + React state are enough)
- Firebase / Supabase (we are practising our own MERN backend)
