# DESIGN — UI/UX Guidelines

Design is done directly in code with Tailwind CSS + shadcn/ui. No Figma. This file is the single source of truth for the look and feel.

## 1. Principles
> **Design refresh (Phase D, Dec 2026):** *Calm by default (Robinhood/Mercury), bold at moments (Phantom/Zerion), dense when needed (Kraken Pro/Linear).* D1 rules below (§2 colour rules, §3 type scale, §4 spacing and borders) win over older text in this file.

1. **Data first.** Numbers are the hero. Big, aligned, easy to scan.
2. **Calm, not flashy.** Dark neutral surfaces; color only for meaning (profit, loss, focus).
3. **Fast feedback.** Every action shows a loading state, a success toast or an error message.
4. **Mobile-ready.** Every screen works at 360px width.

## 2. Color tokens (dark theme default)
Define as CSS variables in `client/src/index.css` and map them to Tailwind utilities with `@theme inline` in the same file (Tailwind v4 has no `tailwind.config.js`). shadcn/ui variables (`--background`, `--card`, `--ring`, …) point at these tokens, so shadcn components follow this palette automatically. Utility names: `bg-bg`, `bg-surface`, `bg-surface-2`, `border-border`, `text-text`, `text-text-muted`, `bg-primary`, `text-profit`, `text-loss`, `text-warning`.

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0B0E14` | App background |
| `--surface` | `#131722` | Cards, tables, sidebar |
| `--surface-2` | `#1C2130` | Hover rows, inputs |
| `--border` | `#262C3A` | Dividers, card borders |
| `--text` | `#E6E8EE` | Primary text |
| `--text-muted` | `#8A93A6` | Labels, secondary text |
| `--primary` | `#F0B90B` | Primary buttons, active nav, focus ring |
| `--profit` | `#16C784` | Positive change, buy |
| `--loss` | `#EF6970` | Negative change, sell (lightened from `#EA3943` to pass 4.5:1 contrast on `--surface-2`) |
| `--warning` | `#F5A524` | Warnings |

### Colour rules (D1)
Colour is a signal, so it is spent on two things only:
| Colour | Allowed on | Not on |
|---|---|---|
| `--primary` | The primary action button (one per view), the focus ring, the logo mark, the skip link | Text links, active nav items, eyebrows, icons, avatars, spinners, toggles |
| `--profit` / `--loss` | P/L numbers, 24h/7d changes, Buy/Sell labels, sparklines | Decoration, headings, icons that carry no gain/loss meaning |
| Chart category colours (`--chart-*`, coin colours) | Data series only (allocation, legends) | UI chrome |

Everything else uses `--text` and `--text-muted`. Text links are `--text` and **always underlined** (WCAG 1.4.1: a link must not rely on colour). Active nav is `--text` on a `--surface-2` / glass pill. A watchlisted star is filled `--text`.

Rule: never show profit/loss with color alone — always add a `+`/`−` sign or an ▲/▼ icon (accessibility).
Pills: arrow only. Tables/text: signed percentage (+2.34%).

Contrast: `--profit` and `--loss` text must stay ≥ 4.5:1 on `--bg`, `--surface` and `--surface-2`, including on their own 10% tint (ChangePill). Checked values: profit lowest 6.13:1, loss lowest 4.64:1 (both on `--surface-2` pill).

