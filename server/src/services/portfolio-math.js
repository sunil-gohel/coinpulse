// Pure portfolio math (ARCHITECTURE.md §7). No database or network, so it is easy to unit test.

// Floating-point sums like 0.1 + 0.2 - 0.3 leave tiny remainders; below this a quantity counts as zero.
const EPSILON = 1e-10;
const ALLOCATION_SLICES = 6; // ACCEPTANCE_CRITERIA F7: max 6 slices + "Others"
const DAY_MS = 24 * 60 * 60 * 1000;

const round = (value, digits) => Math.round(value * 10 ** digits) / 10 ** digits;
const money = (value) => round(value, 2);
const percentOf = (part, whole) => (whole > 0 ? round((part / whole) * 100, 2) : null);

/** Oldest first; same date → the one entered first (createdAt), so replays are deterministic. */
export function sortChronologically(transactions) {
  return [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date) || new Date(a.createdAt ?? 0) - new Date(b.createdAt ?? 0),
  );
}

export class InsufficientQuantityError extends Error {
  constructor({ coinId, symbol, held, date }) {
    super(`You only hold ${round(held, 8)} ${symbol}`);
    Object.assign(this, { coinId, symbol, held: round(held, 8), date });
  }
}

/**
 * Replays transactions with the average cost method and returns one position per coin:
 * `{ coinId, symbol, name, image, quantity, heldThrough24h, avgCost, costBasis, realisedPnL }`.
 * - Buy: cost includes the fee, so avgCost = (avgCost × qty + price × buyQty + fee) / (qty + buyQty).
 * - Sell: avgCost does not change; realisedPnL += (price − avgCost) × sellQty − fee.
 * - heldThrough24h: the quantity held for the whole last 24 h (the smallest holding since `now − 24 h`),
 *   so coins bought today don't get credited with a 24 h price move they never had.
 * Throws InsufficientQuantityError if any sell, at its date, is larger than the quantity held then.
 */
export function replayTransactions(transactions, now = new Date()) {
  const positions = new Map();
  const windowStart = now.getTime() - DAY_MS;

  for (const tx of sortChronologically(transactions)) {
    const p = positions.get(tx.coinId) ?? {
      coinId: tx.coinId,
      quantity: 0,
      heldThrough24h: 0,
      avgCost: 0,
      realisedPnL: 0,
    };
    // Newer transactions carry the freshest display details.
    Object.assign(p, { symbol: tx.symbol, name: tx.coinName, image: tx.image });
    const fee = tx.fee ?? 0;

    if (tx.type === 'buy') {
      const newQuantity = p.quantity + tx.quantity;
      p.avgCost = (p.avgCost * p.quantity + tx.pricePerCoin * tx.quantity + fee) / newQuantity;
      p.quantity = newQuantity;
    } else {
      if (tx.quantity > p.quantity + EPSILON) {
        throw new InsufficientQuantityError({ coinId: tx.coinId, symbol: tx.symbol, held: p.quantity, date: tx.date });
      }
      p.realisedPnL += (tx.pricePerCoin - p.avgCost) * tx.quantity - fee;
      p.quantity -= tx.quantity;
      if (p.quantity < EPSILON) p.quantity = 0;
    }
    const beforeWindow = new Date(tx.date).getTime() <= windowStart;
    p.heldThrough24h = beforeWindow ? p.quantity : Math.min(p.heldThrough24h, p.quantity);
    positions.set(tx.coinId, p);
  }

  return [...positions.values()].map((p) => ({ ...p, costBasis: p.quantity * p.avgCost }));
}

/**
 * Open positions priced with market data. `markets` is a Map of coinId → market coin.
 * A coin without a price (market data unavailable) keeps its cost but has null value and P/L.
 */
export function buildHoldings(positions, markets) {
  return positions
    .filter((p) => p.quantity > 0)
    .map((p) => {
      const market = markets.get(p.coinId);
      const currentPrice = market?.currentPrice ?? null;
      const currentValue = currentPrice === null ? null : p.quantity * currentPrice;
      const unrealisedPnL = currentValue === null ? null : currentValue - p.costBasis;
      return {
        coinId: p.coinId,
        symbol: p.symbol,
        name: p.name,
        image: market?.image ?? p.image,
        quantity: round(p.quantity, 10), // hides float noise like 0.09999999999999998
        avgBuyPrice: p.avgCost,
        currentPrice,
        costBasis: money(p.costBasis),
        currentValue: currentValue === null ? null : money(currentValue),
        unrealisedPnL: unrealisedPnL === null ? null : money(unrealisedPnL),
        pnlPercent: unrealisedPnL === null ? null : percentOf(unrealisedPnL, p.costBasis),
        change24h: market?.change24h ?? null,
      };
    })
    .sort((a, b) => (b.currentValue ?? -1) - (a.currentValue ?? -1));
}

