import { Link } from 'react-router';
import { cn } from '@/lib/utils';
import { SNAPSHOT_LABEL } from './demo-data';

/** Coin mark without network images: a coloured disc with the first letter of the symbol. */
export function CoinDot({ coin, size = 'md' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid shrink-0 place-items-center rounded-full font-semibold text-bg',
        size === 'sm' ? 'size-5 text-[10px]' : size === 'lg' ? 'size-10 text-sm' : 'size-8 text-xs',
      )}
      style={{ backgroundColor: coin.color }}
    >
      {coin.symbol.charAt(0)}
    </span>
  );
}

/** Allocation as one thin segmented bar; the legend carries the numbers as text. */
export function AllocationBar({ allocation, height = 'h-2', gap = true }) {
  return (
    <div className={cn('flex w-full overflow-hidden rounded-full', height, gap && 'gap-0.5')} aria-hidden="true">
      {allocation.map((slice) => (
        <span key={slice.id} style={{ width: `${slice.share}%`, backgroundColor: slice.color }} />
      ))}
    </div>
  );
}

/** Top strip on every variant: what this is, that the data is a sample, and a way back. */
export function LabBanner({ name }) {
  return (
    <div className="border-b border-border bg-surface px-4 py-2 text-xs text-text-muted">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span>
          <span className="font-medium text-text">D0 · {name}</span> · {SNAPSHOT_LABEL}
        </span>
        <Link to="/design/variants" className="text-primary hover:underline">
          All variants
        </Link>
      </div>
    </div>
  );
}
