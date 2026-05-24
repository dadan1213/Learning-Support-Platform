import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';

export default function RepositoryDetail() {
  const { owner, name } = useParams();
  const [repo, setRepo] = useState(null);
  const [issues, setIssues] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get(`/auth/github/repo/${owner}/${name}`),
      api.get(`/auth/github/repo/${owner}/${name}/issues`)
    ]).then(([repoResponse, issueResponse]) => {
      setRepo(repoResponse.data);
      setIssues(issueResponse.data);
    }).catch(requestError => setError(requestError.response?.data?.msg || 'Repository tidak dapat dimuat.'));
  }, [name, owner]);

  if (error) return <section className="status-panel"><p className="alert">{error}</p></section>;
  if (!repo) return <section className="status-panel"><p>Memuat detail repository...</p></section>;

  return (
    <section className="repo-detail">
      <Link className="back-link" to="/github/explore">&lt;- Kembali ke discovery</Link>
      <header>
        <p className="eyebrow">{repo.owner}</p>
        <h1>{repo.name}</h1>
        <p className="lead">{repo.description || 'Repository GitHub untuk eksplorasi belajar.'}</p>
        <div className="stats">
          <span><strong>{repo.stars}</strong> stars</span>
          <span><strong>{repo.forks}</strong> forks</span>
          <span><strong>{repo.openIssues}</strong> open issues</span>
          <span>{repo.language || 'General'}</span>
        </div>
        <a className="primary-link" href={repo.url} target="_blank" rel="noreferrer">Buka di GitHub</a>
      </header>
      <div className="task-panel">
        <h2>Learning tasks dari GitHub Issues</h2>
        <p className="muted">Mulai dari issue yang jelas: baca konteks, cari file terkait, lalu usulkan solusi.</p>
        {issues.length ? issues.map(issue => (
          <a className="issue" href={issue.url} target="_blank" rel="noreferrer" key={issue.id}>
            <div>
              <strong>#{issue.id} {issue.title}</strong>
              <p>{issue.labels.length ? issue.labels.join(' / ') : 'Belum diberi label'}</p>
            </div>
            <span>{issue.comments} komentar -&gt;</span>
          </a>
        )) : <p className="muted">Tidak ada issue terbuka untuk repository ini.</p>}
      </div>
    </section>
  );
}