// 24 h change counts only the quantity held for the whole 24 h: it is valued at today's and
// yesterday's price. Returns { now, before } so the percentage uses the same base.
function change24hValues(holding, heldThrough24h) {
  if (holding.currentPrice === null || typeof holding.change24h !== 'number') return { now: 0, before: 0 };
  const now = heldThrough24h * holding.currentPrice;
  return { now, before: now / (1 + holding.change24h / 100) };
}

// Rounds to 0.1% so the slices add up to exactly 100.0 (largest remainder method): plain rounding
// can give 99.9 or 100.1, which looks broken in a donut legend.
function percentsAddingTo100(values, total) {
  const tenths = values.map((value) => (value / total) * 1000);
  const floored = tenths.map(Math.floor);
  let left = 1000 - floored.reduce((sum, t) => sum + t, 0);
  const byRemainder = tenths.map((t, i) => [t - floored[i], i]).sort((a, b) => b[0] - a[0]);
  for (const [, i] of byRemainder) {
    if (left <= 0) break;
    floored[i] += 1;
    left -= 1;
  }
  return floored.map((t) => t / 10);
}

function allocation(priced, totalValue) {
  if (totalValue <= 0) return [];
  const slices = priced
    .slice(0, ALLOCATION_SLICES)
    .map((h) => ({ coinId: h.coinId, symbol: h.symbol, value: h.currentValue }));
  const othersValue = priced.slice(ALLOCATION_SLICES).reduce((sum, h) => sum + h.currentValue, 0);
  if (othersValue > 0) slices.push({ coinId: 'others', symbol: 'Others', value: othersValue });
  const percents = percentsAddingTo100(
    slices.map((s) => s.value),
    totalValue,
  );
  return slices.map((s, i) => ({ ...s, value: money(s.value), percent: percents[i] }));
}

/**
 * Totals for the dashboard. Only priced holdings count towards value and unrealised P/L, so a
 * missing price never shows up as a fake loss. Realised P/L includes closed positions.
 * topGainer / topLoser are null unless some holding is actually up / down.
 */
export function buildSummary(holdings, positions) {
  const priced = holdings.filter((h) => h.currentValue !== null);
  const totalValue = priced.reduce((sum, h) => sum + h.currentValue, 0);
  const totalCost = priced.reduce((sum, h) => sum + h.costBasis, 0);
  const unrealisedPnL = totalValue - totalCost;
  const heldThrough24h = new Map(positions.map((p) => [p.coinId, p.heldThrough24h]));
  const values24h = priced.map((h) => change24hValues(h, heldThrough24h.get(h.coinId) ?? 0));
  const valueNow = values24h.reduce((sum, v) => sum + v.now, 0);
  const valueBefore = values24h.reduce((sum, v) => sum + v.before, 0);
  const change = valueNow - valueBefore;
  const realisedPnL = positions.reduce((sum, p) => sum + p.realisedPnL, 0);

  const ranked = priced.filter((h) => h.pnlPercent !== null).sort((a, b) => b.pnlPercent - a.pnlPercent);
  const best = ranked[0];
  const worst = ranked.at(-1);

  return {
    totalValue: money(totalValue),
    totalCost: money(totalCost),
    unrealisedPnL: money(unrealisedPnL),
    unrealisedPnLPercent: percentOf(unrealisedPnL, totalCost),
    realisedPnL: money(realisedPnL),
    change24hValue: money(change),
    change24hPercent: percentOf(change, valueBefore),
    allocation: allocation(priced, totalValue),
    topGainer: best?.pnlPercent > 0 ? { coinId: best.coinId, symbol: best.symbol, pnlPercent: best.pnlPercent } : null,
    topLoser:
      worst?.pnlPercent < 0 ? { coinId: worst.coinId, symbol: worst.symbol, pnlPercent: worst.pnlPercent } : null,
  };
}
