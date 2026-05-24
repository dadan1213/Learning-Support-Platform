import { useEffect, useState } from 'react';
import api from '../services/api';

export default function VideoPembelajaran() {
  const [filter, setFilter] = useState('Semua');
  const [videoData, setVideoData] = useState([]);
  const [error, setError] = useState('');
  const filters = ['Semua', 'SMP', 'SMA'];
  const videos = filter === 'Semua' ? videoData : videoData.filter(video => video.level === filter);

  useEffect(() => {
    api.get('/learning/videos')
      .then(response => setVideoData(response.data))
      .catch(() => setError('Gagal memuat video dari server MongoDB.'));
  }, []);

  return (
    <section className="catalog-page">
      <header className="catalog-header">
        <p className="eyebrow">Data Demo</p>
        <h1>Video Pembelajaran</h1>
        <p className="muted">Konten video contoh yang dapat digunakan sebagai pendamping materi.</p>
      </header>
      {error && <div className="alert">{error}</div>}
      <div className="catalog-filters">
        {filters.map(item => (
          <button className={item === filter ? 'filter active' : 'filter'} type="button" key={item} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="video-grid">
        {videos.map(video => (
          <article className="video-card" key={video.id}>
            <div className="video-cover" style={{ backgroundColor: `${video.warna}16` }}>
              <span className="play-button">Play</span>
              <span className="duration">{video.durasi}</span>
            </div>
            <div className="video-content">
              <div className="card-top">
                <span className="badge" style={{ color: video.warna, backgroundColor: `${video.warna}12` }}>{video.kategori}</span>
                <span className="level">{video.level}</span>
              </div>
              <h2>{video.judul}</h2>
              <p className="muted">{video.views} tayangan</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
