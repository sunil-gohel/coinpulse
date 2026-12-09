import { Link, useNavigate } from 'react-router';
import { ChangePill } from '@/components/shared/ChangePill';
import { CoinCell } from '@/components/shared/CoinCell';
import { DataTable } from '@/components/shared/DataTable';
import { Sparkline } from '@/components/shared/Sparkline';
import { formatCompactCurrency, formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/utils';

const coinPath = (coin) => `/coins/${coin.id}`;
const trendLabel = (coin) =>
  `${coin.name} 7-day trend, ${coin.sparkline7d.at(-1) >= coin.sparkline7d[0] ? 'up' : 'down'}`;

// DESIGN.md §2: tables show a signed percentage (the sign, not only the colour, carries the meaning).
function SignedPercent({ value }) {
  const tone = typeof value === 'number' ? (value >= 0 ? 'text-profit' : 'text-loss') : 'text-text-muted';
  return <span className={tone}>{formatPercent(value)}</span>;
}

// No `sortValue`: the server paginates by market cap, so sorting one page of 20 would mislead.
const COLUMNS = [
  {
    key: 'rank',
    header: '#',
    cell: (c) => <span className="text-text-muted tabular-nums">{c.marketCapRank ?? '—'}</span>,
  },
  {
    key: 'coin',
    header: 'Coin',
    // A real link keeps the row reachable by keyboard (Tab + Enter) and allows open-in-new-tab.
    cell: (c) => (
      <Link to={coinPath(c)} className="block max-w-44 rounded outline-none xl:max-w-56">
        <CoinCell image={c.image} name={c.name} symbol={c.symbol} />
      </Link>
    ),
  },
  { key: 'price', header: 'Price', align: 'right', cell: (c) => formatCurrency(c.currentPrice) },
  { key: 'change24h', header: '24h', align: 'right', cell: (c) => <SignedPercent value={c.change24h} /> },
  { key: 'change7d', header: '7d', align: 'right', hideBelow: 'md', cell: (c) => <SignedPercent value={c.change7d} /> },
  {
    key: 'marketCap',
    header: 'Market cap',
    align: 'right',
    hideBelow: 'xl',
    cell: (c) => formatCompactCurrency(c.marketCap),
  },
  {
    key: 'sparkline',
    header: 'Last 7 days',
    align: 'right',
    hideBelow: 'md',
    cell: (c) => (
      <span className="inline-block align-middle">
        <Sparkline data={c.sparkline7d} label={trendLabel(c)} />
      </span>
    ),
  },
];

// USER_FLOWS Flow 4.6: on mobile each coin is a card (coin, price, 24h pill); the whole card is the link.
function MobileCoinCard(coin) {
  return (
    <Link
      to={coinPath(coin)}
      className="flex min-h-16 items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition-colors outline-none hover:bg-surface-2"
    >
      <span className="min-w-0">
        <CoinCell image={coin.image} name={coin.name} symbol={coin.symbol} />
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-sm font-medium tabular-nums">{formatCurrency(coin.currentPrice)}</span>
        <ChangePill value={coin.change24h} />
      </span>
    </Link>
  );
}

export function MarketsTable({ coins, isUpdating }) {
  const navigate = useNavigate();
  return (
    // While a new page or search loads, the old rows stay (no blink), just dimmed.
    <div aria-busy={isUpdating} className={cn('transition-opacity', isUpdating && 'opacity-60')}>
      <DataTable
        caption="Top coins by market cap"
        columns={COLUMNS}
        rows={coins}
        getRowKey={(c) => c.id}
        renderMobileCard={MobileCoinCard}
        onRowClick={(coin) => navigate(coinPath(coin))}
      />
    </div>
  );
}
