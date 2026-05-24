import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function MateriPembelajaran() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/materials')
      .then(response => setMaterials(response.data))
      .catch(() => setError('Gagal memuat materi dari server MongoDB.'));
  }, []);

  return (
    <section className="catalog-page">
      <header className="catalog-header">
        <p className="eyebrow">Data Demo</p>
        <h1>Materi Pembelajaran</h1>
        <p className="muted">Pilih materi dummy untuk melihat contoh jalur belajar siswa.</p>
      </header>
      {error && <div className="alert">{error}</div>}
      <div className="lesson-grid">
        {materials.map(materi => (
          <button className="lesson-card" type="button" key={materi.id} onClick={() => navigate(`/detail-materi/${materi.id}`)}>
            <div className="card-top">
              <span className="badge" style={{ color: materi.warna, backgroundColor: `${materi.warna}12` }}>{materi.kategori}</span>
              <span className="level">{materi.level}</span>
            </div>
            <h2>{materi.judul}</h2>
            <p>{materi.ringkasan}</p>
            <p className="teacher">Pengajar: {materi.pengajar}</p>
            <p className="module-count">{materi.totalPelajaran} modul pembelajaran</p>
          </button>
        ))}
      </div>
    </section>
  );
}
