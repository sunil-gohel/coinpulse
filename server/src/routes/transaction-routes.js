import { Router } from 'express';
import { z } from 'zod';
import {
  createTransaction,
  deleteTransaction,
  listTransactions,
  updateTransaction,
} from '../controllers/transaction-controller.js';
import { requireAuth } from '../middleware/require-auth.js';
import { validate } from '../middleware/validate.js';
import { coinIdSchema } from '../utils/coin-id.js';

// A date typed as "today" by someone in UTC+14 is already "tomorrow" in UTC; allow that much.
const MAX_TIMEZONE_AHEAD_MS = 14 * 60 * 60 * 1000;
const EARLIEST_DATE = new Date('2009-01-03'); // Bitcoin's first block: anything older is a typo

const amount = (label, max) => z.number(`${label} must be a number`).finite().max(max, `${label} is too large`);

const fields = {
  coinId: coinIdSchema,
  symbol: z.string().trim().min(1).max(20).toUpperCase(),
  coinName: z.string().trim().min(1).max(100),
  // Rendered as <img src>, so only https URLs (never javascript: or data:).
  image: z
    .url({ protocol: /^https$/ })
    .max(500)
    .or(z.literal('')),
  type: z.enum(['buy', 'sell'], 'type must be buy or sell'),
  quantity: amount('Quantity', 1e15).positive('Quantity must be greater than 0'),
  pricePerCoin: amount('Price', 1e12).nonnegative('Price cannot be negative'),
  fee: amount('Fee', 1e12).nonnegative('Fee cannot be negative'),
  date: z.coerce
    .date('Enter a valid date')
    .min(EARLIEST_DATE, 'Date is too far in the past')
    .refine((date) => date.getTime() <= Date.now() + MAX_TIMEZONE_AHEAD_MS, 'Date cannot be in the future'),
  note: z.string().trim().max(200, 'Note must be at most 200 characters'),
};

const createBody = z.object({
  ...fields,
  image: fields.image.default(''),
  fee: fields.fee.default(0),
  note: fields.note.default(''),
});
const updateBody = z
  .object(fields)
  .partial()
  .refine((body) => Object.keys(body).length > 0, 'Send at least one field to change');

const idParams = z.object({ id: z.string().regex(/^[a-f0-9]{24}$/, 'Invalid transaction id') });
const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  coinId: coinIdSchema.optional(),
});

const router = Router();

// Every handler scopes its query to req.user, so nobody can read or change another user's data.
router.use(requireAuth);
router.get('/', validate({ query: listQuery }), listTransactions);
router.post('/', validate({ body: createBody }), createTransaction);
router.patch('/:id', validate({ params: idParams, body: updateBody }), updateTransaction);
router.delete('/:id', validate({ params: idParams }), deleteTransaction);

export default router;
