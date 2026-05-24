import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  return (
    <section className="home">
      <div className="hero">
        <p className="eyebrow">Learning Support Platform + GitHub</p>
        <h1>Belajar coding dari materi dan proyek nyata.</h1>
        <p className="lead">
          Bangun jalur belajar, temukan repository open source, lalu gunakan GitHub Issues
          sebagai tugas praktik yang terukur.
        </p>
        <div className="actions">
          <Link className="primary-link" to="/github/explore">Jelajah proyek GitHub</Link>
          <Link className="secondary-link" to={user ? '/profile' : '/register'}>
            {user ? 'Buka dashboard' : 'Mulai belajar'}
          </Link>
        </div>
      </div>
      <div className="feature-grid">
        <Feature title="Materi Terarah" text="Pelajari fondasi sebelum masuk ke proyek praktik." link="/materi-pembelajaran" />
        <Feature title="GitHub Discovery" text="Cari repository populer sesuai bahasa pilihan." link="/github/explore" />
        <Feature title="Learning Tasks" text="Buka issue aktif dari repository sebagai tantangan kontribusi." link="/github/explore" />
      </div>
    </section>
  );
}

function Feature({ title, text, link }) {
  return (
    <Link className="feature-card" to={link}>
      <h2>{title}</h2>
      <p>{text}</p>
      <span>Pelajari lebih lanjut -&gt;</span>
    </Link>
  );
}
