import { Router } from 'express';
import { z } from 'zod';
import { login, logout, me, register } from '../controllers/auth-controller.js';
import { authLimiter } from '../middleware/rate-limit.js';
import { optionalAuth, requireAuth } from '../middleware/require-auth.js';
import { validate } from '../middleware/validate.js';

const email = z.string().trim().toLowerCase().pipe(z.email('Invalid email address'));

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(50, 'Name must be at most 50 characters'),
  email,
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    // bcrypt only uses the first 72 bytes, so longer passwords would be silently truncated.
    .max(72, 'Password must be at most 72 characters')
    .regex(/[A-Za-z]/, 'Password must contain a letter')
    .regex(/\d/, 'Password must contain a number'),
});

const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required').max(72),
});

const router = Router();

// Strict limit only where passwords are tried; /me runs on every page load and stays on the global limit.
router.post('/register', authLimiter, validate({ body: registerSchema }), register);
router.post('/login', authLimiter, validate({ body: loginSchema }), login);
router.post('/logout', requireAuth, logout);
router.get('/me', optionalAuth, me);

export default router;
