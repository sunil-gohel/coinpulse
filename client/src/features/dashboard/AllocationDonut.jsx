import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCurrency } from '@/lib/format';

// DESIGN.md §6: max 6 slices + "Others" (the server already groups them). Others is always grey.
const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', '#f472b6'];
const colorFor = (slice, index) => (slice.coinId === 'others' ? 'var(--text-muted)' : COLORS[index % COLORS.length]);

function SliceTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const slice = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm shadow-lg">
      <span className="uppercase">{slice.symbol}</span> · {slice.percent}% · {formatCurrency(slice.value)}
    </div>
  );
}

/**
 * USER_FLOWS Flow 8.4: placed after the numbers, not as the hero (A13 was challenged by research).
 * The chart is hidden from screen readers; the legend list carries the same data as text.
 */
export function AllocationDonut({ allocation }) {
  return (
    <section aria-labelledby="allocation-title" className="rounded-xl border border-border bg-surface p-4 md:p-6">
      <h2 id="allocation-title" className="text-base font-semibold">
        Allocation
      </h2>
      <div className="mt-4 flex flex-col items-center gap-6 sm:flex-row">
        <div className="size-44 shrink-0" aria-hidden="true">
          <ResponsiveContainer>
            {/* The chart is hidden from screen readers (the legend carries the data), so nothing
              inside it may take keyboard focus either (axe: aria-hidden-focus). */}
            <PieChart accessibilityLayer={false} tabIndex={-1}>
              <Pie
                rootTabIndex={-1}
                data={allocation}
                dataKey="value"
                nameKey="symbol"
                innerRadius="62%"
                outerRadius="100%"
                paddingAngle={allocation.length > 1 ? 2 : 0}
                stroke="none"
                isAnimationActive={false}
              >
                {allocation.map((slice, i) => (
                  <Cell key={slice.coinId} fill={colorFor(slice, i)} />
                ))}
              </Pie>
              <Tooltip content={<SliceTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="w-full space-y-2 text-sm">
          {allocation.map((slice, i) => (
            <li key={slice.coinId} className="flex items-center gap-3">
              <span
                className="size-3 shrink-0 rounded-sm"
                style={{ background: colorFor(slice, i) }}
                aria-hidden="true"
              />
              <span className="flex-1 uppercase">{slice.symbol}</span>
              <span className="text-text-muted tabular-nums">{formatCurrency(slice.value)}</span>
              <span className="w-14 text-right font-medium tabular-nums">{slice.percent}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
