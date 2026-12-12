import { useNavigate } from 'react-router';
import { ChangePill } from '@/components/shared/ChangePill';
import { CoinCell } from '@/components/shared/CoinCell';
import { DataTable } from '@/components/shared/DataTable';
import { Sparkline } from '@/components/shared/Sparkline';
import { useDensity } from '@/hooks/use-local-setting';
import { formatCompactCurrency, formatCurrency, formatPercent } from '@/lib/format';
import { cn } from '@/lib/utils';
import { WatchlistStar } from '@/features/watchlist/WatchlistStar';
import { CoinLink } from './CoinLink';
import { coinPath, useMarketsReturnState } from './coin-paths';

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
    hideBelow: 'md',
    cell: (c) => <span className="text-text-muted tabular-nums">{c.marketCapRank ?? '—'}</span>,
  },
  {
    key: 'coin',
    header: 'Coin',
    // A real link keeps the row reachable by keyboard (Tab + Enter) and allows open-in-new-tab.
    cell: (c) => (
      <CoinLink coin={c} className="block max-w-40 rounded md:max-w-44">
        <CoinCell image={c.image} name={c.name} symbol={c.symbol} />
      </CoinLink>
    ),
  },
  { key: 'price', header: 'Price', align: 'right', cell: (c) => formatCurrency(c.currentPrice) },
  { key: 'change24h', header: '24h', align: 'right', cell: (c) => <SignedPercent value={c.change24h} /> },
  { key: 'change7d', header: '7d', align: 'right', hideBelow: 'xl', cell: (c) => <SignedPercent value={c.change7d} /> },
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
  {
    key: 'watch',
    header: <span className="sr-only">Watchlist</span>,
    // Tight padding: with the star, every px counts for the table to fit from 640px up.
    className: 'w-11 pr-2 pl-0',
    cell: (c) => <WatchlistStar coin={c} />,
  },
];

// USER_FLOWS Flow 4.6: on mobile each coin is a card (coin, price, 24h pill). The link and the star
// are siblings, because a button inside a link is invalid HTML and confuses screen readers.
function MobileCoinCard(coin) {
  return (
    <div className="flex items-center rounded-xl bg-surface transition-colors hover:bg-surface-2">
      <CoinLink
        coin={coin}
        className="flex min-h-16 min-w-0 flex-1 items-center justify-between gap-3 rounded-xl py-4 pl-4"
      >
        <span className="min-w-0">
          <CoinCell image={coin.image} name={coin.name} symbol={coin.symbol} />
        </span>
        <span className="flex shrink-0 flex-col items-end gap-1">
          <span className="text-sm font-medium tabular-nums">{formatCurrency(coin.currentPrice)}</span>
          <ChangePill value={coin.change24h} />
        </span>
      </CoinLink>
      <span className="px-1">
        <WatchlistStar coin={coin} size="lg" />
      </span>
    </div>
  );
}

export function MarketsTable({ coins, isUpdating, caption = 'Top coins by market cap' }) {
  const navigate = useNavigate();
  const returnState = useMarketsReturnState();
  const [density] = useDensity();
  return (
    // While a new page or search loads, the old rows stay (no blink), just dimmed.
    <div aria-busy={isUpdating} className={cn('transition-opacity', isUpdating && 'opacity-60')}>
      <DataTable
        caption={caption}
        columns={COLUMNS}
        rows={coins}
        getRowKey={(c) => c.id}
        renderMobileCard={MobileCoinCard}
        density={density}
        onRowClick={(coin) => navigate(coinPath(coin), { state: returnState })}
      />
    </div>
  );
}
