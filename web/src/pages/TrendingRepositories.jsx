import { useEffect, useState } from 'react';
import api from '../services/api';

export default function TrendingRepositories() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('javascript');
  const [error, setError] = useState('');

  const languages = ['javascript', 'python', 'java', 'go', 'rust', 'typescript'];

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/auth/github/trending/${language}`);
        setRepos(response.data);
        setError('');
      } catch (err) {
        setError('Gagal load trending repositories');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, [language]);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1>🚀 Trending Repositories</h1>
      
      {/* Language Filter */}
      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '20px',
        flexWrap: 'wrap'
      }}>
        {languages.map(lang => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            style={{
              padding: '8px 16px',
              backgroundColor: language === lang ? '#0366d6' : '#e1e4e8',
              color: language === lang ? 'white' : '#24292e',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: language === lang ? 'bold' : 'normal',
              transition: 'all 0.2s'
            }}
          >
            {lang.charAt(0).toUpperCase() + lang.slice(1)}
          </button>
        ))}
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Repositories Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {loading ? (
          <p>Loading...</p>
        ) : repos.length > 0 ? (
          repos.map((repo, idx) => (
            <div
              key={idx}
              style={{
                padding: '20px',
                border: '1px solid #e1e4e8',
                borderRadius: '8px',
                backgroundColor: '#fff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 3px 12px rgba(0,0,0,0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '10px'
              }}>
                <div>
                  <h3 style={{
                    margin: '0 0 5px 0',
                    color: '#0366d6',
                    fontSize: '16px'
                  }}>
                    {repo.name}
                  </h3>
                  <p style={{
                    margin: '0',
                    fontSize: '12px',
                    color: '#586069'
                  }}>
                    by {repo.owner}
                  </p>
                </div>
                <div style={{
                  backgroundColor: '#f1f8ff',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#0366d6',
                  fontWeight: 'bold'
                }}>
                  ⭐ {repo.stars}
                </div>
              </div>

              {/* Description */}
              <p style={{
                margin: '10px 0',
                fontSize: '14px',
                color: '#586069',
                lineHeight: '1.4',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}>
                {repo.description}
              </p>

              {/* Language & Topics */}
              <div style={{ marginTop: '12px' }}>
                {repo.language && (
                  <span style={{
                    display: 'inline-block',
                    backgroundColor: '#f1f8ff',
                    color: '#0366d6',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    marginRight: '8px'
                  }}>
                    {repo.language}
                  </span>
                )}
                {repo.topics.slice(0, 2).map(topic => (
                  <span key={topic} style={{
                    display: 'inline-block',
                    backgroundColor: '#f6f8fa',
                    color: '#24292e',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '11px',
                    marginRight: '5px',
                    marginBottom: '5px'
                  }}>
                    {topic}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <button
                style={{
                  width: '100%',
                  marginTop: '15px',
                  padding: '8px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#218838'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#28a745'}
                onClick={() => window.open(repo.url, '_blank')}
              >
                View on GitHub →
              </button>
            </div>
          ))
        ) : (
          <p>No repositories found</p>
        )}
      </div>

      {/* Use Case Section */}
      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: '#f6f8fa',
        borderRadius: '8px',
        borderLeft: '4px solid #0366d6'
      }}>
        <h3>💡 Bagaimana Menggunakan?</h3>
        <ul style={{ color: '#586069', lineHeight: '1.8' }}>
          <li>Gunakan trending repositories sebagai <strong>learning material</strong></li>
          <li>Fork repository menarik untuk <strong>project-based learning</strong></li>
          <li>Study code quality dan architecture dari <strong>production-ready projects</strong></li>
          <li>Contribute ke open source untuk <strong>gain real-world experience</strong></li>
          <li>Buat fork di akun Anda dan track progress di learning platform</li>
        </ul>
      </div>
    </div>
  );
}
