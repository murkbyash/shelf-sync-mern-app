const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: String, required: true },
  description: { type: String },
  cover: { type: String, default: 'https://placehold.co/180x290/EEE/333?text=No+Cover' },
  status: { 
    type: String, 
    enum: ['To Read', 'Reading', 'Finished'], 
    default: 'To Read' 
  },
  rating: { 
    type: Number, 
    min: 0, 
    max: 5, 
    default: 0 
  },
});

module.exports = mongoose.model('Book', bookSchema);