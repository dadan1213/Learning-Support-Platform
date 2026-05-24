export const materiDummy = [
  {
    id: 1,
    judul: 'Matematika Dasar',
    kategori: 'Eksakta',
    level: 'SMP',
    pengajar: 'Ibu Rina',
    totalPelajaran: 15,
    selesaiPelajaran: 10,
    progress: 67,
    warna: '#2563eb',
    ringkasan: 'Aljabar, persamaan linear, dan geometri dasar.'
  },
  {
    id: 2,
    judul: 'Bahasa Indonesia',
    kategori: 'Bahasa',
    level: 'SMP',
    pengajar: 'Pak Budi',
    totalPelajaran: 12,
    selesaiPelajaran: 5,
    progress: 42,
    warna: '#7c3aed',
    ringkasan: 'Teks eksposisi, ejaan, dan menulis efektif.'
  },
  {
    id: 3,
    judul: 'Fisika',
    kategori: 'Eksakta',
    level: 'SMA',
    pengajar: 'Ibu Maya',
    totalPelajaran: 10,
    selesaiPelajaran: 3,
    progress: 30,
    warna: '#059669',
    ringkasan: 'Gerak, gaya, energi, dan penerapannya.'
  },
  {
    id: 4,
    judul: 'Sejarah Indonesia',
    kategori: 'Sosial',
    level: 'SMP',
    pengajar: 'Pak Agus',
    totalPelajaran: 8,
    selesaiPelajaran: 4,
    progress: 50,
    warna: '#d97706',
    ringkasan: 'Pergerakan nasional hingga kemerdekaan.'
  },
  {
    id: 5,
    judul: 'Biologi',
    kategori: 'Eksakta',
    level: 'SMA',
    pengajar: 'Ibu Dina',
    totalPelajaran: 11,
    selesaiPelajaran: 8,
    progress: 73,
    warna: '#dc2626',
    ringkasan: 'Sel, genetika, dan sistem tubuh manusia.'
  },
  {
    id: 6,
    judul: 'Bahasa Inggris',
    kategori: 'Bahasa',
    level: 'SMP',
    pengajar: 'Ms. Sarah',
    totalPelajaran: 9,
    selesaiPelajaran: 7,
    progress: 78,
    warna: '#ea580c',
    ringkasan: 'Grammar dasar dan percakapan sehari-hari.'
  }
];

export const progresDummy = materiDummy.map((materi, index) => ({
  id: materi.id,
  mataPelajaran: materi.judul,
  kategori: materi.kategori,
  totalMateri: materi.totalPelajaran,
  materiSelesai: materi.selesaiPelajaran,
  progress: materi.progress,
  warna: materi.warna,
  nilaiTerakhir: [88, 82, 76, 90, 85, 92][index],
  terakhirDiakses: ['Hari ini', 'Kemarin', '3 hari lalu', '5 hari lalu', '1 minggu lalu', 'Kemarin'][index]
}));

export const videoDummy = [
  { id: 1, judul: 'Persamaan Linear Satu Variabel', kategori: 'Matematika', level: 'SMP', durasi: '15:30', views: '1.2K', warna: '#2563eb' },
  { id: 2, judul: 'Menulis Teks Eksposisi', kategori: 'Bahasa Indonesia', level: 'SMP', durasi: '12:45', views: '856', warna: '#7c3aed' },
  { id: 3, judul: 'Hukum Newton dalam Kehidupan', kategori: 'Fisika', level: 'SMA', durasi: '18:20', views: '2.1K', warna: '#059669' },
  { id: 4, judul: 'Proklamasi Kemerdekaan', kategori: 'Sejarah', level: 'SMP', durasi: '20:15', views: '1.5K', warna: '#d97706' },
  { id: 5, judul: 'Sistem Pencernaan Manusia', kategori: 'Biologi', level: 'SMA', durasi: '16:40', views: '980', warna: '#dc2626' },
  { id: 6, judul: 'Simple Present Tense', kategori: 'Bahasa Inggris', level: 'SMP', durasi: '14:25', views: '1.8K', warna: '#ea580c' }
];
