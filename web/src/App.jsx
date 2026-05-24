// ✅ HAPUS BrowserRouter dari import
import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import MateriPembelajaran from './pages/MateriPembelajaran';
import TambahMateri from './pages/TambahMateri';
import DetailMateri from './pages/DetailMateri';
import VideoPembelajaran from './pages/VideoPembelajaran';
import ProgresPembelajaran from './pages/ProgresPembelajaran';
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function App() {
  return (
    // ❌ JANGAN PAKAI <Router> di sini!
    <div className="app-container">
      <nav className="navbar">
        <div className="logo">LSP Student</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="btn-register">
            Register
          </Link>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          {/* === PUBLIC ROUTES (Tidak perlu login) === */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* === PROTECTED ROUTES (Wajib login) === */}
          
          {/* Profile */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          
          {/* Materi Pembelajaran */}
          <Route 
            path="/materi-pembelajaran" 
            element={
              <ProtectedRoute>
                <MateriPembelajaran />
              </ProtectedRoute>
            } 
          />
          
          {/* Detail Materi (✅ Ini yang Anda minta) */}
          <Route 
            path="/detail-materi/:id" 
            element={
              <ProtectedRoute>
                <DetailMateri />
              </ProtectedRoute>
            } 
          />
          
          {/* Video Pembelajaran */}
          <Route 
            path="/video-pembelajaran" 
            element={
              <ProtectedRoute>
                <VideoPembelajaran />
              </ProtectedRoute>
            } 
          />
          
          {/* Detail Video */}
          <Route 
            path="/video/:id" 
            element={
              <ProtectedRoute>
                <DetailMateri />
              </ProtectedRoute>
            } 
          />
          
          {/* Progres Pembelajaran */}
          <Route 
            path="/progres-pembelajaran" 
            element={
              <ProtectedRoute>
                <ProgresPembelajaran />
              </ProtectedRoute>
            } 
          />
          
          {/* Detail Progres */}
          <Route 
            path="/progres/:id" 
            element={
              <ProtectedRoute>
                <DetailMateri />
              </ProtectedRoute>
            } 
          />

          {/* Tambah Materi (Opsional: bisa diproteksi atau tidak) */}
          <Route path="/tambah-materi" element={<TambahMateri />} />
          
        </Routes>
      </main>
    </div>
  );
}

export default App;