import { z } from 'zod';

// Inputs hold strings (what the user typed); numbers are parsed only when checking and saving.
export const parseAmount = (value) => {
  const text = String(value ?? '')
    .replace(/,/g, '')
    .trim();
  return text === '' ? NaN : Number(text);
};

const isAmount = (value) => Number.isFinite(parseAmount(value));

// The date input works in the user's local calendar, so "today" must be local too, not UTC.
export function todayLocal() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

/** Price per coin, whichever way the user entered it (USER_FLOWS Flow 6: "Total spent" mode). */
export function pricePerCoin({ priceMode, price, quantity }) {
  const amount = parseAmount(price);
  if (priceMode === 'perCoin') return amount;
  const qty = parseAmount(quantity);
  return qty > 0 ? amount / qty : NaN;
}

export const transactionSchema = z
  .object({
    type: z.enum(['buy', 'sell']),
    coin: z.object({ id: z.string(), symbol: z.string(), name: z.string(), image: z.string() }).nullable(),
    quantity: z.string(),
    priceMode: z.enum(['perCoin', 'total']),
    price: z.string(),
    date: z.string(),
    fee: z.string(),
    note: z.string().max(200, 'Note must be at most 200 characters'),
  })
  .superRefine((values, ctx) => {
    const issue = (path, message) => ctx.addIssue({ code: 'custom', path: [path], message });
    if (!values.coin) issue('coin', 'Choose a coin');
    if (!isAmount(values.quantity) || parseAmount(values.quantity) <= 0) issue('quantity', 'Enter a quantity above 0');
    if (!isAmount(values.price) || parseAmount(values.price) < 0) issue('price', 'Enter a price of 0 or more');
    if (values.fee.trim() !== '' && (!isAmount(values.fee) || parseAmount(values.fee) < 0)) {
      issue('fee', 'Fee must be 0 or more');
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) issue('date', 'Enter a valid date');
    else if (values.date > todayLocal()) issue('date', 'Date cannot be in the future');
  });

export function emptyValues({ coin = null, type = 'buy' } = {}) {
  return { type, coin, quantity: '', priceMode: 'perCoin', price: '', date: todayLocal(), fee: '', note: '' };
}

/** Form values for editing an existing transaction (always opens in "Price per coin" mode). */
export function valuesFromTransaction(tx) {
  return {
    type: tx.type,
    coin: { id: tx.coinId, symbol: tx.symbol, name: tx.coinName, image: tx.image ?? '' },
    quantity: String(tx.quantity),
    priceMode: 'perCoin',
    price: String(tx.pricePerCoin),
    date: tx.date.slice(0, 10),
    fee: tx.fee ? String(tx.fee) : '',
    note: tx.note ?? '',
  };
}

/** Request body for POST /transactions. */
export function toPayload(values) {
  return {
    coinId: values.coin.id,
    symbol: values.coin.symbol,
    coinName: values.coin.name,
    image: values.coin.image?.startsWith('https://') ? values.coin.image : '',
    type: values.type,
    quantity: parseAmount(values.quantity),
    pricePerCoin: pricePerCoin(values),
    fee: values.fee.trim() === '' ? 0 : parseAmount(values.fee),
    date: values.date,
    note: values.note.trim(),
  };
}

/**
 * For PATCH: only what changed. Sending an unchanged date would move a seeded midday trade to
 * midnight and could reorder same-day trades.
 */
export function toChanges(values, original) {
  const next = toPayload(values);
  const before = toPayload(original);
  return Object.fromEntries(Object.entries(next).filter(([key, value]) => value !== before[key]));
}

// API_DOCUMENTATION: validation details name fields like "body.pricePerCoin".
const SERVER_FIELD = {
  'body.quantity': 'quantity',
  'body.pricePerCoin': 'price',
  'body.fee': 'fee',
  'body.date': 'date',
  'body.note': 'note',
};

/** Puts a server error under the right input; returns false if it belongs to no field. */
export function applyServerError(error, setError) {
  if (error.code === 'INSUFFICIENT_QUANTITY') {
    setError('quantity', { message: error.message });
    return true;
  }
  const fields = (error.details ?? []).filter((d) => SERVER_FIELD[d.field]);
  fields.forEach((d) => setError(SERVER_FIELD[d.field], { message: d.message }));
  return fields.length > 0;
}
