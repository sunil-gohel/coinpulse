import { useNavigate } from 'react-router';
import { CoinCell } from '@/components/shared/CoinCell';
import { DataTable } from '@/components/shared/DataTable';
import { PnlValue } from '@/components/shared/PnlValue';
import { CoinLink } from '@/features/market/CoinLink';
import { coinPath, useMarketsReturnState } from '@/features/market/coin-paths';
import { formatCurrency, formatQuantity } from '@/lib/format';

const toCoin = (h) => ({ id: h.coinId, name: h.name, symbol: h.symbol, image: h.image });

// Research F4 (R433, R234): avg buy, invested and P/L are columns in the list, not one tap deeper.
const COLUMNS = [
  {
    key: 'coin',
    header: 'Coin',
    sortValue: (h) => h.name,
    cell: (h) => (
      <CoinLink coin={toCoin(h)} className="block max-w-44 rounded outline-none">
        <CoinCell image={h.image} name={h.name} symbol={h.symbol} />
      </CoinLink>
    ),
  },
  {
    key: 'quantity',
    header: 'Quantity',
    align: 'right',
    hideBelow: 'lg',
    cell: (h) => (
      <>
        {formatQuantity(h.quantity)} <span className="text-text-muted uppercase">{h.symbol}</span>
      </>
    ),
  },
  {
    key: 'avg',
    header: 'Avg buy',
    align: 'right',
    sortValue: (h) => h.avgBuyPrice,
    cell: (h) => formatCurrency(h.avgBuyPrice),
  },
  {
    key: 'invested',
    header: 'Invested',
    align: 'right',
    sortValue: (h) => h.costBasis,
    cell: (h) => formatCurrency(h.costBasis),
  },
  {
    key: 'price',
    header: 'Price',
    align: 'right',
    hideBelow: 'xl',
    sortValue: (h) => h.currentPrice,
    cell: (h) => formatCurrency(h.currentPrice),
  },
  {
    key: 'value',
    header: 'Value',
    align: 'right',
    sortValue: (h) => h.currentValue,
    cell: (h) => formatCurrency(h.currentValue),
  },
  {
    key: 'pnl',
    header: 'P/L',
    align: 'right',
    sortValue: (h) => h.unrealisedPnL,
    cell: (h) => <PnlValue value={h.unrealisedPnL} percent={h.pnlPercent} />,
  },
];

// USER_FLOWS Flow 7.0 mobile: value and P/L on top, quantity · avg buy · invested below.
function HoldingCard(h) {
  return (
    <CoinLink
      coin={toCoin(h)}
      className="block rounded-xl border border-border bg-surface p-4 outline-none transition-colors hover:bg-surface-2"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="min-w-0">
          <CoinCell image={h.image} name={h.name} symbol={h.symbol} />
        </span>
        <span className="flex shrink-0 flex-col items-end">
          <span className="font-semibold tabular-nums">{formatCurrency(h.currentValue)}</span>
          <PnlValue value={h.unrealisedPnL} percent={h.pnlPercent} className="text-sm" />
        </span>
      </span>
      <span className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-3 text-xs">
        {[
          ['Quantity', formatQuantity(h.quantity)],
          ['Avg buy', formatCurrency(h.avgBuyPrice)],
          ['Invested', formatCurrency(h.costBasis)],
        ].map(([label, value]) => (
          <span key={label} className="min-w-0">
            <span className="block text-text-muted">{label}</span>
            <span className="block truncate tabular-nums">{value}</span>
          </span>
        ))}
      </span>
    </CoinLink>
  );
}

export function HoldingsTable({ holdings, caption = 'Your holdings' }) {
  const navigate = useNavigate();
  const returnState = useMarketsReturnState();
  return (
    <DataTable
      caption={caption}
      columns={COLUMNS}
      rows={holdings}
      getRowKey={(h) => h.coinId}
      renderMobileCard={HoldingCard}
      defaultSort={{ key: 'value', direction: 'desc' }}
      onRowClick={(h) => navigate(coinPath(toCoin(h)), { state: returnState })}
    />
  );
}
