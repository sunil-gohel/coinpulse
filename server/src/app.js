import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { env } from './config/env.js';
import healthRoutes from './routes/health-routes.js';
import authRoutes from './routes/auth-routes.js';
import marketRoutes from './routes/market-routes.js';
import portfolioRoutes from './routes/portfolio-routes.js';
import transactionRoutes from './routes/transaction-routes.js';
import watchlistRoutes from './routes/watchlist-routes.js';
import { apiLimiter } from './middleware/rate-limit.js';
import { notFound } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';

const app = express();

// Render sits behind one proxy; without this every user shares the proxy's IP in the rate limiter.
// Only in production, because locally a client could fake X-Forwarded-For to dodge the limit.
if (env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.use(helmet());
// credentials: true lets the browser send the httpOnly auth cookie cross-origin in local dev.
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health stays above the limiter so uptime checks never use up the budget.
app.use('/api/health', healthRoutes);
app.use('/api', apiLimiter);
app.use('/api/auth', authRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/portfolio', portfolioRoutes);

// These two must stay last: notFound catches unmatched routes, errorHandler formats every error.
app.use(notFound);
app.use(errorHandler);

export default app;
