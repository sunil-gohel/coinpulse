import { AnimatedNumber } from '@/components/shared/AnimatedNumber';
import { ChangePill } from '@/components/shared/ChangePill';
import { formatCurrency, formatSignedCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';

const tone = (value) => (typeof value !== 'number' ? 'text-text-muted' : value >= 0 ? 'text-profit' : 'text-loss');

/**
 * DESIGN.md §3 hero number: the one big number on the dashboard. On mobile it opens the page with
 * no card around it (calm, Dashboard A); from lg it sits in a card next to the P/L card (Dashboard B).
 */
export function ValueHero({ summary, holdingsCount }) {
  return (
    <section aria-labelledby="total-value-label" className="lg:rounded-xl lg:bg-surface lg:p-6">
      <h2 id="total-value-label" className="text-sm text-text-muted">
        Total value
      </h2>
      <p className="mt-1 text-display font-semibold tabular-nums [overflow-wrap:anywhere] md:text-hero">
        <AnimatedNumber value={summary.totalValue} format={formatCurrency} />
      </p>
      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm tabular-nums">
        <span className={cn('font-medium', tone(summary.change24hValue))}>
          {formatSignedCurrency(summary.change24hValue)}
        </span>
        {typeof summary.change24hPercent === 'number' && <ChangePill value={summary.change24hPercent} />}
        <span className="text-text-muted">
          in 24h · {holdingsCount} {holdingsCount === 1 ? 'coin' : 'coins'}
        </span>
      </p>
    </section>
  );
}
