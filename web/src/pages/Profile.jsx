import { Link } from 'react-router-dom';
import GitHubLoginButton from '../components/GitHubLoginButton';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <p className="eyebrow">Dashboard siswa</p>
          <h1>Halo, {user.name}</h1>
          <p className="muted">{user.email}</p>
        </div>
      </div>
      <div className="dashboard-grid">
        <DashboardCard title="Materi Pembelajaran" text="Lanjutkan modul dasar dan video pendamping." to="/materi-pembelajaran" />
        <DashboardCard title="Progres Belajar" text="Pantau penyelesaian learning path Anda." to="/progres-pembelajaran" />
        <DashboardCard title="Project Discovery" text="Temukan proyek GitHub untuk praktik." to="/github/explore" />
        {user.githubConnected && (
          <DashboardCard title="Repositori Saya" text="Lihat repository GitHub yang baru diperbarui." to="/github/profile" />
        )}
      </div>
      {!user.githubConnected && (
        <div className="connect-card">
          <div>
            <h2>Hubungkan GitHub</h2>
            <p className="muted">Akses repository publik Anda dan jadikan issue sebagai latihan belajar.</p>
          </div>
          <GitHubLoginButton />
        </div>
      )}
    </section>
  );
}

function DashboardCard({ title, text, to }) {
  return (
    <Link className="dashboard-card" to={to}>
      <h2>{title}</h2>
      <p>{text}</p>
      <span>Buka -&gt;</span>
    </Link>
  );
}
