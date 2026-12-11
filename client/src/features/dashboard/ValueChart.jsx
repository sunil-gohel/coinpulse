import { useId, useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Area, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { EmptyState } from '@/components/shared/EmptyState';
import { SegmentedControl } from '@/components/shared/SegmentedControl';
import { Skeleton } from '@/components/ui/skeleton';
import { useMediaQuery } from '@/hooks/use-media-query';
import { usePortfolioHistory } from '@/features/portfolio/use-portfolio';
import { formatCompactCurrency, formatCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';

const date = (options) => new Intl.DateTimeFormat('en-US', options);
const RANGES = {
  '1w': {
    label: '1W',
    tick: date({ weekday: 'short' }),
    tooltip: date({ month: 'short', day: 'numeric', hour: 'numeric' }),
  },
  '1m': {
    label: '1M',
    tick: date({ month: 'short', day: 'numeric' }),
    tooltip: date({ month: 'short', day: 'numeric', hour: 'numeric' }),
  },
  all: {
    label: 'ALL',
    tick: date({ month: 'short', day: 'numeric' }),
    tooltip: date({ dateStyle: 'medium' }),
  },
};
const OPTIONS = Object.entries(RANGES).map(([value, { label }]) => ({
  value,
  label,
}));
const AXIS_TICK = { fill: 'var(--text-muted)', fontSize: 12 };

function ChartTooltip({ active, payload, range }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm shadow-lg tabular-nums">
      <p className="font-semibold">{formatCurrency(point.value)}</p>
      <p className="text-xs text-text-muted">Invested {formatCurrency(point.invested)}</p>
      <p className="text-xs text-text-muted">{RANGES[range].tooltip.format(point.t)}</p>
    </div>
  );
}

/**
 * D2: portfolio value over time (TASKS Phase D). The value line is neutral, not green/red: a rise
 * can be a new buy, not profit (DESIGN.md §2 colour rules). The dashed "invested" line makes the
 * gap visible, and that gap is the P/L. The chart is hidden from screen readers; a sentence
 * under it gives the same information.
 */
export function ValueChart() {
  const [range, setRange] = useState('1m');
  const { data, isPending, isError, refetch, isPlaceholderData } = usePortfolioHistory(range);
  const isWide = useMediaQuery('(min-width: 640px)');
  const gradientId = useId();
  const height = isWide ? 260 : 200;
  const points = data?.points ?? [];

  let body;
  if (isPending)
    body = <Skeleton role="status" aria-label="Loading value chart" style={{ height }} className="w-full" />;
  else if (isError && !data) {
    body = (
      <EmptyState
        icon={TriangleAlert}
        message="Could not load the value chart."
        action={{ label: 'Try again', onClick: () => refetch() }}
      />
    );
  } else {
    const first = points[0];
    const last = points.at(-1);
    body = (
      <>
        <div aria-hidden="true" className={cn('transition-opacity', isPlaceholderData && 'opacity-40')}>
          <ResponsiveContainer width="100%" height={height}>
            <ComposedChart data={points} margin={{ top: 8, right: 0, bottom: 0, left: 0 }} accessibilityLayer={false}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--text)" stopOpacity={0.14} />
                  <stop offset="100%" stopColor="var(--text)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="t"
                type="number"
                scale="time"
                domain={['dataMin', 'dataMax']}
                tickFormatter={(t) => RANGES[range].tick.format(t)}
                tick={AXIS_TICK}
                tickLine={false}
                axisLine={false}
                minTickGap={48}
              />
              <YAxis
                hide={!isWide}
                orientation="right"
                domain={['auto', 'auto']}
                tickFormatter={formatCompactCurrency}
                tick={AXIS_TICK}
                tickLine={false}
                axisLine={false}
                width={64}
              />
              <Tooltip
                content={<ChartTooltip range={range} />}
                cursor={{ stroke: 'var(--text-muted)', strokeDasharray: '3 3' }}
              />
              <Line
                type="stepAfter"
                dataKey="invested"
                stroke="var(--text-muted)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="var(--text)"
                strokeWidth={2}
                fill={`url(#${gradientId})`}
                isAnimationActive={false}
                activeDot={{
                  r: 4,
                  fill: 'var(--text)',
                  stroke: 'var(--surface)',
                  strokeWidth: 2,
                }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        {first && !isPlaceholderData && (
          <p className="sr-only">
            Over {RANGES[range].label}, portfolio value went from {formatCurrency(first.value)} to{' '}
            {formatCurrency(last.value)}, with {formatCurrency(last.invested)} invested now.
          </p>
        )}
        {data.partial && (
          <p className="mt-2 text-xs text-text-muted">
            Some past prices were missing; those coins are left out of a few points.
          </p>
        )}
      </>
    );
  }

  return (
    <section aria-labelledby="value-chart-title" className="rounded-xl bg-surface p-4 md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="value-chart-title" className="font-semibold">
            Portfolio value
          </h2>
          <p className="mt-1 flex items-center gap-4 text-xs text-text-muted" aria-hidden="true">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-4 rounded bg-text" />
              Value
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 border-t border-dashed border-text-muted" />
              Invested
            </span>
          </p>
        </div>
        <SegmentedControl
          value={range}
          onChange={setRange}
          options={OPTIONS}
          label="Chart range"
          className="w-full sm:w-auto"
        />
      </div>
      {body}
    </section>
  );
}
