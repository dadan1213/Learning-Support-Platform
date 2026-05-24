const mongoose = require('mongoose');

module.exports = mongoose.model('Progress', new mongoose.Schema({
  userEmail: { type: String, required: true, lowercase: true },
  materialId: { type: Number, required: true },
  mataPelajaran: { type: String, required: true },
  kategori: String,
  totalMateri: Number,
  materiSelesai: Number,
  progress: Number,
  warna: String,
  nilaiTerakhir: Number,
  terakhirDiakses: String
}, { timestamps: true }));
