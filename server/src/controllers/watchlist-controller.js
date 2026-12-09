import { WATCHLIST_MAX, Watchlist } from '../models/watchlist-model.js';
import { coinExists, getMarketsByIds } from '../services/market-service.js';
import { AppError } from '../utils/app-error.js';

const MONGO_DUPLICATE_KEY = 11000;

const byRank = (a, b) => (a.marketCapRank ?? Infinity) - (b.marketCapRank ?? Infinity);

async function findCoinIds(userId) {
  const watchlist = await Watchlist.findOne({ userId }).lean();
  return watchlist?.coinIds ?? [];
}

const sendIds = (res, status, coinIds) => res.status(status).json({ success: true, data: { coinIds } });

export async function getWatchlist(req, res) {
  const coinIds = await findCoinIds(req.user._id);
  const { coins, stale, updatedAt } = await getMarketsByIds(coinIds);
  // Sorted by market cap rank, so undoing a removal puts the coin back where it was.
  res.json({ success: true, data: { coinIds, coins: [...coins].sort(byRank), stale, updatedAt } });
}

// One atomic update: matches if the coin is already there (a no-op) or there is room for it.
// A full list matches nothing, so the upsert tries to insert a second document for this user
// and the unique index rejects it.
function addAtomically(userId, coinId) {
  return Watchlist.findOneAndUpdate(
    { userId, $or: [{ coinIds: coinId }, { [`coinIds.${WATCHLIST_MAX - 1}`]: { $exists: false } }] },
    { $addToSet: { coinIds: coinId } },
    { new: true, upsert: true, lean: true },
  );
}

export async function addToWatchlist(req, res) {
  const { coinId } = req.validated.body;
  if (!(await coinExists(coinId))) throw new AppError(404, 'Coin not found', 'NOT_FOUND');

  try {
    const watchlist = await addAtomically(req.user._id, coinId);
    return sendIds(res, 201, watchlist.coinIds);
  } catch (error) {
    if (error.code !== MONGO_DUPLICATE_KEY) throw error;
  }

  // A duplicate key means "full", or two first-ever adds raced to create the document.
  // The document exists now, so one retry tells the two apart.
  const coinIds = await findCoinIds(req.user._id);
  if (coinIds.length < WATCHLIST_MAX) {
    const watchlist = await addAtomically(req.user._id, coinId);
    return sendIds(res, 201, watchlist.coinIds);
  }
  throw new AppError(
    400,
    `Your watchlist is full (${WATCHLIST_MAX} coins). Remove a coin to add another.`,
    'WATCHLIST_FULL',
  );
}

export async function removeFromWatchlist(req, res) {
  const watchlist = await Watchlist.findOneAndUpdate(
    { userId: req.user._id },
    { $pull: { coinIds: req.validated.params.coinId } },
    { new: true, lean: true },
  );
  sendIds(res, 200, watchlist?.coinIds ?? []);
}
