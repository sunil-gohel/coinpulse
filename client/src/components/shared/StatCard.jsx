import { cn } from '@/lib/utils';
import { ChangePill } from './ChangePill';

// DESIGN.md §5: muted 12px label, 24–32px tabular value, optional change pill. Cards stay solid (no glass).
// `hint` is an optional muted line under the value (e.g. the date of an all-time high).
export function StatCard({ label, value, change, hint, valueClassName }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 md:p-6">
      <p className="text-xs text-text-muted">{label}</p>
      <p className={cn('mt-1 text-2xl font-semibold tabular-nums md:text-3xl', valueClassName)}>{value}</p>
      {hint && <p className="mt-1 text-xs text-text-muted">{hint}</p>}
      {change !== undefined && (
        <div className="mt-3">
          <ChangePill value={change} />
        </div>
      )}
    </div>
  );
}
