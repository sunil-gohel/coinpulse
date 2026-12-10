import { StatCard } from '@/components/shared/StatCard';
import { formatCurrency, formatSignedCurrency } from '@/lib/format';

const tone = (value) => (typeof value !== 'number' ? undefined : value >= 0 ? 'text-profit' : 'text-loss');

/**
 * USER_FLOWS Flow 8.1 — research F4: the first row answers "what did I put in, what is it worth,
 * am I up?". P/L and 24h carry a sign and the pill an arrow, so colour is never the only cue (F9).
 */
export function DashboardStats({ summary }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatCard label="Total value" value={formatCurrency(summary.totalValue)} />
      <StatCard
        label="Invested"
        value={formatCurrency(summary.totalCost)}
        hint="What you paid for the coins you hold"
      />
      <StatCard
        label="Total P/L"
        value={formatSignedCurrency(summary.unrealisedPnL)}
        valueClassName={tone(summary.unrealisedPnL)}
        change={summary.unrealisedPnLPercent ?? undefined}
        hint={`Realised from sales: ${formatSignedCurrency(summary.realisedPnL)}`}
      />
      <StatCard
        label="24h change"
        value={formatSignedCurrency(summary.change24hValue)}
        valueClassName={tone(summary.change24hValue)}
        change={summary.change24hPercent ?? undefined}
      />
    </div>
  );
}
