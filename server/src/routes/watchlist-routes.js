import { Router } from 'express';
import { z } from 'zod';
import { addToWatchlist, getWatchlist, removeFromWatchlist } from '../controllers/watchlist-controller.js';
import { requireAuth } from '../middleware/require-auth.js';
import { validate } from '../middleware/validate.js';
import { coinIdSchema } from '../utils/coin-id.js';

const router = Router();

// Every route reads or changes only req.user's own document, so no user can see another's list.
router.use(requireAuth);
router.get('/', getWatchlist);
router.post('/', validate({ body: z.object({ coinId: coinIdSchema }) }), addToWatchlist);
router.delete('/:coinId', validate({ params: z.object({ coinId: coinIdSchema }) }), removeFromWatchlist);

export default router;
