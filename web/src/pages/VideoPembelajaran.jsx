import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VideoPembelajaran = () => {
  const navigate = useNavigate();
  
  const [videos] = useState([
    { 
      id: 1, 
      judul: "Matematika - Persamaan Linear", 
      durasi: "15:30", 
      kategori: "Matematika",
      thumbnail: "📐",
      warna: "#4CAF50",
      views: "1.2K",
      level: "SMP"
    },
    { 
      id: 2, 
      judul: "Bahasa Indonesia - Teks Eksposisi", 
      durasi: "12:45", 
      kategori: "Bahasa Indonesia",
      thumbnail: "📚",
      warna: "#2196F3",
      views: "856",
      level: "SMA"
    },
    { 
      id: 3, 
      judul: "Fisika - Hukum Newton", 
      durasi: "18:20", 
      kategori: "Fisika",
      thumbnail: "⚡",
      warna: "#FF9800",
      views: "2.1K",
      level: "SMA"
    },
    { 
      id: 4, 
      judul: "Sejarah - Kemerdekaan Indonesia", 
      durasi: "20:15", 
      kategori: "Sejarah",
      thumbnail: "🏛️",
      warna: "#9C27B0",
      views: "1.5K",
      level: "SMP"
    },
    { 
      id: 5, 
      judul: "Biologi - Sistem Pencernaan", 
      durasi: "16:40", 
      kategori: "Biologi",
      thumbnail: "🧬",
      warna: "#00BCD4",
      views: "980",
      level: "SMP"
    },
    { 
      id: 6, 
      judul: "Bahasa Inggris - Present Tense", 
      durasi: "14:25", 
      kategori: "Bahasa Inggris",
      thumbnail: "🌍",
      warna: "#E91E63",
      views: "1.8K",
      level: "SMP"
    },
    { 
      id: 7, 
      judul: "Kimia - Tabel Periodik", 
      durasi: "17:50", 
      kategori: "Kimia",
      thumbnail: "🧪",
      warna: "#FF5722",
      views: "1.1K",
      level: "SMA"
    },
    { 
      id: 8, 
      judul: "Programming - Dasar JavaScript", 
      durasi: "25:00", 
      kategori: "TIK",
      thumbnail: "💻",
      warna: "#8BC34A",
      views: "3.2K",
      level: "SMA"
    }
  ]);

  return (
    <div className="video-container" style={{ 
      padding: "2rem", 
      maxWidth: "1200px", 
      margin: "0 auto",
      minHeight: "100vh",
      background: "#F9FAFB"
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ 
          fontSize: "2rem", 
          fontWeight: 800,
          color: "#1F2937",
          marginBottom: "0.5rem"
        }}>
          🎥 Video Pembelajaran
        </h1>
        <p style={{ 
          color: "#6B7280", 
          fontSize: "1rem"
        }}>
          Tonton video pembelajaran untuk memahami materi dengan lebih baik
        </p>
      </div>
      
      {/* Filter/Search (Opsional) */}
      <div style={{ 
        marginBottom: "2rem", 
        display: "flex", 
        gap: "1rem",
        justifyContent: "center",
        flexWrap: "wrap"
      }}>
        <button style={{
          padding: "0.5rem 1.5rem",
          borderRadius: "8px",
          border: "none",
          background: "#8B5CF6",
          color: "white",
          fontWeight: 600,
          cursor: "pointer"
        }}>Semua Video</button>
        <button style={{
          padding: "0.5rem 1.5rem",
          borderRadius: "8px",
          border: "1px solid #E5E7EB",
          background: "white",
          color: "#6B7280",
          fontWeight: 600,
          cursor: "pointer"
        }}>SMP</button>
        <button style={{
          padding: "0.5rem 1.5rem",
          borderRadius: "8px",
          border: "1px solid #E5E7EB",
          background: "white",
          color: "#6B7280",
          fontWeight: 600,
          cursor: "pointer"
        }}>SMA</button>
      </div>
      
      {/* Grid Video Cards */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
        gap: "1.5rem" 
      }}>
        {videos.map((video) => (
          <div 
            key={video.id}
            onClick={() => navigate(`/nonton-video/${video.id}`)}
            style={{
              background: "white",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              border: "1px solid #E5E7EB"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(0, 0, 0, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.05)";
            }}
          >
            {/* Thumbnail */}
            <div style={{
              width: "100%",
              height: "160px",
              background: `${video.warna}15`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "4rem",
              position: "relative"
            }}>
              {video.thumbnail}
              {/* Play Button Overlay */}
              <div style={{
                position: "absolute",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem"
              }}>
                ▶️
              </div>
              {/* Duration Badge */}
              <div style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                padding: "0.25rem 0.75rem",
                borderRadius: "4px",
                background: "rgba(0, 0, 0, 0.8)",
                color: "white",
                fontSize: "0.85rem",
                fontWeight: 600
              }}>
                {video.durasi}
              </div>
            </div>
            
            {/* Video Info */}
            <div style={{ padding: "1.25rem" }}>
              {/* Category & Level */}
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <span style={{
                  padding: "0.25rem 0.75rem",
                  borderRadius: "6px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  background: video.warna,
                  color: "white"
                }}>
                  {video.kategori}
                </span>
                <span style={{
                  padding: "0.25rem 0.75rem",
                  borderRadius: "6px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  background: "#E5E7EB",
                  color: "#6B7280"
                }}>
                  {video.level}
                </span>
              </div>
              
              {/* Title */}
              <h3 style={{ 
                fontSize: "1rem", 
                fontWeight: 600,
                color: "#1F2937",
                marginBottom: "0.75rem",
                lineHeight: "1.4"
              }}>
                {video.judul}
              </h3>
              
              {/* Views */}
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "0.5rem",
                fontSize: "0.85rem",
                color: "#6B7280"
              }}>
                <span>👁️</span>
                <span>{video.views} views</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Total Counter */}
      <div style={{
        textAlign: "center",
        marginTop: "2rem",
        padding: "1rem",
        background: "white",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)"
      }}>
        <p style={{ color: "#6B7280", fontSize: "0.9rem", margin: 0 }}>
          Total <strong style={{ color: "#8B5CF6" }}>{videos.length}</strong> video pembelajaran tersedia
        </p>
      </div>
    </div>
  );
};

export default VideoPembelajaran;