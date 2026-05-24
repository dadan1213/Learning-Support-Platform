import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import GitHubLoginButton from '../components/GitHubLoginButton';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async event => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate(location.state?.from?.pathname || '/profile', { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.msg || 'Gagal masuk. Periksa akun Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-card">
      <p className="eyebrow">Learning Support Platform</p>
      <h1>Masuk untuk belajar</h1>
      <p className="muted">Kelola materi dan belajar dari proyek open source GitHub.</p>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={event => setEmail(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={event => setPassword(event.target.value)} required />
        </div>
        <button className="btn-submit" type="submit" disabled={loading}>
          {loading ? 'Memproses...' : 'Masuk'}
        </button>
      </form>
      <div className="divider"><span>atau</span></div>
      <GitHubLoginButton />
      {!import.meta.env.VITE_GITHUB_CLIENT_ID && (
        <p className="hint">Isi `VITE_GITHUB_CLIENT_ID` untuk mengaktifkan login GitHub.</p>
      )}
      <p className="auth-footer">Belum memiliki akun? <Link to="/register">Daftar</Link></p>
    </section>
  );
}
