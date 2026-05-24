import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <p className="eyebrow">Dashboard {user.role || 'Siswa'}</p>
          <h1>Halo, {user.name}</h1>
          <p className="muted">{user.email}{user.isDemo ? ' | Akun demo' : ''}</p>
        </div>
      </div>
      <div className="dashboard-grid">
        <DashboardCard title="Materi Pembelajaran" text="Lanjutkan modul dasar dan materi pendamping." to="/materi-pembelajaran" />
        <DashboardCard title="Progres Belajar" text="Pantau penyelesaian jalur belajar Anda." to="/progres-pembelajaran" />
        <DashboardCard title="Video Pembelajaran" text="Pelajari topik melalui video pilihan." to="/video-pembelajaran" />
        <DashboardCard title="Tambah Materi" text="Tambahkan konten pembelajaran baru." to="/tambah-materi" />
      </div>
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
