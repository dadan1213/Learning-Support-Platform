const mongoose = require('mongoose');

module.exports = mongoose.model('Material', new mongoose.Schema({
  legacyId: { type: Number, unique: true, sparse: true },
  judul: { type: String, required: true },
  kategori: String,
  level: String,
  pengajar: String,
  totalPelajaran: { type: Number, default: 0 },
  selesaiPelajaran: { type: Number, default: 0 },
  progress: { type: Number, default: 0 },
  warna: String,
  ringkasan: String,
  modules: [String],
  type: { type: String, enum: ['article', 'video'], default: 'article' },
  content: String,
  thumbnail: String
}, { timestamps: true }));
