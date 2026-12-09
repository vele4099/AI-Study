import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.js';
import flashcardRoutes from './routes/flashcards.js';
import User from './models/User.js';
import Flashcard from './models/Flashcard.js';

dotenv.config();

const app = express();
const isDev = process.env.NODE_ENV === 'development';
const allowedOrigins = new Set([
  'http://localhost:5173',
  process.env.FRONTEND_URL,
].filter(Boolean));

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.has(origin)) return true;
  if (isDev && /^https:\/\/[a-z0-9-]+-5173\.app\.github\.dev$/.test(origin)) return true;
  return false;
}

app.use(cors({
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) return callback(null, true);
    callback(new Error('Origin not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json({ limit: '32kb' }));
app.use(cookieParser());

app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && !isAllowedOrigin(req.get('Origin'))) {
    return res.status(403).json({ message: 'Request origin not allowed.' });
  }
  next();
});

app.get('/api/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.status(isConnected ? 200 : 503).json({
    status: isConnected ? 'online' : 'database unavailable',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/flashcards', flashcardRoutes);

app.use((err, req, res, next) => {
  if (err.status === 400 || err.status === 413) {
    return res.status(err.status).json({ message: 'Invalid request body.' });
  }
  console.error('Request failed:', err.name);
  res.status(500).json({ message: 'Server error. Please try again.' });
});

async function start() {
  if (!process.env.DB_URI || !process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET) < 32) {
    throw new Error('Set DB_URI and a strong JWT_SECRET (at least 32 bytes) in backend/.env.');
  }
  await mongoose.connect(process.env.DB_URI);
  await Promise.all([User.init(), Flashcard.init()]);
  const port = Number(process.env.PORT || 5001);
  app.listen(port, '0.0.0.0', () => console.log(`Backend running on port ${port}`));
}

start().catch(error => {
  console.error('Startup failed:', error.message);
  process.exit(1);
});
