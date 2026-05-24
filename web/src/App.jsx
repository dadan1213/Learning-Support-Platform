import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import MateriPembelajaran from './pages/MateriPembelajaran';
import TambahMateri from './pages/TambahMateri';
import DetailMateri from './pages/DetailMateri';
import VideoPembelajaran from './pages/VideoPembelajaran';
import ProgresPembelajaran from './pages/ProgresPembelajaran';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import './App.css';

function PrivatePage({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

export default function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const signOut = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <Link to="/" className="logo">LSP Student</Link>
        <div className="nav-links">
          <Link to="/">Beranda</Link>
          {user ? (
            <>
              <Link to="/profile">Dashboard</Link>
              <button className="nav-action" type="button" onClick={signOut}>Keluar</button>
            </>
          ) : (
            <>
              <Link to="/login">Masuk</Link>
              <Link to="/register" className="btn-register">Daftar</Link>
            </>
          )}
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<PrivatePage><Profile /></PrivatePage>} />
          <Route path="/materi-pembelajaran" element={<MateriPembelajaran />} />
          <Route path="/detail-materi/:id" element={<PrivatePage><DetailMateri /></PrivatePage>} />
          <Route path="/video-pembelajaran" element={<VideoPembelajaran />} />
          <Route path="/progres-pembelajaran" element={<ProgresPembelajaran />} />
          <Route path="/tambah-materi" element={<PrivatePage><TambahMateri /></PrivatePage>} />
        </Routes>
      </main>
    </div>
  );
}
