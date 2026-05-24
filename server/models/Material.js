const mongoose = require('mongoose');
module.exports = mongoose.model('Material', new mongoose.Schema({
  title: { type: String, required: true },
  subject: String,
  type: { type: String, enum: ['article', 'video'], default: 'article' },
  content: String,
  thumbnail: String
}, { timestamps: true }));