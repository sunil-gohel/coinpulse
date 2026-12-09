import { Transaction } from '../models/transaction-model.js';
import { AppError } from '../utils/app-error.js';
import { getMarketsByIds } from './market-service.js';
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