## 3. Typography
- Font: **Inter**, self-hosted with `@fontsource/inter` (free, OFL; weights 400–700, `font-display: swap`). Until it loads, an `Inter Fallback` face (Arial resized to Inter's metrics) keeps line breaks the same, so the swap causes no layout shift. Numbers use `font-variant-numeric: tabular-nums` so columns line up.
- Scale: `12 / 14 / 16 / 20 / 24 / 32 / 48 / 56 px` (Tailwind `text-xs` → `text-3xl`, plus `text-display` 48px and `text-hero` 56px, defined in `index.css`).
- **Hero number** (one per page: total value on the dashboard, the landing headline): `text-display` (48px) below 768px, `text-hero` (56px) above; semibold, tracking −0.02em, tabular. Nothing else on the page is bigger than 32px.
  - **Mobile exception (landing headline, < 640px):** `text-headline` = `clamp(36px, 24px + 3.75vw, 40px)`, line-height 1.1. A full sentence at 48px wraps to 6 lines at 360px and pushes "Try demo" below the fold; at 36–40px it takes 3–4 lines. From 640px it is `text-display`, from 768px `text-hero`. Numbers (the dashboard total value) keep 48px on mobile.
- Page title 24px semibold; section title 16–18px semibold; labels 12–14px muted.
- Body 14px on tables, 16px elsewhere. Headings semibold, body regular.

## 4. Spacing & layout
- 4px base grid (Tailwind default). Card padding `p-4` mobile, `p-6` desktop (`p-5` in dense surfaces).
- **Rhythm (D1):** 8px inside a group (label → value), 16px between items in a card, 24px between cards in a row, 32px (mobile) / 48px (desktop) between page sections.
- **Fewer borders (D1):** cards and panels are a `--surface` fill on `--bg` with no border. Borders stay only where they do a job: inputs and selects, table row dividers (`divide-border`), tooltips, and glass edges. Separate items with space first, a hairline divider second, a box last.
- Radius: `rounded-xl` cards (12px), `rounded-lg` buttons and inputs (8px). Set by shadcn's `--radius: 0.5rem` in `index.css`.
- Layout: left sidebar (240px) on ≥1024px; bottom tab bar on mobile.
- Max content width `1280px`, centered.

### Breakpoints
| Name | Width | Layout |
|---|---|---|
| Mobile | < 640px | Single column, bottom nav, tables become cards |
| Tablet | 640–1023px | Two-column grids, top nav |
| Desktop | ≥ 1024px | Sidebar + content |

## 5. Components (shadcn/ui based)
| Component | Notes |
|---|---|
| Button | Variants: `primary`, `secondary`, `ghost`, `destructive`. Loading state shows a spinner and disables the button. Disabled (any variant): `surface-2` background, `text-muted` text, `cursor-not-allowed` — never a faded primary. |
| Input / Select / DatePicker | Label above, error text below in `--loss`. |
| Card | `bg-surface rounded-xl`, no border (D1) |
| StatCard | Label (muted, 12px) + value (18px below 640px, 24–32px above; tabular) + change pill. Below 640px two cards share a row, so the value is smaller and wraps instead of overflowing. |
| Allocation bar (D2) | One segmented bar (hidden from screen readers) + a legend list with symbol, value and % as text. Others is always grey. Replaces the donut: it fits the dashboard's side column. |
| Portfolio value chart (D2) | Area line in `--text` (neutral: a rise can be a new buy, not profit) + a dashed `--text-muted` "invested" step line; the gap between them is the P/L. 1W / 1M / ALL in a SegmentedControl. Hidden from screen readers; an sr-only sentence states start value, end value and invested. |
| P/L card (D2) | The dashboard's "bold moment": P/L in `--profit`/`--loss` at 30–36px on a light tint of the same colour (≈9%, fading out), never a full gradient. Invested vs Value now as two bars with the amounts written out. |
| ChangePill | `▲ 2.34%` green or `▼ 1.20%` red — arrow only, no `+`/`−` sign. Small rounded background at 10% opacity. Screen-reader text says "up"/"down". |
| DataTable | Sticky header, sortable columns, right-aligned numbers, row hover `surface-2`.  **Density (D3):** Comfortable (cells `py-3`, default) or Compact (cells `py-1`, icon buttons 28–32px, still ≥ 24px for WCAG 2.5.8). One saved choice (`localStorage`) for Markets and Transactions; the toggle shows from 640px, because below that tables are cards. |
| CoinCell | 24px coin logo + name + muted symbol. |
| Sparkline | 7-day mini line chart, 100×32px, colored by 7d trend. |
| Modal / Sheet | Dialog on desktop, bottom sheet on mobile (transaction form). `ResponsiveDialog` (Radix Dialog): glass, close button 44px, sheet has a drag handle and scrolls inside. |
| SegmentedControl | 2–3 options in a row (Buy / Sell, price mode, tabs). Radix ToggleGroup, one option always on, arrow keys move between options. |
| Toast | Top-right desktop, top-center mobile. Auto-dismiss 4s; toasts with an action button (Retry, Undo) stay 10s. |
| Skeleton | Shown for every loading list/card — never a blank screen. |
| EmptyState | Icon + one-line message + primary action (e.g. "Add your first transaction"). |

## 6. Charts (Recharts)
- Line/area chart for price history; gradient fill from line color at 20% to 0%.
- Allocation: segmented bar (D2, was a donut); max 6 slices, the rest grouped as "Others".
- Tooltips show full value and date. Axis text `--text-muted`, 12px.
- Exception: the **Sparkline** is a plain SVG `<polyline>`, not Recharts. A markets page renders up to 100 of them, and a chart library per row is heavy for a 100×32px line. Optional `fill` prop adds a gradient under the line (line colour at 15% → 0%); tables use it without fill.

## 7. States checklist (every screen)
- Loading (skeleton) · Empty · Error (with retry) · Success
- Server cold start: full-page loader with "Waking up the server, this can take up to a minute on free hosting."

## 8. Accessibility
- Color contrast ≥ 4.5:1 for text.
- All interactive elements reachable by keyboard; visible focus ring (`--primary`).
- Inputs have labels; icons-only buttons have `aria-label`.
- Respect `prefers-reduced-motion`.

### Motion (D5)
- Subtle and short: **150–250ms, ease-out**, only to confirm that something changed. No motion on first load, no loops.
- **Number tick** (`useAnimatedNumber`, `<AnimatedNumber>`): dashboard total value and Total P/L count from the value on screen to the new one in 200ms when it changes (price refresh, saved trade). The first render shows the real number at once.
- **P/L bars** ease their width in 200ms.
- **Saved trade**: every success toast's icon is a ring that scales in (150ms) and a tick that draws itself (200ms, 100ms delay). Neutral colour, not green (green means profit).
- **Reduced motion**: the global rule in `index.css` sets animation and transition durations and delays to ~0, and `useAnimatedNumber` skips the tick, so values and icons simply appear in their final state.

### Keyboard shortcuts (D3)
| Key | Action |
|---|---|
| `/` | Focus the coin search (opens Markets first if you are elsewhere) |
| `N` | Open "Add transaction" (logged in only) |

- Ignored while typing in a field, inside a dialog or menu, or with Ctrl / ⌘ / Alt held.
- Exposed with `aria-keyshortcuts`; a `/` hint shows in the search field from 1024px.
- Can be turned off in the account menu (WCAG 2.1.4 Character Key Shortcuts: speech-input users can trigger single-key shortcuts by accident).

## 9. Number formatting
- Currency: `Intl.NumberFormat`, 2 decimals for ≥ $1, up to 6 significant digits below $1.
- Large numbers: compact (`$1.23B`) in tables, full in detail views. Exception: below 640px the coin detail stats grid (2 columns) shows compact values, because `$957,628,773,639.00` does not fit.
- Percentages: 2 decimals with sign (`+3.45%`).

## 10. Glass (floating surfaces)
An Apple "Liquid Glass" style for elements that float above the page. It tells the user "this sits on top", so it is used **only** on floating or overlay elements:

| Uses glass | Stays solid |
|---|---|
| Mobile bottom nav (floating pill), mobile header, tablet top nav, account dropdown, modal / bottom sheet, toast | Cards, tables, StatCards, forms, page content |
| Desktop sidebar: **subtle** glass (translucent + highlight, no blur, see Performance) | |

### Tokens (`index.css`)
| Token | Value | Use |
|---|---|---|
| `--glass-bg` | `rgb(19 23 34 / 0.75)` (`--surface` at 75%) | Glass background |
| `--glass-border` | `rgb(255 255 255 / 0.09)` | 1px edge |
| `--glass-highlight` | `rgb(255 255 255 / 0.10)` | 1px inner line along the top edge (light catching the rim) |
| `--glass-filter` | `blur(22px) saturate(180%)` | `backdrop-filter` |
| `--glass-text-muted` | `#B8C0CF` | Secondary text on glass (instead of `--text-muted`) |

Use the `.glass` utility class (background, border colour, highlight, shadow, blur). Add border sides on the element (`border`, `border-b`, ...). `.glass-pill` marks the active item inside glass; `.glass-subtle` is the no-blur sidebar version. On shadcn components that set their own background (e.g. dropdown), use `glass!` so it wins.

### Floating bottom nav (mobile)
- Pill shape (`rounded-full`), 16px from the screen edges and 16px + safe area from the bottom.
- Active tab: a glass pill behind it (`.glass-pill`: `black/20` tint, 1px highlight + faint rim), icon and label in `--text` (D1 colour rules; was `--primary`). Inactive: `--glass-text-muted`.
- Page content scrolls behind it; `main` has enough bottom padding that the last item can scroll above it.

### Background glows
Glass only shows when something is behind it, so the app background has two very soft radial glows (primary top-left, profit bottom-right, ≤ 10% opacity) on a fixed layer behind everything. They are plain gradients, not blurred elements, so they cost nothing to render.

### Accessibility
- Text on glass must be ≥ 4.5:1 (WCAG formula), measured against the worst case: glass over a solid `--text` white or `--primary` yellow backdrop. At 75%: `--text` 7.1:1, `--glass-text-muted` 4.8:1, `--primary` 4.8:1, `--primary` on `.glass-pill` 6.1:1.
- `prefers-reduced-transparency: reduce` and browsers without `backdrop-filter` get a solid `--surface` background.

### Performance
`backdrop-filter` is only used on small fixed/sticky elements (navs, header, menu, toast, sheet). Never on large scrolling areas, cards or lists. The desktop sidebar is full height, and nothing scrolls behind it, so it uses translucency without blur.
