import { z } from 'zod';

// CoinGecko ids look like "bitcoin" or "usd-coin". Rejecting anything else at the edge means
// junk ids never reach CoinGecko (or the database) and cannot waste the API budget.
export const coinIdSchema = z.string().regex(/^[a-z0-9-]{1,100}$/, 'Invalid coin id');
