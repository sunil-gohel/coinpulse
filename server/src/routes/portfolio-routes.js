import { Router } from 'express';
import { holdings, summary } from '../controllers/portfolio-controller.js';
import { requireAuth } from '../middleware/require-auth.js';

const router = Router();

router.use(requireAuth);
router.get('/summary', summary);
router.get('/holdings', holdings);

export default router;
