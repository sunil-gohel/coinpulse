import { Transaction } from '../models/transaction-model.js';
import { coinExists } from '../services/market-service.js';
import { assertHistoryValid } from '../services/portfolio-service.js';
import { AppError } from '../utils/app-error.js';
import { withUserLock } from '../utils/user-lock.js';

const notFound = () => new AppError(404, 'Transaction not found', 'NOT_FOUND');

async function assertCoinExists(coinId) {
  if (!(await coinExists(coinId))) throw new AppError(404, 'Coin not found', 'NOT_FOUND');
}

// Owner check in the query itself: someone else's id simply does not exist for this user (F5: 404).
async function findOwn(userId, id) {
  const transaction = await Transaction.findOne({ _id: id, userId });
  if (!transaction) throw notFound();
  return transaction;
}

export async function listTransactions(req, res) {
  const { page, limit, coinId } = req.validated.query;
  const filter = { userId: req.user._id, ...(coinId && { coinId }) };
  const [transactions, total] = await Promise.all([
    Transaction.find(filter)
      .sort({ date: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Transaction.countDocuments(filter),
  ]);
  res.json({ success: true, data: { transactions, page, limit, total } });
}

export async function createTransaction(req, res) {
  const userId = req.user._id;
  const input = { ...req.validated.body, userId };
  await assertCoinExists(input.coinId);

  const transaction = await withUserLock(userId, async () => {
    await assertHistoryValid(userId, [input.coinId], (history) => [...history, { ...input, createdAt: new Date() }], {
      isNewSell: input.type === 'sell',
    });
    return Transaction.create(input);
  });
  res.status(201).json({ success: true, data: transaction });
}

export async function updateTransaction(req, res) {
  const userId = req.user._id;
  const changes = req.validated.body;
  if (changes.coinId) await assertCoinExists(changes.coinId);

  const transaction = await withUserLock(userId, async () => {
    const existing = await findOwn(userId, req.validated.params.id);
    const updated = { ...existing.toObject(), ...changes };
    // Moving a transaction to another coin changes two histories, so both are checked.
    const coinIds = [...new Set([existing.coinId, updated.coinId])];
    await assertHistoryValid(userId, coinIds, (history) =>
      history.map((tx) => (tx._id.equals(existing._id) ? updated : tx)),
    );
    existing.set(changes);
    return existing.save();
  });
  res.json({ success: true, data: transaction });
}

export async function deleteTransaction(req, res) {
  const userId = req.user._id;
  await withUserLock(userId, async () => {
    const existing = await findOwn(userId, req.validated.params.id);
    await assertHistoryValid(userId, [existing.coinId], (history) =>
      history.filter((tx) => !tx._id.equals(existing._id)),
    );
    await existing.deleteOne();
  });
  res.json({ success: true, data: null });
}
