import bcrypt from 'bcryptjs';
import { User } from '../models/user-model.js';
import { AppError } from '../utils/app-error.js';
import { clearAuthCookie, setAuthCookie, signToken } from '../utils/auth-token.js';

const BCRYPT_COST = 10;
const MONGO_DUPLICATE_KEY = 11000;

// Compared against when the email is unknown, so "wrong email" and "wrong password"
// take the same time and an attacker cannot tell which emails are registered.
const DUMMY_HASH = await bcrypt.hash('dummy-password-for-timing', BCRYPT_COST);

function sendUser(res, status, user) {
  res.status(status).json({ success: true, data: { user } });
}

export async function register(req, res) {
  const { name, email, password } = req.validated.body;
  const passwordHash = await bcrypt.hash(password, BCRYPT_COST);

  let user;
  try {
    user = await User.create({ name, email, passwordHash });
  } catch (error) {
    // Relying on the unique index (not a findOne check first) also covers two signups at the same moment.
    if (error.code === MONGO_DUPLICATE_KEY) {
      throw new AppError(409, 'Email already in use', 'EMAIL_TAKEN');
    }
    throw error;
  }

  setAuthCookie(res, signToken(user._id));
  sendUser(res, 201, user);
}

export async function login(req, res) {
  const { email, password } = req.validated.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  const passwordMatches = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

  if (!user || !passwordMatches) {
    throw new AppError(401, 'Email or password is incorrect', 'INVALID_CREDENTIALS');
  }

  setAuthCookie(res, signToken(user._id));
  sendUser(res, 200, user);
}

export function logout(req, res) {
  clearAuthCookie(res);
  res.json({ success: true, data: null });
}

// `req.user` is null when logged out (optionalAuth): 200 { user: null }, not 401.
export function me(req, res) {
  sendUser(res, 200, req.user);
}
