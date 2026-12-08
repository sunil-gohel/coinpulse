import { z } from 'zod';

// Same rules as the server (server/src/routes/auth-routes.js), so most mistakes are caught before a request.
const email = z.string().trim().min(1, 'Email is required').pipe(z.email('Enter a valid email address'));

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be at most 50 characters'),
  email,
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password must be at most 72 characters')
    .regex(/[A-Za-z]/, 'Password must contain a letter')
    .regex(/\d/, 'Password must contain a number'),
});

// Seeded by server/src/scripts/seed.js (DATABASE_SCHEMA.md). Public on purpose, so reviewers can try the app.
export const DEMO_CREDENTIALS = { email: 'demo@coinpulse.dev', password: 'Demo@1234' };
