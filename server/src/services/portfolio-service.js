import { Transaction } from '../models/transaction-model.js';
import { AppError } from '../utils/app-error.js';
import { cached } from '../utils/cache.js';
import { getCoinChart, getMarketsByIds } from './market-service.js';
import { HISTORY_RANGES, buildTimeline, buildValueHistory, rangeStart } from './portfolio-history.js';
import { InsufficientQuantityError, buildHoldings, buildSummary, replayTransactions } from './portfolio-math.js';

const shortDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

/**
 * Throws 400 INSUFFICIENT_QUANTITY if the user's history for these coins, with the change
 * applied, would ever sell more than was held. `change(history)` returns the new history.
 * `isNewSell` gives the plain F5 message for a new sale; edits and deletes say which later sale breaks.
 */
export async function assertHistoryValid(userId, coinIds, change, { isNewSell = false } = {}) {
  const history = await Transaction.find({ userId, coinId: { $in: coinIds } }).lean();
  try {
    replayTransactions(change(history));
  } catch (error) {
    if (!(error instanceof InsufficientQuantityError)) throw error;
    const message = isNewSell
      ? error.message
      : `This change would make the sale on ${shortDate.format(new Date(error.date))} invalid: you would only hold ${error.held} ${error.symbol} then`;
    throw new AppError(400, message, 'INSUFFICIENT_QUANTITY', [{ coinId: error.coinId, held: error.held }]);
  }
}

async function loadPortfolio(userId) {
  const transactions = await Transaction.find({ userId }).lean();
  const positions = replayTransactions(transactions);
  const openIds = positions.filter((p) => p.quantity > 0).map((p) => p.coinId);
  const { coins, stale, updatedAt } = openIds.length
    ? await getMarketsByIds(openIds)
    : { coins: [], stale: false, updatedAt: new Date() };
  const holdings = buildHoldings(positions, new Map(coins.map((c) => [c.id, c])));
  return { positions, holdings, stale, updatedAt };
}

export async function getHoldings(userId) {
  const { holdings, stale, updatedAt } = await loadPortfolio(userId);
  return { holdings, stale, updatedAt };
}

export async function getSummary(userId) {
  const { positions, holdings, stale, updatedAt } = await loadPortfolio(userId);
  return { ...buildSummary(holdings, positions), stale, updatedAt };
}

const HISTORY_TTL = 120; // same as the markets cache, so the last point moves with the summary

// Price history per coin from the shared chart cache (1 h TTL, de-duplicated in flight), so many
// users and ranges reuse the same CoinGecko calls. One missing coin makes the result `partial`;
// if every coin fails, the upstream error is passed on.
async function loadPriceSeries(coinIds, chartDays) {
  const results = await Promise.allSettled(coinIds.map((id) => getCoinChart(id, chartDays)));
  if (results.every((r) => r.status === 'rejected')) throw results[0].reason;
  return new Map(results.flatMap((r, i) => (r.status === 'fulfilled' ? [[coinIds[i], r.value.prices]] : [])));
}

async function buildHistory(transactions, range) {
  const now = Date.now();
  const { chartDays, points } = HISTORY_RANGES[range];
  const openIds = replayTransactions(transactions)
    .filter((p) => p.quantity > 0)
    .map((p) => p.coinId);
  const [priceSeries, markets] = await Promise.all([
    loadPriceSeries([...new Set(transactions.map((tx) => tx.coinId))], chartDays),
    openIds.length ? getMarketsByIds(openIds) : { coins: [], stale: false, updatedAt: new Date() },
  ]);
  const latestPrices = new Map(markets.coins.map((c) => [c.id, c.currentPrice]));
  const timeline = buildTimeline(rangeStart(transactions, range, now), now, points);
  const history = buildValueHistory(transactions, priceSeries, timeline, latestPrices);
  return {
    range,
    points: history,
    partial: history.some((p) => p.partial),
    stale: markets.stale,
    updatedAt: markets.updatedAt,
  };
}

/** D2: portfolio value over time for the dashboard chart. `range` is 1w, 1m or all. */
export async function getHistory(userId, range) {
  const transactions = await Transaction.find({ userId }).lean();
  if (transactions.length === 0) {
    return { range, points: [], partial: false, stale: false, updatedAt: new Date() };
  }
  // Any create, edit or delete changes the count or the newest updatedAt, so the key changes too.
  const version = `${transactions.length}:${Math.max(...transactions.map((tx) => new Date(tx.updatedAt ?? 0).getTime()))}`;
  return cached(`history:${userId}:${range}:${version}`, HISTORY_TTL, () => buildHistory(transactions, range));
}
