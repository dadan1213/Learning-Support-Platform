import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const learningProducts = [
  {
    title: 'Materi Pembelajaran',
    text: 'Pilih mata pelajaran dan lanjutkan modul belajar Anda.',
    link: '/materi-pembelajaran',
    label: 'Lihat materi'
  },
  {
    title: 'Progres Pembelajaran',
    text: 'Pantau penyelesaian latihan dan pencapaian belajar.',
    link: '/progres-pembelajaran',
    label: 'Lihat progres'
  },
  {
    title: 'Video Pembelajaran',
    text: 'Tonton konten digital pendamping untuk memahami topik.',
    link: '/video-pembelajaran',
    label: 'Lihat video'
  }
];

export default function Home() {
  const { user } = useAuth();

  return (
    <section className="home">
      <div className="hero learning-hero">
        <p className="eyebrow">Learning Support Platform</p>
        <h1>Belajar lebih mudah dengan materi pilihan.</h1>
        <p className="lead">
          Platform pendamping siswa untuk mengakses materi, video pembelajaran,
          dan memantau progres belajar secara terarah.
        </p>
        <div className="actions">
          <Link className="primary-link" to={user ? '/materi-pembelajaran' : '/register'}>
            {user ? 'Buka materi' : 'Mulai belajar'}
          </Link>
          {user && <Link className="secondary-link" to="/tambah-materi">Tambah materi</Link>}
        </div>
      </div>

      <div className="home-heading">
        <div>
          <p className="eyebrow">Katalog Pembelajaran</p>
          <h2>Produk belajar tersedia</h2>
        </div>
      </div>
      <div className="feature-grid">
        {learningProducts.map(product => (
          <Feature key={product.title} {...product} />
        ))}
      </div>
    </section>
  );
}

function Feature({ title, text, link, label }) {
  return (
    <Link className="feature-card" to={link}>
      <h2>{title}</h2>
      <p>{text}</p>
      <span>{label} -&gt;</span>
    </Link>
  );
}
