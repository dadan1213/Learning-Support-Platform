const mongoose = require('mongoose');
const Material = require('../models/Material');

function toClient(material) {
  return {
    id: material.legacyId || String(material._id),
    judul: material.judul,
    kategori: material.kategori,
    level: material.level,
    pengajar: material.pengajar,
    totalPelajaran: material.totalPelajaran,
    selesaiPelajaran: material.selesaiPelajaran,
    progress: material.progress,
    warna: material.warna,
    ringkasan: material.ringkasan,
    modules: material.modules,
    createdAt: material.createdAt
  };
}

exports.getAll = async (_, res) => {
  try {
    const data = await Material.find({ judul: { $exists: true } }).sort({ legacyId: 1, createdAt: -1 });
    return res.json(data.map(toClient));
  } catch (error) {
    return res.status(500).json({ msg: 'Gagal mengambil materi', detail: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const numericId = Number(req.params.id);
    const query = Number.isInteger(numericId)
      ? { legacyId: numericId }
      : mongoose.isValidObjectId(req.params.id) ? { _id: req.params.id } : null;
    if (!query) return res.status(404).json({ msg: 'Materi tidak ditemukan' });

    const material = await Material.findOne(query);
    if (!material) return res.status(404).json({ msg: 'Materi tidak ditemukan' });
    return res.json(toClient(material));
  } catch (error) {
    return res.status(500).json({ msg: 'Gagal mengambil detail materi', detail: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const judul = req.body.judul?.trim();
    if (!judul) return res.status(400).json({ msg: 'Judul materi wajib diisi' });

    const latest = await Material.findOne().sort({ legacyId: -1 });
    const material = await Material.create({
      legacyId: (latest?.legacyId || 0) + 1,
      judul,
      kategori: req.body.kategori || 'Umum',
      level: req.body.level || 'SMP',
      pengajar: req.body.pengajar || 'Admin LSP',
      totalPelajaran: Number(req.body.totalPelajaran) || 1,
      warna: req.body.warna || '#4f46e5',
      ringkasan: req.body.deskripsi || req.body.ringkasan || '',
      content: req.body.konten || ''
    });
    return res.status(201).json(toClient(material));
  } catch (error) {
    return res.status(500).json({ msg: 'Gagal menyimpan materi', detail: error.message });
  }
};
