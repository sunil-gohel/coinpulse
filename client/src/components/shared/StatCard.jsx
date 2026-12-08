import { ChangePill } from './ChangePill';

// DESIGN.md §5: muted 12px label, 24–32px tabular value, optional change pill. Cards stay solid (no glass).
export function StatCard({ label, value, change, valueClassName = '' }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 md:p-6">
      <p className="text-xs text-text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-semibold tabular-nums md:text-3xl ${valueClassName}`}>{value}</p>
      {change !== undefined && (
        <div className="mt-3">
          <ChangePill value={change} />
        </div>
      )}
    </div>
  );
}
