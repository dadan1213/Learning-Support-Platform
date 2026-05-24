const mongoose = require('mongoose');

module.exports = mongoose.model('Video', new mongoose.Schema({
  legacyId: { type: Number, required: true, unique: true },
  judul: { type: String, required: true },
  kategori: String,
  level: String,
  durasi: String,
  views: String,
  warna: String,
  url: String
}, { timestamps: true }));
