import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function GitHubProfile() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/auth/github/profile')
      .then(response => setData(response.data))
      .catch(requestError => setError(requestError.response?.data?.msg || 'Gagal mengambil profil GitHub.'));
  }, []);

  if (error) return <section className="status-panel"><h1>Repositori Saya</h1><p className="alert">{error}</p><Link to="/profile">Kembali ke dashboard</Link></section>;
  if (!data) return <section className="status-panel"><p>Memuat repository GitHub...</p></section>;

  const { profile, repositories } = data;
  return (
    <section className="github-page">
      <header className="github-profile">
        <img src={profile.avatar} alt="" />
        <div>
          <p className="eyebrow">GitHub terhubung</p>
          <h1>{profile.name || profile.login}</h1>
          <p className="muted">@{profile.login}{profile.bio ? ` - ${profile.bio}` : ''}</p>
          <div className="stats">
            <span><strong>{profile.public_repos}</strong> repositori</span>
            <span><strong>{profile.followers}</strong> followers</span>
            <span><strong>{profile.following}</strong> following</span>
          </div>
        </div>
      </header>
      <h2 className="section-title">Repository terbaru Anda</h2>
      <RepositoryGrid repositories={repositories} />
    </section>
  );
}

export function RepositoryGrid({ repositories }) {
  if (!repositories.length) return <p className="muted">Belum ada repository ditemukan.</p>;
  return (
    <div className="repo-grid">
      {repositories.map(repo => (
        <Link className="repo-card" key={`${repo.owner}/${repo.name}`} to={`/github/repo/${repo.owner}/${repo.name}`}>
          <p className="repo-owner">{repo.owner}</p>
          <h3>{repo.name}</h3>
          <p className="repo-description">{repo.description || 'Tanpa deskripsi.'}</p>
          <div className="repo-meta">
            <span>{repo.language || 'General'}</span>
            <span>Star {repo.stars}</span>
            <span>Fork {repo.forks}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
