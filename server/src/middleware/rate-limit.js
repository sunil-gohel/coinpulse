import { rateLimit } from 'express-rate-limit';
import { AppError } from '../utils/app-error.js';

const FIFTEEN_MINUTES = 15 * 60 * 1000;

const createLimiter = (limit) =>
  rateLimit({
    windowMs: FIFTEEN_MINUTES,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    // Pass to our errorHandler so 429s use the same JSON shape as every other error.
    handler: (req, res, next) => {
      next(new AppError(429, 'Too many requests, please try again later', 'RATE_LIMITED'));
    },
  });

// Strict limit on login/register to slow down password guessing.
export const authLimiter = createLimiter(20);
export const apiLimiter = createLimiter(300);
