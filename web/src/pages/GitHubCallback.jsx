import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';

export default function GitHubCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const code = searchParams.get('code');
        const state = searchParams.get('state');

        if (!code) {
          setError('Tidak ada authorization code');
          setLoading(false);
          return;
        }

        // Kirim code ke backend
        const response = await api.post('/auth/github/callback', { code });
        const { token, name } = response.data;

        // Simpan token dan user info
        localStorage.setItem('token', token);
        localStorage.setItem('userName', name);
        localStorage.setItem('isLoggedIn', 'true');

        // Redirect ke home
        navigate('/');
      } catch (err) {
        setError(err.response?.data?.msg || 'Gagal login dengan GitHub');
      } finally {
        setLoading(false);
      }
    };

    handleCallback();
  }, [searchParams, navigate]);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      {loading && <p>Memproses login GitHub...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
