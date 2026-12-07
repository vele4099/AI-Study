import express from 'express';
import Flashcard from '../models/Flashcard.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth);

router.get('/', async (req, res) => {
  const cards = await Flashcard.find({ owner: req.user._id }).sort({ createdAt: 1 }).select('word definition');
  res.json(cards);
});

router.post('/', async (req, res) => {
  const word = typeof req.body?.word === 'string' ? req.body.word.trim() : '';
  const definition = typeof req.body?.definition === 'string' ? req.body.definition.trim() : '';
  if (!word || word.length > 150 || !definition || definition.length > 2000) {
    return res.status(400).json({ message: 'Enter a term (up to 150 characters) and a definition (up to 2,000 characters).' });
  }
  const card = await Flashcard.create({ owner: req.user._id, word, definition });
  res.status(201).json({ _id: card.id, word: card.word, definition: card.definition });
});
export default router;
