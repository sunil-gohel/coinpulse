import { cn } from '@/lib/utils';

// DESIGN.md §5: arrow only (no +/− sign), 10% tinted background, "up"/"down" for screen readers.
export function ChangePill({ value, className }) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return <span className={cn('text-xs text-text-muted', className)}>—</span>;
  }
  const isUp = value >= 0;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium tabular-nums',
        isUp ? 'bg-profit/10 text-profit' : 'bg-loss/10 text-loss',
        className,
      )}
    >
      <span aria-hidden="true">{isUp ? '▲' : '▼'}</span>
      <span className="sr-only">{isUp ? 'up' : 'down'}</span>
      {Math.abs(value).toFixed(2)}%
    </span>
  );
}
