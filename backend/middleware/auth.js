import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const cookieName = 'ai_study_session';
const issuer = 'ai-study';
const audience = 'ai-study-web';

export function cookieOptions() {
  return { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/' };
}

export function startSession(res, user) {
  const token = jwt.sign({}, process.env.JWT_SECRET, {
    algorithm: 'HS256', subject: user.id, issuer, audience, expiresIn: '2h'
  });
  res.cookie(cookieName, token, { ...cookieOptions(), maxAge: 2 * 60 * 60 * 1000 });
}

export async function requireAuth(req, res, next) {
  const token = req.cookies[cookieName];
  if (!token) return res.status(401).json({ message: 'Please sign in.' });
  let claims;
  try {
    claims = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'], issuer, audience });
  } catch {
    return res.status(401).json({ message: 'Session expired or invalid. Please sign in.' });
  }
  const user = await User.findById(claims.sub);
  if (!user) return res.status(401).json({ message: 'Account not found.' });
  req.user = user;
  next();
}
