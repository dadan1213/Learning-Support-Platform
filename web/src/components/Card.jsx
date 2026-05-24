import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  
  return (
    <div className="home-container" style={{ textAlign: "center", width: "100%" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem", fontWeight: 800 }}>
        Selamat Datang di <span style={{ color: "var(--primary-color)" }}>LSP Student</span>
      </h1>
      
      <p style={{ color: "var(--text-gray)", fontSize: "1.2rem", marginBottom: "3rem", maxWidth: "600px", margin: "0 auto 3rem" }}>
        Platform Learning Support Platform untuk siswa SMP dan SMA yang kesulitan dalam memahami pelajaran di kelas.
      </p>
      
      <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
        <div 
          onClick={() => navigate('/materi-pembelajaran')}
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "16px",
            boxShadow: "var(--card-shadow)",
            width: "300px",
            cursor: "pointer",
            transition: "0.3s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-10px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        >
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🚀</div>
          <h3 style={{ marginBottom: "0.5rem" }}>Materi Pembelajaran</h3>
          <p style={{ color: "var(--text-gray)", lineHeight: "1.6" }}>
            Menampilkan daftar mata pelajaran pilihan.
          </p>
        </div>
        
        {/* Card lainnya */}
      </div>
    </div>
  );
};

export default Home; // ← PENTING!