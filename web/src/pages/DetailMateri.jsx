import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function DetailMateri() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [materi, setMateri] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/materials/${id}`)
      .then(response => setMateri(response.data))
      .catch(() => setError('Detail materi belum dapat dimuat dari server MongoDB.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="muted">Memuat materi dari server...</p>;

  if (!materi) {
    return (
      <section className="catalog-page">
        <h1>Materi tidak ditemukan</h1>
        <button className="btn-submit" type="button" onClick={() => navigate('/materi-pembelajaran')}>Kembali</button>
      </section>
    );
  }

  const modules = materi.modules?.length
    ? materi.modules
    : Array.from({ length: materi.totalPelajaran }, (_, index) => `Modul ${index + 1}: ${materi.judul}`);

  return (
    <section className="catalog-page" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <button className="filter" type="button" onClick={() => navigate('/materi-pembelajaran')}>&lt;- Kembali</button>
      {error && <div className="alert">{error}</div>}
      <header className="catalog-header" style={{ background: '#fff', padding: '2rem', borderRadius: '18px', marginTop: '1rem' }}>
        <span className="badge" style={{ color: materi.warna, backgroundColor: `${materi.warna}12` }}>{materi.kategori}</span>
        <h1>{materi.judul}</h1>
        <p className="muted">{materi.ringkasan}</p>
        <p className="teacher">Pengajar: {materi.pengajar} | {materi.level} | {materi.totalPelajaran} modul</p>
      </header>
      <article className="progress-card" style={{ marginTop: '1rem' }}>
        <h2>Daftar Modul</h2>
        {modules.map((module, index) => (
          <div key={module} style={{ display: 'flex', gap: '1rem', padding: '0.9rem 0', borderBottom: '1px solid #e2e8f0' }}>
            <strong style={{ color: materi.warna }}>{index + 1}</strong>
            <span>{module}</span>
          </div>
        ))}
      </article>
    </section>
  );
}
