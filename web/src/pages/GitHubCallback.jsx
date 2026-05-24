import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function GitHubCallback() {
  const { completeGitHubLogin } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [error, setError] = useState('');
  const exchangeStarted = useRef(false);
  const code = params.get('code');
  const state = params.get('state');
  const expectedState = localStorage.getItem('github_oauth_state');
  const invalidResponse = !code || !state || state !== expectedState;

  useEffect(() => {
    if (invalidResponse || exchangeStarted.current) return;
    exchangeStarted.current = true;
    localStorage.removeItem('github_oauth_state');
    completeGitHubLogin(code)
      .then(() => navigate('/github/profile', { replace: true }))
      .catch(requestError => setError(requestError.response?.data?.msg || 'Login GitHub gagal.'));
  }, [code, completeGitHubLogin, invalidResponse, navigate]);

  return (
    <section className="status-panel">
      {error || invalidResponse
        ? <><h1>Login gagal</h1><p className="alert">{error || 'Respons OAuth GitHub tidak valid. Mulai login kembali.'}</p></>
        : <h1>Menghubungkan akun GitHub...</h1>}
    </section>
  );
}
