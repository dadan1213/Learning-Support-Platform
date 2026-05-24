import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MateriPembelajaran = () => {
  const navigate = useNavigate();
  
  const [materis] = useState([
    { 
      id: 1, 
      judul: "Matematika", 
      totalPelajaran: 15, 
      selesaiPelajaran: 10, 
      progress: 65, 
      icon: "📐",
      iconBg: "#DBEAFE",
      iconColor: "#3B82F6",
      progressColor: "#3B82F6"
    },
    { 
      id: 2, 
      judul: "Bahasa Indonesia", 
      totalPelajaran: 12, 
      selesaiPelajaran: 5, 
      progress: 45, 
      icon: "📚",
      iconBg: "#F3E8FF",
      iconColor: "#A855F7",
      progressColor: "#A855F7"
    },
    { 
      id: 3, 
      judul: "Fisika", 
      totalPelajaran: 10, 
      selesaiPelajaran: 3, 
      progress: 30, 
      icon: "⚡",
      iconBg: "#D1FAE5",
      iconColor: "#10B981",
      progressColor: "#10B981"
    },
    { 
      id: 4, 
      judul: "Sejarah", 
      totalPelajaran: 8, 
      selesaiPelajaran: 4, 
      progress: 55, 
      icon: "🏛️",
      iconBg: "#FEF3C7",
      iconColor: "#F59E0B",
      progressColor: "#F59E0B"
    },
    { 
      id: 5, 
      judul: "Biologi", 
      totalPelajaran: 11, 
      selesaiPelajaran: 8, 
      progress: 70, 
      icon: "🧬",
      iconBg: "#FEE2E2",
      iconColor: "#EF4444",
      progressColor: "#EF4444"
    },
    { 
      id: 6, 
      judul: "Bahasa Inggris", 
      totalPelajaran: 6, 
      selesaiPelajaran: 5, 
      progress: 80, 
      icon: "",
      iconBg: "#FFEDD5",
      iconColor: "#F97316",
      progressColor: "#F97316"
    },
    { 
      id: 7, 
      judul: "Programming", 
      totalPelajaran: 14, 
      selesaiPelajaran: 13, 
      progress: 90, 
      icon: "💻",
      iconBg: "#EDE9FE",
      iconColor: "#8B5CF6",
      progressColor: "#8B5CF6"
    }
  ]);

  return (
    <div className="materi-container" style={{ 
      padding: "2rem", 
      maxWidth: "1200px", 
      margin: "0 auto",
      minHeight: "100vh",
      background: "#F9FAFB"
    }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ 
          fontSize: "1.5rem", 
          fontWeight: 600,
          color: "#1F2937"
        }}>
          Learning Path - Beginner
        </h1>
      </div>
      
      {/* Grid Cards */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", 
        gap: "1.5rem" 
      }}>
        {materis.map((materi) => (
          <div 
            key={materi.id}
            onClick={() => navigate(`/detail-materi/${materi.id}`)}
            style={{
              background: "white",
              padding: "1.5rem",
              borderRadius: "12px",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              border: "1px solid #E5E7EB"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.1)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >

            
            {/* Title */}
            <h3 style={{ 
              fontSize: "1.125rem", 
              fontWeight: 600,
              color: "#1F2937",
              marginBottom: "0.75rem"
            }}>
              {materi.judul}
            </h3>
            
            {/* Pelajaran Count */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
              <span style={{ fontSize: "0.875rem", color: "#6B7280" }}>
                {materi.selesaiPelajaran}/{materi.totalPelajaran} Pelajaran
              </span>
            </div>
            
            {/* Progress Bar */}
            <div style={{ 
              width: "100%", 
              height: "8px", 
              background: "#E5E7EB", 
              borderRadius: "4px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${materi.progress}%`,
                height: "100%",
                background: materi.progressColor,
                borderRadius: "4px",
                transition: "width 0.5s ease"
              }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MateriPembelajaran;