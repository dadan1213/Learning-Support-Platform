import { useEffect, useState } from 'react';
import api from '../services/api';
import { RepositoryGrid } from './GitHubProfile';

const languages = ['all', 'javascript', 'typescript', 'python', 'java', 'go', 'rust'];

export default function TrendingRepositories() {
  const [language, setLanguage] = useState('javascript');
  const [query, setQuery] = useState('');
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/auth/github/trending/${language}`)
      .then(response => {
        setRepositories(response.data);
        setError('');
      })
      .catch(requestError => setError(requestError.response?.data?.msg || 'Gagal mengambil repository.'))
      .finally(() => setLoading(false));
  }, [language]);

  const search = async event => {
    event.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const response = await api.get('/auth/github/search', { params: { q: query.trim() } });
      setRepositories(response.data);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.msg || 'Pencarian gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="github-page">
      <div className="explore-header">
        <p className="eyebrow">Project-based learning</p>
        <h1>Jelajah repository GitHub</h1>
        <p className="lead">Pilih proyek, baca kodenya, dan gunakan issue terbuka sebagai latihan kontribusi.</p>
        <form className="search-form" onSubmit={search}>
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Cari: react accessibility, node api..." />
          <button className="primary-link" type="submit">Cari</button>
        </form>
      </div>
      <div className="filters" aria-label="Bahasa pemrograman">
        {languages.map(item => (
          <button
            className={item === language ? 'filter active' : 'filter'}
            type="button"
            key={item}
            onClick={() => {
              if (item !== language) {
                setLoading(true);
                setLanguage(item);
              }
            }}
          >
            {item === 'all' ? 'Semua' : item}
          </button>
        ))}
      </div>
      {error && <p className="alert">{error}</p>}
      {loading ? <p className="muted">Mengambil repository dari GitHub...</p> : <RepositoryGrid repositories={repositories} />}
    </section>
  );
}
