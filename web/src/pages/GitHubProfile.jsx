import { useEffect, useState } from 'react';
import api from '../services/api';

export default function GitHubProfile() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const response = await api.get('/auth/github/profile');
        setProfile(response.data.profile);
        setRepos(response.data.repositories);
      } catch (err) {
        setError(err.response?.data?.msg || 'Gagal load GitHub profile');
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  if (loading) return <div>Loading GitHub profile...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!profile) return <div>No GitHub data available</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      {/* Profile Card */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        padding: '20px',
        backgroundColor: '#f6f8fa',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <img
          src={profile.avatar}
          alt={profile.name}
          style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            border: '3px solid #0366d6'
          }}
        />
        <div>
          <h2>{profile.name || profile.login}</h2>
          <p style={{ margin: '5px 0', color: '#586069' }}>{profile.bio}</p>
          <p style={{ margin: '5px 0', color: '#586069' }}>📍 {profile.location}</p>
          <div style={{ display: 'flex', gap: '30px', marginTop: '10px' }}>
            <span><strong>{profile.public_repos}</strong> Repositories</span>
            <span><strong>{profile.followers}</strong> Followers</span>
            <span><strong>{profile.following}</strong> Following</span>
          </div>
        </div>
      </div>

      {/* Repositories */}
      <h3>📚 Top Repositories</h3>
      <div style={{ display: 'grid', gap: '15px' }}>
        {repos.length > 0 ? (
          repos.map((repo, idx) => (
            <div
              key={idx}
              style={{
                padding: '15px',
                border: '1px solid #e1e4e8',
                borderRadius: '6px',
                backgroundColor: '#fff',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 15px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = '#0366d6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#e1e4e8';
              }}
              onClick={() => window.open(repo.url, '_blank')}
            >
              <h4 style={{ margin: '0 0 5px 0', color: '#0366d6' }}>
                {repo.name}
              </h4>
              <p style={{ margin: '5px 0', color: '#586069', fontSize: '14px' }}>
                {repo.description}
              </p>
              <div style={{
                display: 'flex',
                gap: '15px',
                marginTop: '10px',
                fontSize: '12px',
                color: '#586069'
              }}>
                <span>⭐ {repo.stars} stars</span>
                <span>🔗 <a href={repo.url} target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </a></span>
              </div>
            </div>
          ))
        ) : (
          <p>No repositories found</p>
        )}
      </div>
    </div>
  );
}
