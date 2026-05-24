import { useNavigate } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container" style={{ textAlign: "center", width: "100%" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem", fontWeight: 800 }}>
        Selamat Datang di <span style={{ color: "var(--primary-color)" }}>LSP Student</span>
      </h1>
      <p style={{ color: "var(--text-gray)", fontSize: "1.2rem", marginBottom: "3rem", maxWidth: "600px", margin: "0 auto 3rem" }}>
        Platform Learning Support Platform untuk siswa SMP dan SMA yang kesulitan dalam memahami pelajaran di kelas.
      </p>
      
      <div style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}>
        <Card 
          title="Materi Pembelajaran" 
          desc="Menampilkan daftar mata pelajaran pilihan." 
          icon="🚀"
          link="/materi-pembelajaran"
        />
        <Card 
          title="Progres Pembelajaran" 
          desc="Progres latihan pembelajaran." 
          icon="🎨"
          link="/progres-pembelajaran" // ← Tambahkan link ini
        />
        <Card 
          title="Video Pembelajaran" 
          desc="Konten pembelajaran Digital." 
          icon="🎥"
          link="/video-pembelajaran"
        />
      </div>
    </div>
  );
};

function Card({ title, desc, icon, link }) {
  const navigate = useNavigate();
  
  const handleClick = () => {
    if (link) {
      navigate(link);
    }
  };
  
  return (
    <div 
      onClick={handleClick}
      style={{
        background: "white", 
        padding: "2rem", 
        borderRadius: "16px",
        boxShadow: "var(--card-shadow)", 
        width: "300px", 
        transition: "0.3s",
        cursor: link ? "pointer" : "default",
        opacity: link ? 1 : 0.7
      }}
      onMouseEnter={(e) => {
        if (link) {
          e.currentTarget.style.transform = "translateY(-10px)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{icon}</div>
      <h3 style={{ marginBottom: "0.5rem" }}>{title}</h3>
      <p style={{ color: "var(--text-gray)", lineHeight: "1.6" }}>{desc}</p>
    </div>
  );
}

export default Home;