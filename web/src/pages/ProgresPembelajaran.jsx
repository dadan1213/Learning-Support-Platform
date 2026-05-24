import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ProgresPembelajaran() {
  const [progressData, setProgressData] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/learning/progress')
      .then(response => setProgressData(response.data))
      .catch(() => setError('Gagal memuat progres dari server MongoDB.'));
  }, []);

  const selesai = progressData.reduce((total, item) => total + item.materiSelesai, 0);
  const totalMateri = progressData.reduce((total, item) => total + item.totalMateri, 0);
  const rataRata = progressData.length
    ? Math.round(progressData.reduce((total, item) => total + item.progress, 0) / progressData.length)
    : 0;

  return (
    <section className="catalog-page">
      <header className="catalog-header">
        <p className="eyebrow">Data Demo Siswa</p>
        <h1>Progres Pembelajaran</h1>
        <p className="muted">Ringkasan progres milik siswa contoh: Dadan Hamdani, kelas IX-A.</p>
      </header>
      {error && <div className="alert">{error}</div>}
      <div className="summary-grid">
        <Summary title="Rata-rata progres" value={`${rataRata}%`} color="#4f46e5" />
        <Summary title="Modul selesai" value={`${selesai}/${totalMateri}`} color="#059669" />
        <Summary title="Pelajaran aktif" value={progressData.length} color="#d97706" />
      </div>
      <div className="progress-list">
        {progressData.map(item => (
          <article className="progress-card" key={item.id}>
            <div className="card-top">
              <div>
                <span className="badge" style={{ color: item.warna, backgroundColor: `${item.warna}12` }}>{item.kategori}</span>
                <h2>{item.mataPelajaran}</h2>
              </div>
              <strong className="score">Nilai {item.nilaiTerakhir}</strong>
            </div>
            <div className="progress-caption">
              <span>{item.materiSelesai}/{item.totalMateri} modul | Terakhir: {item.terakhirDiakses}</span>
              <strong>{item.progress}%</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: `${item.progress}%`, backgroundColor: item.warna }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Summary({ title, value, color }) {
  return (
    <article className="summary-card">
      <p>{title}</p>
      <strong style={{ color }}>{value}</strong>
    </article>
  );
}
