import { User } from '../models/user-model.js';
import { AppError } from '../utils/app-error.js';
import { AUTH_COOKIE, verifyToken } from '../utils/auth-token.js';

const unauthorized = (message) => new AppError(401, message, 'UNAUTHORIZED');

export async function requireAuth(req, res, next) {
  const token = req.cookies?.[AUTH_COOKIE];
  if (!token) throw unauthorized('Please log in to continue');

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw unauthorized('Session expired or invalid, please log in again');
  }

  // Load from the DB so a deleted account cannot keep using an old token.
  const user = await User.findById(payload.sub);
  if (!user) throw unauthorized('Session expired or invalid, please log in again');

  req.user = user;
  next();
}
