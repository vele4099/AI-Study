import express from 'express';
import { rateLimit } from 'express-rate-limit';
import User from '../models/User.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { requireAuth, startSession, cookieName, cookieOptions } from '../middleware/auth.js';

const router = express.Router();
const attempts = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false, message: { message: 'Too many attempts. Try again later.' } });
const clean = value => typeof value === 'string' ? value.trim().toLowerCase() : '';
const publicUser = user => ({ id: user.id, username: user.username, email: user.email });
const validPassword = password => typeof password === 'string' && password.length >= 12 && password.length <= 128;
// Match the hashing cost even when an account does not exist.
const dummyHash = '0'.repeat(32) + ':' + '0'.repeat(128);

router.post('/register', attempts, async (req, res) => {
  const username = clean(req.body?.username);
  const email = clean(req.body?.email);
  const password = req.body?.password;
  if (!/^[a-z0-9_]{3,30}$/.test(username) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !validPassword(password)) {
    return res.status(400).json({ message: 'Use a 3–30 character username (letters, numbers, underscores), a valid email, and a 12–128 character password.' });
  }
  try {
    const user = await User.create({ username, email, passwordHash: await hashPassword(password) });
    startSession(res, user);
    res.status(201).json(publicUser(user));
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Username or email already in use.' });
    throw error;
  }
});

router.post('/login', attempts, async (req, res) => {
  const identifier = clean(req.body?.identifier);
  const password = req.body?.password;
  if (!identifier || identifier.length > 254 || !validPassword(password)) return res.status(401).json({ message: 'Incorrect username/email or password.' });
  const user = await User.findOne({ $or: [{ username: identifier }, { email: identifier }] }).select('+passwordHash');
  const matches = await verifyPassword(password, user ? user.passwordHash : dummyHash);
  if (!user || !matches) return res.status(401).json({ message: 'Incorrect username/email or password.' });
  startSession(res, user);
  res.json(publicUser(user));
});

router.get('/me', requireAuth, (req, res) => res.json(publicUser(req.user)));
router.post('/logout', (req, res) => {
  res.clearCookie(cookieName, cookieOptions());
  res.json({ message: 'Signed out.' });
});
export default router;
