const Progress = require('../models/Progress');
const Video = require('../models/Video');

exports.getProgress = async (req, res) => {
  try {
    const email = req.user?.email || 'murid@lsp.test';
    const data = await Progress.find({ userEmail: email }).sort({ materialId: 1 });
    return res.json(data.map(item => ({
      id: item.materialId,
      mataPelajaran: item.mataPelajaran,
      kategori: item.kategori,
      totalMateri: item.totalMateri,
      materiSelesai: item.materiSelesai,
      selesai: item.materiSelesai,
      progress: item.progress,
      warna: item.warna,
      nilaiTerakhir: item.nilaiTerakhir,
      nilai: item.nilaiTerakhir,
      terakhirDiakses: item.terakhirDiakses
    })));
  } catch (error) {
    return res.status(500).json({ msg: 'Gagal mengambil progres', detail: error.message });
  }
};

exports.getVideos = async (_, res) => {
  try {
    const data = await Video.find().sort({ legacyId: 1 });
    return res.json(data.map(video => ({
      id: video.legacyId,
      judul: video.judul,
      kategori: video.kategori,
      level: video.level,
      durasi: video.durasi,
      views: video.views,
      warna: video.warna,
      url: video.url
    })));
  } catch (error) {
    return res.status(500).json({ msg: 'Gagal mengambil video', detail: error.message });
  }
};
