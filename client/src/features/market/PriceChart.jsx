import { useId, useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChangePill } from '@/components/shared/ChangePill';
import { EmptyState } from '@/components/shared/EmptyState';
import { Skeleton } from '@/components/ui/skeleton';
import { useMediaQuery } from '@/hooks/use-media-query';
import { formatCompactCurrency, formatCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';
import { CHART_RANGES } from './chart-format';
import { useCoinChart } from './use-coin';

const AXIS_TICK = { fill: 'var(--text-muted)', fontSize: 12 };
const CHAR_WIDTH = 7.5; // ~width of one 12px Inter digit

// "$60.5K" needs far less room than "$0.00000327", so size the price axis to its longest label.
function priceAxisWidth(prices) {
  const longest = Math.max(...prices.map((price) => formatCompactCurrency(price).length));
  return Math.ceil(longest * CHAR_WIDTH) + 16;
}

function ChartTooltip({ active, payload, range }) {
  if (!active || !payload?.length) return null;
  const { time, price } = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm shadow-lg">
      <p className="font-semibold tabular-nums">{formatCurrency(price)}</p>
      <p className="text-xs text-text-muted">{range.tooltip.format(time)}</p>
    </div>
  );
}

function RangeTabs({ value, onChange }) {
  return (
    <div role="group" aria-label="Chart range" className="flex w-full gap-1 rounded-lg bg-surface-2 p-1 sm:w-auto">
      {CHART_RANGES.map((range) => (
        <button
          key={range.days}
          type="button"
          aria-pressed={range.days === value.days}
          onClick={() => onChange(range)}
          className={cn(
            'h-11 min-w-12 flex-1 rounded-md px-3 text-sm sm:h-9 sm:flex-none font-medium text-text-muted transition-colors hover:text-text',
            range.days === value.days && 'bg-surface text-primary shadow-sm hover:text-primary',
          )}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
}

// USER_FLOWS Flow 5.2. DESIGN.md §6: area chart, gradient from the line colour at 20% to 0%.
export function PriceChart({ coin }) {
  const [range, setRange] = useState(CHART_RANGES[1]);
  const { data, isPending, isError, refetch, isPlaceholderData } = useCoinChart(coin.id, range.days);
  const isWide = useMediaQuery('(min-width: 640px)');
  const gradientId = useId();

  const first = data?.[0]?.price;
  const last = data?.at(-1)?.price;
  const change = first ? ((last - first) / first) * 100 : undefined;
  const color = last >= first ? 'var(--profit)' : 'var(--loss)';
  const height = isWide ? 320 : 240;
  const prices = data?.map((point) => point.price) ?? [];

  let body;
  if (isPending) body = <Skeleton role="status" aria-label="Loading chart" style={{ height }} className="w-full" />;
  else if (isError && !data) {
    body = (
      <EmptyState
        icon={TriangleAlert}
        message="Could not load the price chart."
        action={{ label: 'Try again', onClick: () => refetch() }}
      />
    );
  } else {
    body = (
      // While another range loads, the old chart stays visible but dimmed.
      <div aria-busy={isPlaceholderData} className={cn('transition-opacity', isPlaceholderData && 'opacity-40')}>
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.2} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              type="number"
              scale="time"
              domain={['dataMin', 'dataMax']}
              ticks={data.length > 1 ? range.ticks(data[0].time, data.at(-1).time) : undefined}
              tickFormatter={(time) => range.tick.format(time)}
              tick={AXIS_TICK}
              tickLine={false}
              axisLine={false}
              minTickGap={40}
            />
            <YAxis
              hide={!isWide}
              orientation="right"
              domain={['auto', 'auto']}
              tickFormatter={formatCompactCurrency}
              tick={AXIS_TICK}
              tickLine={false}
              axisLine={false}
              width={priceAxisWidth([Math.min(...prices), Math.max(...prices)])}
            />
            <Tooltip
              content={<ChartTooltip range={range} />}
              cursor={{ stroke: 'var(--text-muted)', strokeDasharray: '3 3' }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              isAnimationActive={false}
              activeDot={{ r: 4, fill: color, stroke: 'var(--surface)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return (
    <section aria-labelledby="price-chart-heading" className="rounded-xl border border-border bg-surface p-4 md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 id="price-chart-heading" className="font-semibold">
            Price
          </h2>
          {change !== undefined && !isPlaceholderData && <ChangePill value={change} />}
          <span className="sr-only">over {range.label}</span>
        </div>
        <RangeTabs value={range} onChange={setRange} />
      </div>
      {body}
    </section>
  );
}
