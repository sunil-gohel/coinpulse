import { Sparkline } from '@/components/shared/Sparkline';
import { formatCurrency, formatPercent, formatQuantity, formatSignedCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';
import { ALLOCATION, HOLDINGS, sampleTrend } from './demo-data';
import { CoinDot } from './lab-parts';

const tone = (n) => (n >= 0 ? 'text-profit' : 'text-loss');
const shareOf = (id) => ALLOCATION.find((a) => a.id === id).share;
const HEAD = ['Asset', 'Qty', 'Avg buy', 'Invested', 'Price', '24h', '7d', 'Value', 'P/L', 'Alloc'];

// Kraken Pro / Linear density: 13px, 40px rows, every column right-aligned and tabular.
export function DenseHoldingsTable() {
  return (
    <div className="hidden overflow-hidden rounded-lg border border-border md:block">
      <table className="w-full text-[13px]">
        <thead className="bg-surface text-xs text-text-muted">
          <tr>
            {HEAD.map((h, i) => (
              <th key={h} scope="col" className={cn('h-9 px-3 font-medium', i === 0 ? 'text-left' : 'text-right', (h === '7d' || h === 'Avg buy') && 'hidden 2xl:table-cell')}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border tabular-nums">
          {HOLDINGS.map((h, i) => (
            <tr key={h.id} className="h-11 hover:bg-surface-2">
              <td className="px-3">
                <span className="flex items-center gap-2">
                  <CoinDot coin={h} size="sm" />
                  <span className="font-medium">{h.symbol}</span>
                  <span className="text-text-muted">{h.name}</span>
                </span>
              </td>
              <td className="px-3 text-right">{formatQuantity(h.quantity)}</td>
              <td className="hidden px-3 text-right 2xl:table-cell">{formatCurrency(h.avgBuy)}</td>
              <td className="px-3 text-right">{formatCurrency(h.invested)}</td>
              <td className="px-3 text-right">{formatCurrency(h.price)}</td>
              <td className={cn('px-3 text-right', tone(h.change24h))}>{formatPercent(h.change24h)}</td>
              <td className="hidden px-3 2xl:table-cell">
                <span className="flex justify-end">
                  <Sparkline data={sampleTrend(i + 1, h.change24h)} width={72} height={20} />
                </span>
              </td>
              <td className="px-3 text-right font-medium">{formatCurrency(h.value)}</td>
              <td className={cn('px-3 text-right whitespace-nowrap', tone(h.pnl))}>
                {formatSignedCurrency(h.pnl)}
                <span className="block text-xs">{formatPercent(h.pnlPercent)}</span>
              </td>
              <td className="px-3">
                <span className="flex items-center justify-end gap-2">
                  <span className="h-1 w-12 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                    <span className="block h-full" style={{ width: `${shareOf(h.id)}%`, backgroundColor: h.color }} />
                  </span>
                  <span className="w-10 text-right text-text-muted">{shareOf(h.id).toFixed(1)}%</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Below 768px the table becomes compact two-line rows, still denser than the current cards. */
export function DenseHoldingsList() {
  return (
    <ul className="divide-y divide-border rounded-lg border border-border md:hidden">
      {HOLDINGS.map((h) => (
        <li key={h.id} className="flex items-center gap-3 px-3 py-2.5 text-[13px] tabular-nums">
          <CoinDot coin={h} size="sm" />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">{h.symbol}</span>
            <span className="block truncate text-xs text-text-muted">
              {formatQuantity(h.quantity)} · avg {formatCurrency(h.avgBuy)}
            </span>
          </span>
          <span className="text-right">
            <span className="block font-medium">{formatCurrency(h.value)}</span>
            <span className={cn('block text-xs', tone(h.pnl))}>
              {formatSignedCurrency(h.pnl)} {formatPercent(h.pnlPercent)}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
