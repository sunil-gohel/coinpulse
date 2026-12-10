import { formatPercent, formatSignedCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';

const tone = (value) => (typeof value !== 'number' ? 'text-text-muted' : value >= 0 ? 'text-profit' : 'text-loss');

/**
 * P/L as "+$1,850.00" over "+61.67%". The sign carries the meaning, colour only repeats it
 * (DESIGN.md §2; research T11: red/green alone is hard for colour-blind users).
 */
export function PnlValue({ value, percent, inline = false, className }) {
  return (
    <span className={cn('tabular-nums', inline ? 'inline-flex gap-2' : 'flex flex-col items-end', className)}>
      <span className={cn('font-medium', tone(value))}>{formatSignedCurrency(value)}</span>
      {percent !== undefined && <span className={cn('text-xs', tone(percent))}>{formatPercent(percent)}</span>}
    </span>
  );
}
