import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dummyAccounts } from '../data/dummyAccounts';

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
      <p className="muted">Kelola materi dan pantau progres pembelajaran Anda.</p>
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
      <div className="demo-login">
        <p className="demo-title">Akun Demo</p>
        {dummyAccounts.map(account => (
          <button
            className="demo-account"
            type="button"
            key={account.email}
            onClick={() => {
              setEmail(account.email);
              setPassword(account.password);
              setError('');
            }}
          >
            <span>
              <strong>{account.role}</strong>
              <small>{account.email}</small>
            </span>
            <code>{account.password}</code>
          </button>
        ))}
        <p className="demo-hint">Klik akun untuk mengisi form, lalu tekan Masuk.</p>
      </div>
      <p className="auth-footer">Belum memiliki akun? <Link to="/register">Daftar</Link></p>
    </section>
  );
}
