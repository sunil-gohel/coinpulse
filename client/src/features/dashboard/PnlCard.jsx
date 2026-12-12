import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { AnimatedNumber } from '@/components/shared/AnimatedNumber';
import { formatCurrency, formatPercent, formatSignedCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';

/**
 * The "bold moment" (Phase D): P/L gets size and a light tint of its own colour, not a full
 * gradient. Two bars show what was paid against what it is worth now, so the loss or gain is
 * visible at a glance; the numbers are always written out (colour is never the only cue).
 */
export function PnlCard({ summary }) {
  const pnl = summary.unrealisedPnL;
  const isUp = pnl >= 0;
  const Arrow = isUp ? ArrowUpRight : ArrowDownRight;
  const max = Math.max(summary.totalCost, summary.totalValue) || 1;
  const bars = [
    { label: 'Invested', value: summary.totalCost, className: 'bg-text/30' },
    {
      label: 'Value now',
      value: summary.totalValue,
      className: isUp ? 'bg-profit' : 'bg-loss',
    },
  ];

  return (
    <section
      aria-labelledby="pnl-title"
      className="rounded-xl bg-surface p-5 md:p-6"
      style={{
        backgroundImage: `linear-gradient(135deg, color-mix(in srgb, var(${isUp ? '--profit' : '--loss'}) 9%, transparent), transparent 65%)`,
      }}
    >
      <h2 id="pnl-title" className="text-sm text-text-muted">
        Total P/L
      </h2>
      <p className={cn('mt-1 text-3xl font-semibold tabular-nums md:text-4xl', isUp ? 'text-profit' : 'text-loss')}>
        <AnimatedNumber value={pnl} format={formatSignedCurrency} />
      </p>
      {typeof summary.unrealisedPnLPercent === 'number' && (
        <p
          className={cn('mt-1 inline-flex items-center gap-1 text-sm tabular-nums', isUp ? 'text-profit' : 'text-loss')}
        >
          <Arrow className="size-4" aria-hidden="true" />
          {formatPercent(summary.unrealisedPnLPercent)} on what you paid
        </p>
      )}

      <dl className="mt-6 space-y-3 text-sm tabular-nums">
        {bars.map((bar) => (
          <div key={bar.label} className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
            <dt className="text-text-muted">{bar.label}</dt>
            <dd className="flex items-center gap-3">
              <span className="h-2 flex-1 rounded-full bg-surface-2" aria-hidden="true">
                <span
                  className={cn('block h-full rounded-full transition-[width] duration-200 ease-out', bar.className)}
                  style={{ width: `${(bar.value / max) * 100}%` }}
                />
              </span>
              <span className="text-right">{formatCurrency(bar.value)}</span>
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-xs text-text-muted">
        Realised from sales: <span className="tabular-nums">{formatSignedCurrency(summary.realisedPnL)}</span>
      </p>
    </section>
  );
}
