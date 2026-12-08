// Development-only (used by /design): the T4.3 shared components with sample data.
import { Wallet } from 'lucide-react';
import { ChangePill } from '@/components/shared/ChangePill';
import { CoinCell } from '@/components/shared/CoinCell';
import { DataTable } from '@/components/shared/DataTable';
import { EmptyState } from '@/components/shared/EmptyState';
import { CardListSkeleton, StatCardSkeleton, TableSkeleton } from '@/components/shared/Skeletons';
import { Sparkline } from '@/components/shared/Sparkline';
import { formatCompactCurrency, formatCurrency, formatPercent } from '@/lib/format';

// A smooth random-looking walk, the same on every render (no Math.random).
const walk = (seed, drift) => Array.from({ length: 40 }, (_, i) => 100 + drift * i + 6 * Math.sin(i / 3 + seed) + 3 * Math.cos(i / 1.7 + seed * 2));

const SAMPLE_COINS = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', price: 97000.12, change24h: 1.24, marketCap: 1.92e12, spark: walk(1, 0.4) },
  { id: 'ethereum', name: 'Ethereum', symbol: 'eth', price: 3521.5, change24h: -0.85, marketCap: 4.23e11, spark: walk(2, -0.3) },
  { id: 'solana', name: 'Solana', symbol: 'sol', price: 142.31, change24h: 4.8, marketCap: 6.6e10, spark: walk(3, 0.6) },
  { id: 'cardano', name: 'Cardano', symbol: 'ada', price: 0.4521, change24h: -2.31, marketCap: 1.6e10, spark: walk(4, -0.2) },
  { id: 'pepe', name: 'Pepe', symbol: 'pepe', price: 0.000012, change24h: 0, marketCap: 5.1e9, spark: walk(5, 0) },
];

const trendLabel = (coin) => `${coin.name} 7-day trend, ${coin.spark.at(-1) >= coin.spark[0] ? 'up' : 'down'}`;

const COLUMNS = [
  { key: 'name', header: 'Coin', cell: (c) => <CoinCell name={c.name} symbol={c.symbol} />, sortValue: (c) => c.name },
  { key: 'price', header: 'Price', align: 'right', cell: (c) => formatCurrency(c.price), sortValue: (c) => c.price },
  { key: 'change24h', header: '24h', align: 'right', cell: (c) => <ChangePill value={c.change24h} />, sortValue: (c) => c.change24h },
  { key: 'marketCap', header: 'Market cap', align: 'right', hideBelow: 'md', cell: (c) => formatCompactCurrency(c.marketCap), sortValue: (c) => c.marketCap },
  { key: 'spark', header: 'Last 7 days', align: 'right', hideBelow: 'lg', cell: (c) => <span className="inline-block"><Sparkline data={c.spark} label={trendLabel(c)} /></span> },
];

function MobileCoinCard(coin) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4">
      <div className="min-w-0 space-y-1">
        <CoinCell name={coin.name} symbol={coin.symbol} />
        <p className="text-sm tabular-nums">{formatCurrency(coin.price)}</p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <Sparkline data={coin.spark} width={80} height={28} fill label={trendLabel(coin)} />
        <ChangePill value={coin.change24h} />
      </div>
    </div>
  );
}

export function ComponentsPreview({ Section }) {
  return (
    <>
      <Section title="DataTable (sort by any header; cards below 640px)">
        <DataTable
          caption="Sample coins"
          columns={COLUMNS}
          rows={SAMPLE_COINS}
          getRowKey={(c) => c.id}
          renderMobileCard={MobileCoinCard}
          defaultSort={{ key: 'marketCap', direction: 'desc' }}
        />
      </Section>

      <Section title="Sparkline: without fill (tables) and with fill">
        <div className="flex flex-wrap gap-6 rounded-xl border border-border bg-surface p-4">
          {SAMPLE_COINS.slice(0, 2).map((coin) => (
            <div key={coin.id} className="flex flex-wrap items-center gap-4" data-testid={`spark-${coin.id}`}>
              <Sparkline data={coin.spark} />
              <Sparkline data={coin.spark} fill />
              <Sparkline data={coin.spark} width={200} height={64} fill />
            </div>
          ))}
        </div>
      </Section>

      <Section title="ChangePill, CoinCell and formatters">
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-surface p-4 text-sm tabular-nums">
          <ChangePill value={2.34} />
          <ChangePill value={-1.2} />
          <ChangePill value={null} />
          <CoinCell name="Bitcoin" symbol="btc" image="https://invalid.example/missing.png" />
          <span>{formatCurrency(0.000012)}</span>
          <span>{formatCompactCurrency(1.23e9)}</span>
          <span>{formatPercent(3.45)}</span>
        </div>
      </Section>

      <Section title="Skeletons">
        <div className="grid gap-4 sm:grid-cols-2">
          <StatCardSkeleton />
          <CardListSkeleton rows={2} />
        </div>
        <TableSkeleton rows={3} />
      </Section>

      <Section title="EmptyState">
        <EmptyState icon={Wallet} message="Your portfolio is empty. Add your first transaction." action={{ label: 'Add transaction', onClick: () => {} }} />
      </Section>
    </>
  );
}
