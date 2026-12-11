import { formatCurrency } from '@/lib/format';

// DESIGN.md §6: max 6 slices + "Others" (the server already groups them). Others is always grey.
// Coin colours are data colours, allowed by the D1 colour rules (data series only).
const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', '#f472b6'];
const colorFor = (slice, index) => (slice.coinId === 'others' ? 'var(--text-muted)' : COLORS[index % COLORS.length]);

/**
 * D2 (Dashboard B): allocation as one segmented bar instead of a donut. Research A13 says
 * allocation is secondary, and a bar fits a side column. The bar is hidden from screen readers;
 * the legend carries the same data as text.
 */
export function AllocationBreakdown({ allocation }) {
  return (
    <section aria-labelledby="allocation-title" className="rounded-xl bg-surface p-4 md:p-6">
      <h2 id="allocation-title" className="font-semibold">
        Allocation
      </h2>
      <div className="mt-4 flex h-3 w-full gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
        {allocation.map((slice, i) => (
          <span
            key={slice.coinId}
            style={{
              width: `${slice.percent}%`,
              background: colorFor(slice, i),
            }}
          />
        ))}
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {allocation.map((slice, i) => (
          <li key={slice.coinId} className="flex items-center gap-3">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ background: colorFor(slice, i) }}
              aria-hidden="true"
            />
            <span className="flex-1 uppercase">{slice.symbol}</span>
            <span className="text-text-muted tabular-nums">{formatCurrency(slice.value)}</span>
            <span className="w-14 text-right font-medium tabular-nums">{slice.percent}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
