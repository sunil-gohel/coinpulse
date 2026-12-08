import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  // Not 5000: macOS AirPlay Receiver listens on that port.
  PORT: z.coerce.number().int().positive().default(5050),
  CLIENT_URL: z.url(),
  MONGODB_URI: z.string().startsWith('mongodb', 'must start with mongodb:// or mongodb+srv://'),
  JWT_SECRET: z.string().min(32, 'must be at least 32 characters'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  COINGECKO_API_KEY: z.string().min(1, 'is required'),
  COINGECKO_BASE_URL: z.url().default('https://api.coingecko.com/api/v3'),
  CACHE_TTL_MARKETS: z.coerce.number().int().positive().default(120),
  CACHE_TTL_COIN_DETAIL: z.coerce.number().int().positive().default(300),
});

const result = envSchema.safeParse(process.env);

// Fail fast at startup instead of crashing later on the first request that needs a missing value.
// Only variable names are printed, never their values, so secrets do not end up in logs.
if (!result.success) {
  console.error('Invalid environment variables (check server/.env):');
  for (const issue of result.error.issues) {
    console.error(`  - ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = Object.freeze(result.data);
