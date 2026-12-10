// Number formatting rules from DESIGN.md §9. Formatters are created once: Intl.NumberFormat is slow to build.

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Below $1 we keep up to 6 significant digits, so $0.000012 does not show as $0.00.
const usdSmall = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumSignificantDigits: 6 });

const usdCompact = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 2,
});

const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: 'exceptZero',
});

const quantity = new Intl.NumberFormat('en-US', { maximumFractionDigits: 8 });

const compactNumber = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 });

const PLACEHOLDER = '—';
const isNumber = (value) => typeof value === 'number' && Number.isFinite(value);

/** $97,000.12 · $0.000012 · -$45.10 */
export function formatCurrency(value) {
  if (!isNumber(value)) return PLACEHOLDER;
  return Math.abs(value) >= 1 || value === 0 ? usd.format(value) : usdSmall.format(value);
}

/** $1.23B, for tables. Small values fall back to the full format. */
export function formatCompactCurrency(value) {
  if (!isNumber(value)) return PLACEHOLDER;
  return Math.abs(value) >= 1000 ? usdCompact.format(value) : formatCurrency(value);
}

/** Takes a percentage number (3.45, not 0.0345) → +3.45% · -1.20% · 0.00% */
export function formatPercent(value) {
  if (!isNumber(value)) return PLACEHOLDER;
  return percent.format(value / 100);
}

/** Coin amounts: up to 8 decimals, no trailing zeros → 0.05 · 1,250 */
export function formatQuantity(value) {
  if (!isNumber(value)) return PLACEHOLDER;
  return quantity.format(value);
}

/** Large plain numbers (e.g. coin supply), compact: 589.24T · 20.12M */
export function formatCompactNumber(value) {
  if (!isNumber(value)) return PLACEHOLDER;
  return compactNumber.format(value);
}

/** P/L amounts carry their sign (DESIGN.md §2): +$1,850.00 · -$45.10 · $0.00 */
export function formatSignedCurrency(value) {
  if (!isNumber(value)) return PLACEHOLDER;
  return value > 0 ? `+${formatCurrency(value)}` : formatCurrency(value);
}
