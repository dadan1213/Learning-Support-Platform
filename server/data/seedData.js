const accounts = [
  { role: 'Admin', name: 'Admin LSP', email: 'admin@lsp.test', password: 'admin123' },
  { role: 'Murid', name: 'Dadan Hamdani', email: 'murid@lsp.test', password: 'murid123' }
];

const materials = [
  { legacyId: 1, judul: 'Matematika Dasar', kategori: 'Eksakta', level: 'SMP', pengajar: 'Ibu Rina', totalPelajaran: 15, selesaiPelajaran: 10, progress: 67, warna: '#2563eb', ringkasan: 'Aljabar, persamaan linear, dan geometri dasar.' },
  { legacyId: 2, judul: 'Bahasa Indonesia', kategori: 'Bahasa', level: 'SMP', pengajar: 'Pak Budi', totalPelajaran: 12, selesaiPelajaran: 5, progress: 42, warna: '#7c3aed', ringkasan: 'Teks eksposisi, ejaan, dan menulis efektif.' },
  { legacyId: 3, judul: 'Fisika', kategori: 'Eksakta', level: 'SMA', pengajar: 'Ibu Maya', totalPelajaran: 10, selesaiPelajaran: 3, progress: 30, warna: '#059669', ringkasan: 'Gerak, gaya, energi, dan penerapannya.' },
  { legacyId: 4, judul: 'Sejarah Indonesia', kategori: 'Sosial', level: 'SMP', pengajar: 'Pak Agus', totalPelajaran: 8, selesaiPelajaran: 4, progress: 50, warna: '#d97706', ringkasan: 'Pergerakan nasional hingga kemerdekaan.' },
  { legacyId: 5, judul: 'Biologi', kategori: 'Eksakta', level: 'SMA', pengajar: 'Ibu Dina', totalPelajaran: 11, selesaiPelajaran: 8, progress: 73, warna: '#dc2626', ringkasan: 'Sel, genetika, dan sistem tubuh manusia.' },
  { legacyId: 6, judul: 'Bahasa Inggris', kategori: 'Bahasa', level: 'SMP', pengajar: 'Ms. Sarah', totalPelajaran: 9, selesaiPelajaran: 7, progress: 78, warna: '#ea580c', ringkasan: 'Grammar dasar dan percakapan sehari-hari.' }
].map(material => ({
  ...material,
  modules: Array.from({ length: material.totalPelajaran }, (_, index) => `Modul ${index + 1}: ${material.judul}`)
}));

const lastAccess = ['Hari ini', 'Kemarin', '3 hari lalu', '5 hari lalu', '1 minggu lalu', 'Kemarin'];
const scores = [88, 82, 76, 90, 85, 92];
const progress = materials.map((material, index) => ({
  userEmail: 'murid@lsp.test',
  materialId: material.legacyId,
  mataPelajaran: material.judul,
  kategori: material.kategori,
  totalMateri: material.totalPelajaran,
  materiSelesai: material.selesaiPelajaran,
  progress: material.progress,
  warna: material.warna,
  nilaiTerakhir: scores[index],
  terakhirDiakses: lastAccess[index]
}));

const videos = [
  { legacyId: 1, judul: 'Persamaan Linear Satu Variabel', kategori: 'Matematika', level: 'SMP', durasi: '15:30', views: '1.2K', warna: '#2563eb' },
  { legacyId: 2, judul: 'Menulis Teks Eksposisi', kategori: 'Bahasa Indonesia', level: 'SMP', durasi: '12:45', views: '856', warna: '#7c3aed' },
  { legacyId: 3, judul: 'Hukum Newton dalam Kehidupan', kategori: 'Fisika', level: 'SMA', durasi: '18:20', views: '2.1K', warna: '#059669' },
  { legacyId: 4, judul: 'Proklamasi Kemerdekaan', kategori: 'Sejarah', level: 'SMP', durasi: '20:15', views: '1.5K', warna: '#d97706' },
  { legacyId: 5, judul: 'Sistem Pencernaan Manusia', kategori: 'Biologi', level: 'SMA', durasi: '16:40', views: '980', warna: '#dc2626' },
  { legacyId: 6, judul: 'Simple Present Tense', kategori: 'Bahasa Inggris', level: 'SMP', durasi: '14:25', views: '1.8K', warna: '#ea580c' }
];

module.exports = { accounts, materials, progress, videos };
