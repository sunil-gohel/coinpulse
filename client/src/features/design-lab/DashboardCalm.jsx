import { Plus } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { formatCurrency, formatPercent, formatQuantity, formatSignedCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';
import { ALLOCATION, HOLDINGS, RECENT_TRANSACTIONS, SUMMARY } from './demo-data';
import { AllocationBar, CoinDot } from './lab-parts';

const tone = (n) => (n >= 0 ? 'text-profit' : 'text-loss');
const NAV = ['Dashboard', 'Markets', 'Portfolio', 'Watchlist'];

// Robinhood / Mercury: no cards, one column, the number is the page. Hairlines instead of boxes.
function CalmNav() {
  return (
    <header className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 md:px-6">
      <Logo />
      <nav aria-label="Main" className="hidden gap-6 text-sm md:flex">
        {NAV.map((item, i) => (
          <a key={item} href="#" className={cn(i === 0 ? 'text-text' : 'text-text-muted hover:text-text')}>
            {item}
          </a>
        ))}
      </nav>
      <span className="grid size-8 place-items-center rounded-full bg-primary/15 text-sm font-semibold text-primary">D</span>
    </header>
  );
}

function Hero() {
  return (
    <section aria-labelledby="value-label" className="pt-8 md:pt-14">
      <p id="value-label" className="text-sm text-text-muted">Portfolio value</p>
      <p className="mt-1 text-5xl font-semibold tracking-tight tabular-nums md:text-6xl">{formatCurrency(SUMMARY.totalValue)}</p>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm tabular-nums">
        <span className={tone(SUMMARY.pnl)}>
          {formatSignedCurrency(SUMMARY.pnl)} ({formatPercent(SUMMARY.pnlPercent)}) all time
        </span>
        <span className={tone(SUMMARY.change24h)}>
          {formatSignedCurrency(SUMMARY.change24h)} ({formatPercent(SUMMARY.change24hPercent)}) today
        </span>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-bg">
          <Plus className="size-4" aria-hidden="true" /> Add transaction
        </button>
        <a href="#" className="text-sm text-text-muted underline-offset-4 hover:underline">
          How is this calculated?
        </a>
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-text-muted">Invested</dt>
          <dd className="mt-1 font-medium tabular-nums">{formatCurrency(SUMMARY.invested)}</dd>
        </div>
        <div>
          <dt className="text-text-muted">Realised from sales</dt>
          <dd className="mt-1 font-medium tabular-nums text-profit">{formatSignedCurrency(SUMMARY.realised)}</dd>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <dt className="text-text-muted">Allocation</dt>
          <dd className="mt-2">
            <AllocationBar allocation={ALLOCATION} />
            <span className="mt-2 block text-xs text-text-muted tabular-nums">
              {ALLOCATION.map((a) => `${a.symbol} ${a.share.toFixed(1)}%`).join(' · ')}
            </span>
          </dd>
        </div>
      </dl>
    </section>
  );
}

function HoldingRow({ h }) {
  return (
    <li className="flex items-center gap-3 py-4">
      <CoinDot coin={h} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium">{h.name}</span>
        <span className="block truncate text-xs text-text-muted tabular-nums">
          {formatQuantity(h.quantity)} {h.symbol} · avg {formatCurrency(h.avgBuy)}
        </span>
      </span>
      <span className="text-right tabular-nums">
        <span className="block font-medium">{formatCurrency(h.value)}</span>
        <span className={cn('block text-xs', tone(h.pnl))}>
          {formatSignedCurrency(h.pnl)} ({formatPercent(h.pnlPercent)})
        </span>
      </span>
    </li>
  );
}

export function DashboardCalm() {
  return (
    <div className="pb-24">
      <CalmNav />
      <main className="mx-auto max-w-3xl px-4 md:px-6">
        <Hero />
        <section aria-labelledby="holdings-title" className="mt-12">
          <div className="flex items-baseline justify-between">
            <h2 id="holdings-title" className="text-lg font-semibold">Holdings</h2>
            <a href="#" className="text-sm text-primary">View all</a>
          </div>
          <ul className="mt-2 divide-y divide-border">
            {HOLDINGS.map((h) => <HoldingRow key={h.id} h={h} />)}
          </ul>
        </section>
        <section aria-labelledby="activity-title" className="mt-12">
          <h2 id="activity-title" className="text-lg font-semibold">Recent activity</h2>
          <ul className="mt-2 divide-y divide-border text-sm">
            {RECENT_TRANSACTIONS.slice(0, 3).map((t) => (
              <li key={t.id} className="flex justify-between gap-3 py-3">
                <span>
                  {t.type === 'buy' ? 'Bought' : 'Sold'} {formatQuantity(t.quantity)} {t.symbol}
                  {t.note && <span className="text-text-muted"> · {t.note}</span>}
                </span>
                <span className="shrink-0 text-text-muted">{t.when}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <nav aria-label="Main" className="glass fixed inset-x-4 bottom-4 flex justify-around rounded-full border py-3 text-xs md:hidden">
        {NAV.map((item, i) => (
          <a key={item} href="#" className={i === 0 ? 'text-primary' : 'text-glass-text-muted'}>{item}</a>
        ))}
      </nav>
    </div>
  );
}
