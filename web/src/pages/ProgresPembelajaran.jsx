import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProgresPembelajaran = () => {
  const navigate = useNavigate();
  
  // Data progres pembelajaran (nanti bisa dari database)
  const [progresData] = useState([
    { 
      id: 1, 
      mataPelajaran: "Matematika", 
      totalMateri: 15, 
      materiSelesai: 10, 
      progress: 65, 
      icon: "📐",
      iconBg: "#DBEAFE",
      progressColor: "#3B82F6",
      kategori: "Eksakta",
      terakhirDiakses: "2 jam yang lalu"
    },
    { 
      id: 2, 
      mataPelajaran: "Bahasa Indonesia", 
      totalMateri: 12, 
      materiSelesai: 5, 
      progress: 45, 
      icon: "📚",
      iconBg: "#F3E8FF",
      progressColor: "#A855F7",
      kategori: "Bahasa",
      terakhirDiakses: "1 hari yang lalu"
    },
    { 
      id: 3, 
      mataPelajaran: "Fisika", 
      totalMateri: 10, 
      materiSelesai: 3, 
      progress: 30, 
      icon: "⚡",
      iconBg: "#D1FAE5",
      progressColor: "#10B981",
      kategori: "Eksakta",
      terakhirDiakses: "3 hari yang lalu"
    },
    { 
      id: 4, 
      mataPelajaran: "Sejarah", 
      totalMateri: 8, 
      materiSelesai: 4, 
      progress: 55, 
      icon: "🏛️",
      iconBg: "#FEF3C7",
      progressColor: "#F59E0B",
      kategori: "Sosial",
      terakhirDiakses: "5 hari yang lalu"
    },
    { 
      id: 5, 
      mataPelajaran: "Biologi", 
      totalMateri: 11, 
      materiSelesai: 8, 
      progress: 70, 
      icon: "🧬",
      iconBg: "#FEE2E2",
      progressColor: "#EF4444",
      kategori: "Eksakta",
      terakhirDiakses: "1 minggu yang lalu"
    },
    { 
      id: 6, 
      mataPelajaran: "Bahasa Inggris", 
      totalMateri: 6, 
      materiSelesai: 5, 
      progress: 80, 
      icon: "🌍",
      iconBg: "#FFEDD5",
      progressColor: "#F97316",
      kategori: "Bahasa",
      terakhirDiakses: "2 minggu yang lalu"
    }
  ]);

  // Hitung total progress
  const totalProgress = progresData.reduce((acc, curr) => acc + curr.progress, 0) / progresData.length;
  const totalMateriSelesai = progresData.reduce((acc, curr) => acc + curr.materiSelesai, 0);
  const totalMateri = progresData.reduce((acc, curr) => acc + curr.totalMateri, 0);

  return (
    <div className="progres-container" style={{ 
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
          color: "#1F2937",
          marginBottom: "0.5rem"
        }}>
          📊 Progres Pembelajaran
        </h1>
        <p style={{ color: "#6B7280", fontSize: "0.95rem" }}>
          Pantau perkembangan belajar Anda
        </p>
      </div>
      
      {/* Summary Cards */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Total Progress */}
        <div style={{
          background: "white",
          padding: "1.5rem",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #E5E7EB"
        }}>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginBottom: "0.5rem" }}>
            Rata-rata Progress
          </p>
          <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
            <h2 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#8B5CF6" }}>
              {totalProgress.toFixed(0)}%
            </h2>
            <span style={{ fontSize: "0.875rem", color: "#10B981", fontWeight: 600 }}>
              ↑ On Track
            </span>
          </div>
          <div style={{ 
            width: "100%", 
            height: "8px", 
            background: "#E5E7EB", 
            borderRadius: "4px",
            marginTop: "1rem",
            overflow: "hidden"
          }}>
            <div style={{
              width: `${totalProgress}%`,
              height: "100%",
              background: "#8B5CF6",
              borderRadius: "4px",
              transition: "width 0.5s ease"
            }}></div>
          </div>
        </div>
        
        {/* Materi Selesai */}
        <div style={{
          background: "white",
          padding: "1.5rem",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #E5E7EB"
        }}>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginBottom: "0.5rem" }}>
            Materi Selesai
          </p>
          <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
            <h2 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#10B981" }}>
              {totalMateriSelesai}
            </h2>
            <span style={{ fontSize: "0.875rem", color: "#6B7280" }}>
              / {totalMateri} materi
            </span>
          </div>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "1rem" }}>
            {totalMateri - totalMateriSelesai} materi tersisa
          </p>
        </div>
        
        {/* Mata Pelajaran Aktif */}
        <div style={{
          background: "white",
          padding: "1.5rem",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #E5E7EB"
        }}>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginBottom: "0.5rem" }}>
            Mata Pelajaran Aktif
          </p>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#F59E0B" }}>
            {progresData.length}
          </h2>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "1rem" }}>
            Terus pertahankan! 💪
          </p>
        </div>
      </div>
      
      {/* Learning Path Section */}
      <div style={{ marginBottom: "2rem" }}>
        <h2 style={{ 
          fontSize: "1.25rem", 
          fontWeight: 600,
          color: "#1F2937",
          marginBottom: "1.5rem"
        }}>
          Learning Path - Beginner
        </h2>
        
        {/* Grid Cards */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", 
          gap: "1.5rem" 
        }}>
          {progresData.map((data) => (
            <div 
              key={data.id}
              onClick={() => navigate(`/materi-pembelajaran`)}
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
              {/* Top Row: Icon and Progress */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                {/* Icon */}
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: data.iconBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem"
                }}>
                  {data.icon}
                </div>
                
                {/* Progress Percentage */}
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: "0.85rem", color: "#6B7280", marginBottom: "0.25rem" }}>Progress</p>
                  <p style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1F2937" }}>{data.progress}%</p>
                </div>
              </div>
              
              {/* Title */}
              <h3 style={{ 
                fontSize: "1.125rem", 
                fontWeight: 600,
                color: "#1F2937",
                marginBottom: "0.5rem"
              }}>
                {data.mataPelajaran}
              </h3>
              
              {/* Category Badge */}
              <span style={{
                display: "inline-block",
                padding: "0.25rem 0.75rem",
                borderRadius: "6px",
                fontSize: "0.75rem",
                fontWeight: 600,
                background: data.iconBg,
                color: data.progressColor,
                marginBottom: "0.75rem"
              }}>
                {data.kategori}
              </span>
              
              {/* Pelajaran Count */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
                <span style={{ fontSize: "0.875rem", color: "#6B7280" }}>
                  {data.materiSelesai}/{data.totalMateri} Pelajaran
                </span>
              </div>
              
              {/* Progress Bar */}
              <div style={{ 
                width: "100%", 
                height: "8px", 
                background: "#E5E7EB", 
                borderRadius: "4px",
                overflow: "hidden",
                marginBottom: "0.75rem"
              }}>
                <div style={{
                  width: `${data.progress}%`,
                  height: "100%",
                  background: data.progressColor,
                  borderRadius: "4px",
                  transition: "width 0.5s ease"
                }}></div>
              </div>
              
              {/* Last Accessed */}
              <p style={{ fontSize: "0.75rem", color: "#9CA3AF" }}>
                Terakhir diakses: {data.terakhirDiakses}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Achievement Section (Opsional) */}
      <div style={{
        background: "white",
        padding: "1.5rem",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #E5E7EB",
        marginTop: "2rem"
      }}>
        <h2 style={{ 
          fontSize: "1.25rem", 
          fontWeight: 600,
          color: "#1F2937",
          marginBottom: "1rem"
        }}>
          🏆 Pencapaian Terbaru
        </h2>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{
            padding: "1rem",
            background: "#FEF3C7",
            borderRadius: "8px",
            textAlign: "center",
            minWidth: "120px"
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🎯</div>
            <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#92400E" }}>Konsisten</p>
            <p style={{ fontSize: "0.75rem", color: "#92400E" }}>7 hari belajar</p>
          </div>
          <div style={{
            padding: "1rem",
            background: "#DBEAFE",
            borderRadius: "8px",
            textAlign: "center",
            minWidth: "120px"
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⭐</div>
            <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1E40AF" }}>Fast Learner</p>
            <p style={{ fontSize: "0.75rem", color: "#1E40AF" }}>10 materi selesai</p>
          </div>
          <div style={{
            padding: "1rem",
            background: "#D1FAE5",
            borderRadius: "8px",
            textAlign: "center",
            minWidth: "120px"
          }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔥</div>
            <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#065F46" }}>Hot Streak</p>
            <p style={{ fontSize: "0.75rem", color: "#065F46" }}>80% progress</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgresPembelajaran;