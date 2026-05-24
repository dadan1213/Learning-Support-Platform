import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

function Detail() {
  const { id } = useParams(); // Ambil ID dari URL
  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMaterial = async () => {
      try {
        const response = await api.get(`/materials/${id}`);
        setMaterial(response.data);
        setLoading(false);
      } catch {
        setError('Gagal memuat detail materi');
        setLoading(false);
      }
    };

    fetchMaterial();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!material) return <p>Materi tidak ditemukan</p>;

  return (
    <div>
      <h2>{material.title}</h2>
      <p>{material.description}</p>

      {/* Render berdasarkan tipe */}
      {material.type === 'video' ? (
        <div>
          <h3>Video:</h3>
          <iframe
            width="100%"
            height="400"
            src={material.url}
            title={material.title}
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <div>
          <h3>Link:</h3>
          <a href={material.url} target="_blank" rel="noopener noreferrer">
            Buka Materi
          </a>
        </div>
      )}

      {/* Tampilkan konten jika ada */}
      {material.content && (
        <div>
          <h3>Konten:</h3>
          <p>{material.content}</p>
        </div>
      )}
    </div>
  );
}

export default Detail;