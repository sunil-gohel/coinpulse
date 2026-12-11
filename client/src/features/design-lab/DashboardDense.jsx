import { ArrowDownRight, LayoutGrid, LineChart, Plus, Search, Star, Wallet } from 'lucide-react';
import { formatCurrency, formatPercent, formatQuantity, formatSignedCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';
import { ALLOCATION, HOLDINGS, RECENT_TRANSACTIONS, SUMMARY } from './demo-data';
import { DenseHoldingsList, DenseHoldingsTable } from './DenseHoldings';
import { AllocationBar, CoinDot } from './lab-parts';

const tone = (n) => (n >= 0 ? 'text-profit' : 'text-loss');
const NAV = [LayoutGrid, LineChart, Wallet, Star];

function Rail() {
  return (
    <nav aria-label="Main" className="fixed inset-y-0 left-0 hidden w-14 flex-col items-center gap-2 border-r border-border bg-surface pt-12 lg:flex">
      {NAV.map((Icon, i) => (
        <a key={i} href="#" aria-label={['Dashboard', 'Markets', 'Portfolio', 'Watchlist'][i]} className={cn('grid size-9 place-items-center rounded-md', i === 0 ? 'bg-surface-2 text-text' : 'text-text-muted')}>
          <Icon className="size-4" aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}

function TopBar() {
  return (
    <div className="flex h-12 items-center gap-3 border-b border-border px-4 text-[13px]">
      <span className="font-medium">Dashboard</span>
      <span className="ml-auto hidden h-8 w-64 items-center gap-2 rounded-md border border-border bg-surface px-2 text-text-muted sm:flex">
        <Search className="size-3.5" aria-hidden="true" /> Search coins
        <kbd className="ml-auto rounded border border-border px-1 text-[11px]">⌘K</kbd>
      </span>
      <button type="button" className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 font-medium text-bg sm:ml-0">
        <Plus className="size-3.5" aria-hidden="true" /> Add
        <kbd className="hidden rounded bg-bg/15 px-1 text-[11px] sm:inline">N</kbd>
      </button>
    </div>
  );
}

// Zerion / Phantom "bold moment": the one number people come for gets colour, size and a story.
function PnlHero() {
  const valueShare = (SUMMARY.totalValue / SUMMARY.invested) * 100;
  return (
    <section aria-labelledby="pnl-title" className="relative overflow-hidden rounded-2xl border border-loss/30 bg-[radial-gradient(120%_140%_at_0%_0%,rgb(239_105_112/0.28),transparent_60%),radial-gradient(80%_120%_at_100%_100%,rgb(240_185_11/0.18),transparent_60%)] bg-surface p-5">
      <h2 id="pnl-title" className="text-xs font-medium text-text-muted">Total P/L · all time</h2>
      <p className={cn('mt-2 text-4xl font-semibold tracking-tight tabular-nums', tone(SUMMARY.pnl))}>
        {formatSignedCurrency(SUMMARY.pnl)}
      </p>
      <p className={cn('mt-1 inline-flex items-center gap-1 text-sm tabular-nums', tone(SUMMARY.pnl))}>
        <ArrowDownRight className="size-4" aria-hidden="true" /> {formatPercent(SUMMARY.pnlPercent)} on what you paid
      </p>
      <div className="mt-5 space-y-2 text-xs tabular-nums">
        <div className="flex items-center gap-2">
          <span className="w-16 text-text-muted">Invested</span>
          <span className="h-2 flex-1 rounded-full bg-text/25" />
          <span className="w-20 text-right">{formatCurrency(SUMMARY.invested)}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-16 text-text-muted">Value now</span>
          <span className="h-2 flex-1"><span className="block h-full rounded-full bg-primary" style={{ width: `${valueShare}%` }} /></span>
          <span className="w-20 text-right">{formatCurrency(SUMMARY.totalValue)}</span>
        </div>
      </div>
    </section>
  );
}

function Kpis() {
  const items = [
    ['Total value', formatCurrency(SUMMARY.totalValue), null],
    ['24h change', formatSignedCurrency(SUMMARY.change24h), SUMMARY.change24hPercent],
    ['Invested', formatCurrency(SUMMARY.invested), null],
    ['Realised P/L', formatSignedCurrency(SUMMARY.realised), 1],
  ];
  return (
    <dl className="grid grid-cols-2 divide-border rounded-2xl border border-border bg-surface max-sm:divide-y sm:divide-x lg:grid-cols-2 lg:divide-x-0 lg:divide-y-0">
      {items.map(([label, value, change]) => (
        <div key={label} className="p-4">
          <dt className="text-xs text-text-muted">{label}</dt>
          <dd className={cn('mt-1 text-xl font-semibold tabular-nums', change !== null && tone(change))}>{value}</dd>
          {label === '24h change' && <dd className="text-xs text-loss tabular-nums">{formatPercent(change)}</dd>}
        </div>
      ))}
    </dl>
  );
}

function SideRail() {
  return (
    <aside className="space-y-4">
      <section aria-labelledby="alloc-title" className="rounded-lg border border-border p-4">
        <h2 id="alloc-title" className="text-[13px] font-medium">Allocation</h2>
        <div className="mt-3"><AllocationBar allocation={ALLOCATION} height="h-3" /></div>
        <ul className="mt-3 space-y-1.5 text-[13px] tabular-nums">
          {ALLOCATION.map((a) => (
            <li key={a.id} className="flex items-center gap-2">
              <span className="size-2 rounded-full" style={{ backgroundColor: a.color }} aria-hidden="true" />
              <span>{a.symbol}</span>
              <span className="ml-auto text-text-muted">{formatCurrency(a.value)}</span>
              <span className="w-12 text-right">{a.share.toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="tx-title" className="rounded-lg border border-border p-4">
        <h2 id="tx-title" className="text-[13px] font-medium">Recent transactions</h2>
        <ul className="mt-2 divide-y divide-border text-[13px] tabular-nums">
          {RECENT_TRANSACTIONS.map((t) => (
            <li key={t.id} className="flex items-center gap-2 py-2">
              <span className={cn('w-9 rounded px-1 text-center text-[11px] font-medium', t.type === 'buy' ? 'bg-profit/10 text-profit' : 'bg-loss/10 text-loss')}>
                {t.type === 'buy' ? 'Buy' : 'Sell'}
              </span>
              <CoinDot coin={HOLDINGS.find((h) => h.symbol === t.symbol)} size="sm" />
              <span>{formatQuantity(t.quantity)} {t.symbol}</span>
              <span className="ml-auto text-xs text-text-muted">{t.when}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

export function DashboardDense() {
  return (
    <div className="lg:pl-14">
      <Rail />
      <TopBar />
      <main className="mx-auto max-w-7xl space-y-4 p-4">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7"><PnlHero /></div>
          <div className="lg:col-span-5"><Kpis /></div>
        </div>
        <div className="grid gap-4 lg:grid-cols-12">
          <section aria-labelledby="hold-title" className="space-y-2 lg:col-span-8">
            <div className="flex items-center gap-1 text-[13px]">
              <h2 id="hold-title" className="rounded-md bg-surface-2 px-2.5 py-1 font-medium">Holdings</h2>
              <a href="#" className="px-2.5 py-1 text-text-muted">Transactions</a>
              <span className="ml-auto text-xs text-text-muted">3 assets</span>
            </div>
            <DenseHoldingsTable />
            <DenseHoldingsList />
          </section>
          <div className="lg:col-span-4"><SideRail /></div>
        </div>
      </main>
    </div>
  );
}
