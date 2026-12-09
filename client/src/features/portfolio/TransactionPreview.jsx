import { formatCurrency, formatQuantity } from '@/lib/format';
import { parseAmount, pricePerCoin } from './transaction-form';

const orZero = (value) => (Number.isFinite(value) ? value : 0);

/**
 * USER_FLOWS Flow 6.2: live "Total spent / received", and for a buy the average price after it
 * (research F1: people distrust an average they can't see being made).
 * The average uses the same rule as the server (fee included) and assumes this is the latest trade.
 */
export function TransactionPreview({ values, holding }) {
  const quantity = parseAmount(values.quantity);
  const price = pricePerCoin(values);
  const fee = orZero(parseAmount(values.fee));
  const ready = quantity > 0 && Number.isFinite(price);
  const isBuy = values.type === 'buy';
  const gross = ready ? quantity * price : null;
  const total = gross === null ? null : isBuy ? gross + fee : gross - fee;

  const held = holding?.quantity ?? 0;
  const newAverage =
    ready && isBuy ? ((holding?.avgBuyPrice ?? 0) * held + quantity * price + fee) / (held + quantity) : null;

  return (
    <dl className="space-y-2 rounded-lg bg-black/25 p-3 text-sm" aria-live="polite">
      <div className="flex items-baseline justify-between gap-3">
        <dt className="text-glass-text-muted">{isBuy ? 'Total spent' : 'Total received'}</dt>
        <dd className="text-lg font-semibold tabular-nums">{formatCurrency(total)}</dd>
      </div>
      {values.priceMode === 'total' && (
        <div className="flex justify-between gap-3">
          <dt className="text-glass-text-muted">Price per coin</dt>
          <dd className="tabular-nums">{formatCurrency(ready ? price : null)}</dd>
        </div>
      )}
      {fee > 0 && (
        <div className="flex justify-between gap-3">
          <dt className="text-glass-text-muted">{isBuy ? 'Includes fee' : 'After fee'}</dt>
          <dd className="tabular-nums">{formatCurrency(fee)}</dd>
        </div>
      )}
      {newAverage !== null && (
        <div className="flex justify-between gap-3">
          <dt className="text-glass-text-muted">{held > 0 ? 'New avg buy price' : 'Avg buy price'}</dt>
          <dd className="tabular-nums">{formatCurrency(newAverage)}</dd>
        </div>
      )}
      {!isBuy && holding && (
        <div className="flex justify-between gap-3">
          <dt className="text-glass-text-muted">You hold</dt>
          <dd className="tabular-nums">
            {formatQuantity(holding.quantity)} {holding.symbol}
          </dd>
        </div>
      )}
    </dl>
  );
}
