import { Link } from 'react-router';
import { PnlValue } from '@/components/shared/PnlValue';
import { useAuth } from '@/hooks/use-auth';
import { formatCurrency, formatQuantity } from '@/lib/format';
import { useHoldings } from './use-portfolio';

/**
 * USER_FLOWS Flow 3.5: on a coin page, if the user holds the coin, show what they hold, what
 * they paid and their P/L. Nothing is rendered for guests or coins the user does not hold.
 */
export function YourPosition({ coinId }) {
  const { user } = useAuth();
  const { data } = useHoldings({ enabled: Boolean(user) });
  const holding = data?.holdings.find((h) => h.coinId === coinId);
  if (!user || !holding) return null;

  const rows = [
    ['Quantity', `${formatQuantity(holding.quantity)} ${holding.symbol.toUpperCase()}`],
    ['Avg buy price', formatCurrency(holding.avgBuyPrice)],
    ['Invested', formatCurrency(holding.costBasis)],
    ['Value now', formatCurrency(holding.currentValue)],
  ];

  return (
    <section aria-labelledby="position-title" className="rounded-xl bg-surface p-4 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <h2 id="position-title" className="text-base font-semibold">
          Your position
        </h2>
        <span className="text-right">
          <span className="block text-xs text-text-muted">P/L</span>
          <PnlValue value={holding.unrealisedPnL} percent={holding.pnlPercent} />
        </span>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {rows.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs text-text-muted">{label}</dt>
            <dd className="mt-1 truncate font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <Link
        to={`/portfolio?tab=transactions&coin=${encodeURIComponent(coinId)}`}
        className="mt-3 inline-flex min-h-11 items-center text-sm text-text underline underline-offset-4 hover:text-text-muted"
      >
        See your {holding.name} transactions
      </Link>
    </section>
  );
}
