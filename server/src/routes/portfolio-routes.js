import { Router } from 'express';
import { z } from 'zod';
import { history, holdings, summary } from '../controllers/portfolio-controller.js';
import { requireAuth } from '../middleware/require-auth.js';
import { validate } from '../middleware/validate.js';

const historyQuery = z.object({
  range: z.enum(['1w', '1m', 'all'], 'range must be 1w, 1m or all').default('1m'),
});

const router = Router();

router.use(requireAuth);
router.get('/summary', summary);
router.get('/holdings', holdings);
router.get('/history', validate({ query: historyQuery }), history);

export default router;
