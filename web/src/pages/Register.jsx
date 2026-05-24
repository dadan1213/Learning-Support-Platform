import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmation: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async event => {
    event.preventDefault();
    if (form.password !== form.confirmation) {
      setError('Konfirmasi password tidak sama.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await register(form.name, form.email, form.password);
      navigate('/login', { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.msg || 'Registrasi gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-card">
      <p className="eyebrow">Mulai belajar</p>
      <h1>Buat akun</h1>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="name">Nama lengkap</label>
          <input id="name" name="name" value={form.name} onChange={change} minLength="3" required />
        </div>
        <div className="form-group">
          <label htmlFor="register-email">Email</label>
          <input id="register-email" name="email" type="email" value={form.email} onChange={change} required />
        </div>
        <div className="form-group">
          <label htmlFor="register-password">Password</label>
          <input id="register-password" name="password" type="password" value={form.password} onChange={change} minLength="6" required />
        </div>
        <div className="form-group">
          <label htmlFor="confirmation">Konfirmasi password</label>
          <input id="confirmation" name="confirmation" type="password" value={form.confirmation} onChange={change} required />
        </div>
        <button className="btn-submit" type="submit" disabled={loading}>
          {loading ? 'Mendaftar...' : 'Daftar'}
        </button>
      </form>
      <p className="auth-footer">Sudah memiliki akun? <Link to="/login">Masuk</Link></p>
    </section>
  );
}
