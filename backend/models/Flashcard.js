import mongoose from 'mongoose';

const flashcardSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  word: { type: String, required: true, trim: true, maxlength: 150 },
  definition: { type: String, required: true, trim: true, maxlength: 2000 }
}, { timestamps: true });

export default mongoose.model('Flashcard', flashcardSchema);
