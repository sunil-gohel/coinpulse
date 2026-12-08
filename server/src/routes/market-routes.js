import { Router } from 'express';
import { z } from 'zod';
import { getChart, getCoin, listCoins, search } from '../controllers/market-controller.js';
import { validate } from '../middleware/validate.js';

// CoinGecko ids look like "bitcoin" or "usd-coin". Rejecting anything else here means
// junk ids never reach CoinGecko and cannot waste the API budget.
const coinParams = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,100}$/, 'Invalid coin id'),
});

const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  perPage: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(50).optional(),
});

const chartQuery = z.object({
  days: z.enum(['1', '7', '30', '365'], 'days must be 1, 7, 30 or 365').default('7').transform(Number),
});

const searchQuery = z.object({
  q: z.string().trim().min(1, 'Search text is required').max(50),
});

const router = Router();

router.get('/coins', validate({ query: listQuery }), listCoins);
router.get('/coins/:id', validate({ params: coinParams }), getCoin);
router.get('/coins/:id/chart', validate({ params: coinParams, query: chartQuery }), getChart);
router.get('/search', validate({ query: searchQuery }), search);

export default router;
