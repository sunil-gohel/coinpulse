import { FEATURES } from '@/features/landing/landing-features';
import { CoinGeckoAttribution } from '@/features/market/CoinGeckoAttribution';
import { formatCurrency, formatPercent, formatSignedCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';
import { HOLDINGS, SUMMARY } from './demo-data';
import { CoinDot } from './lab-parts';

const pill = 'inline-flex h-12 items-center justify-center rounded-full px-6 text-base font-semibold';
const TILE_COLORS = ['bg-[#F0B90B]', 'bg-[#7DD3FC]', 'bg-[#F9A8D4]', 'bg-[#86EFAC]'];

// Phantom / Zerion: one big rounded, saturated canvas; dark text on a warm gradient.
function Hero() {
  return (
    <section aria-labelledby="bold-hero" className="relative rounded-[2rem] bg-[linear-gradient(160deg,#FFD54A_0%,#F0B90B_45%,#F08A3C_100%)] px-5 pt-4 pb-40 text-bg md:px-10 md:pb-52">
      <header className="flex h-12 items-center justify-between">
        <span className="text-lg font-bold">CoinPulse</span>
        <nav className="flex items-center gap-3 text-sm font-medium">
          <a href="#" className="hidden sm:inline">Log in</a>
          <button type="button" className="h-9 rounded-full bg-bg px-4 text-text">Try demo</button>
        </nav>
      </header>
      <div className="mx-auto max-w-3xl pt-14 text-center md:pt-20">
        <h1 id="bold-hero" className="text-4xl font-bold tracking-tight text-balance md:text-7xl">
          Your real P/L. No exchange login.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-pretty text-bg/80">
          Log trades by hand, see holdings and profit with live prices. No ads, ever.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" className={cn(pill, 'bg-bg text-text')}>Try demo</button>
          <a href="#" className={cn(pill, 'border-2 border-bg/80')}>Sign up free</a>
        </div>
      </div>
    </section>
  );
}

function FloatingCard() {
  return (
    <div className="relative z-10 mx-auto -mt-32 max-w-md px-4 md:-mt-40">
      <div className="rounded-3xl border border-white/10 bg-surface/95 p-5 shadow-2xl shadow-black/50 backdrop-blur">
        <p className="text-xs text-text-muted">Demo portfolio · total P/L</p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-loss">{formatSignedCurrency(SUMMARY.pnl)}</p>
        <p className="text-sm text-loss tabular-nums">{formatPercent(SUMMARY.pnlPercent)} on {formatCurrency(SUMMARY.invested)} invested</p>
        <ul className="mt-4 space-y-2">
          {HOLDINGS.map((h) => (
            <li key={h.id} className="flex items-center gap-3 rounded-2xl bg-surface-2 px-3 py-2 text-sm tabular-nums">
              <CoinDot coin={h} />
              <span className="flex-1 font-medium">{h.symbol}</span>
              <span className={h.pnl >= 0 ? 'text-profit' : 'text-loss'}>{formatSignedCurrency(h.pnl)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// The "honest P/L" moment: the sum written out, with the demo's own numbers.
function HonestMath() {
  const parts = [
    ['Value now', formatCurrency(SUMMARY.totalValue)],
    ['−', null],
    ['Invested', formatCurrency(SUMMARY.invested)],
    ['=', null],
    ['P/L', formatSignedCurrency(SUMMARY.pnl)],
  ];
  return (
    <section aria-labelledby="bold-math" className="mt-20 rounded-[2rem] border border-border bg-surface p-6 text-center md:p-12">
      <h2 id="bold-math" className="text-2xl font-bold md:text-4xl">P/L, with the math showing</h2>
      <p className="mx-auto mt-3 max-w-lg text-text-muted">No black box. Every total is a sum you can redo from your own trades.</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-2 tabular-nums sm:flex-row sm:gap-3">
        {parts.map(([label, value], i) =>
          value ? (
            <span key={i} className="w-full max-w-60 rounded-2xl bg-surface-2 px-4 py-3 text-center sm:w-auto sm:text-left">
              <span className="block text-xs text-text-muted">{label}</span>
              <span className={cn('text-xl font-bold', label === 'P/L' && 'text-loss')}>{value}</span>
            </span>
          ) : (
            <span key={i} className="text-2xl text-text-muted" aria-hidden="true">{label}</span>
          ),
        )}
      </div>
    </section>
  );
}

export function LandingBold() {
  return (
    <div className="mx-auto max-w-7xl p-3">
      <Hero />
      <FloatingCard />
      <main className="px-1 md:px-4">
        <ul className="mt-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="rounded-[1.75rem] border border-border bg-surface p-6">
              <span className={cn('grid size-12 place-items-center rounded-2xl text-bg', TILE_COLORS[i])}>
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-bold">{title}</h2>
              <p className="mt-2 text-sm text-text-muted">{body}</p>
            </li>
          ))}
        </ul>
        <HonestMath />
        <div className="py-10">
          <CoinGeckoAttribution />
        </div>
      </main>
    </div>
  );
}
