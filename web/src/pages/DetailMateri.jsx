import { useParams, useNavigate } from 'react-router-dom';

const DetailMateri = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // --- DATA MATERI dari MateriPembelajaran (diperkaya) ---
  const materiList = [
    { 
      id: 1, 
      judul: "Matematika", 
      totalPelajaran: 15, 
      selesaiPelajaran: 10, 
      progress: 65, 
      icon: "📐",
      iconBg: "#DBEAFE",
      iconColor: "#3B82F6",
      progressColor: "#3B82F6",
      // Additional fields for DetailMateri
      kategori: "Sains",
      deskripsi: "Pelajari konsep matematika dasar hingga lanjut untuk memperkuat kemampuan logika dan perhitungan.",
      durasi: "45 jam",
      level: "Pemula",
      konten: `
        <h3>Pendahuluan</h3>
        <p>Materi matematika ini dirancang untuk membangun fondasi kuat dalam pemahaman konsep numerik dan logika.</p>
        
        <h3>Topik yang Dipelajari:</h3>
        <ul>
          <li>Aljabar Dasar</li>
          <li>Geometri dan Pengukuran</li>
          <li>Statistika dan Peluang</li>
          <li>Kalkulus Pengantar</li>
        </ul>

        <h3>Tujuan Pembelajaran:</h3>
        <p>Setelah menyelesaikan materi ini, Anda akan mampu menyelesaikan masalah matematika dengan pendekatan logis dan sistematis.</p>
      `,
      materi: Array.from({ length: 15 }, (_, i) => `Modul ${i + 1}: Topik Matematika`)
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
      progressColor: "#A855F7",
      kategori: "Bahasa",
      deskripsi: "Tingkatkan kemampuan berbahasa Indonesia yang baik dan benar melalui materi komprehensif.",
      durasi: "30 jam",
      level: "Pemula",
      konten: `
        <h3>Pendahuluan</h3>
        <p>Materi Bahasa Indonesia ini membantu Anda menguasai tata bahasa, sastra, dan komunikasi efektif.</p>
        
        <h3>Topik yang Dipelajari:</h3>
        <ul>
          <li>Tata Bahasa dan Ejaan</li>
          <li>Menulis Kreatif</li>
          <li>Analisis Sastra</li>
          <li>Presentasi dan Public Speaking</li>
        </ul>
      `,
      materi: Array.from({ length: 12 }, (_, i) => `Modul ${i + 1}: Bahasa Indonesia`)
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
      progressColor: "#10B981",
      kategori: "Sains",
      deskripsi: "Jelajahi hukum-hukum alam dan prinsip fisika yang mendasari teknologi modern.",
      durasi: "35 jam",
      level: "Menengah",
      konten: `
        <h3>Pendahuluan</h3>
        <p>Fisika adalah ilmu yang mempelajari materi, energi, dan interaksinya di alam semesta.</p>
        
        <h3>Topik Utama:</h3>
        <ul>
          <li>Mekanika Klasik</li>
          <li>Termodinamika</li>
          <li>Elektritas dan Magnetisme</li>
          <li>Fisika Modern</li>
        </ul>
      `,
      materi: Array.from({ length: 10 }, (_, i) => `Modul ${i + 1}: Fisika`)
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
      progressColor: "#F59E0B",
      kategori: "Sosial",
      deskripsi: "Telusuri perjalanan peradaban manusia dan pelajaran berharga dari masa lalu.",
      durasi: "25 jam",
      level: "Pemula",
      konten: `
        <h3>Pendahuluan</h3>
        <p>Sejarah membantu kita memahami konteks masa kini melalui pembelajaran dari masa lalu.</p>
        
        <h3>Topik Utama:</h3>
        <ul>
          <li>Sejarah Indonesia</li>
          <li>Peradaban Dunia Kuno</li>
          <li>Revolusi dan Perang Dunia</li>
          <li>Sejarah Kontemporer</li>
        </ul>
      `,
      materi: Array.from({ length: 8 }, (_, i) => `Modul ${i + 1}: Sejarah`)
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
      progressColor: "#EF4444",
      kategori: "Sains",
      deskripsi: "Pelajari keanekaragaman hayati dan proses kehidupan dari tingkat sel hingga ekosistem.",
      durasi: "40 jam",
      level: "Menengah",
      konten: `
        <h3>Pendahuluan</h3>
        <p>Biologi adalah ilmu tentang kehidupan yang mencakup studi tentang organisme dan interaksinya.</p>
        
        <h3>Topik Utama:</h3>
        <ul>
          <li>Struktur Sel dan Fungsi</li>
          <li>Genetika dan Evolusi</li>
          <li>Ekosistem dan Lingkungan</li>
          <li>Fisiologi Manusia</li>
        </ul>
      `,
      materi: Array.from({ length: 11 }, (_, i) => `Modul ${i + 1}: Biologi`)
    },
    { 
      id: 6, 
      judul: "Bahasa Inggris", 
      totalPelajaran: 6, 
      selesaiPelajaran: 5, 
      progress: 80, 
      icon: "🌐",
      iconBg: "#FFEDD5",
      iconColor: "#F97316",
      progressColor: "#F97316",
      kategori: "Bahasa",
      deskripsi: "Kuasai bahasa Inggris untuk komunikasi global dan kesempatan karir yang lebih luas.",
      durasi: "20 jam",
      level: "Pemula",
      konten: `
        <h3>Pendahuluan</h3>
        <p>Bahasa Inggris adalah kunci untuk mengakses informasi dan peluang di era globalisasi.</p>
        
        <h3>Topik Utama:</h3>
        <ul>
          <li>Grammar Fundamentals</li>
          <li>Vocabulary Building</li>
          <li>Speaking & Listening</li>
          <li>Writing Skills</li>
        </ul>
      `,
      materi: Array.from({ length: 6 }, (_, i) => `Modul ${i + 1}: Bahasa Inggris`)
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
      progressColor: "#8B5CF6",
      kategori: "Teknologi",
      deskripsi: "Pelajari dasar-dasar pemrograman untuk membangun aplikasi dan solusi digital.",
      durasi: "50 jam",
      level: "Pemula",
      konten: `
        <h3>Pendahuluan</h3>
        <p>Pemrograman adalah keterampilan penting di era digital untuk menciptakan solusi teknologi.</p>
        
        <h3>Topik Utama:</h3>
        <ul>
          <li>Algoritma dan Logika</li>
          <li>Sintaks Dasar Programming</li>
          <li>Struktur Data</li>
          <li>Project-Based Learning</li>
        </ul>
      `,
      materi: Array.from({ length: 14 }, (_, i) => `Modul ${i + 1}: Programming`)
    }
  ];

  // Cari materi berdasarkan ID (konversi ke number untuk matching)
  const materi = materiList.find(m => m.id === Number(id));

  // Jika materi tidak ditemukan
  if (!materi) {
    return (
      <div className="detail-materi-container" style={{ 
        padding: "2rem", 
        textAlign: "center",
        maxWidth: "800px",
        margin: "0 auto"
      }}>
        <h1 style={{ color: "#e74c3c", marginBottom: "1rem" }}>Materi Tidak Ditemukan</h1>
        <p style={{ marginBottom: "2rem", color: "#666" }}>
          Materi dengan ID {id} tidak ada dalam sistem.
        </p>
        <button 
          onClick={() => navigate('/materi-pembelajaran')}
          style={{
            padding: "12px 24px",
            background: "#6C63FF",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "bold"
          }}
        >
          ← Kembali ke Daftar Materi
        </button>
      </div>
    );
  }

  return (
    <div className="detail-materi-container" style={{
      maxWidth: "900px",
      margin: "0 auto",
      padding: "2rem"
    }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <button 
          onClick={() => navigate('/materi-pembelajaran')}
          style={{
            padding: "8px 16px",
            background: "#f0f0f0",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginBottom: "1rem",
            fontSize: "0.9rem"
          }}
        >
          ← Kembali
        </button>
        
        <span style={{
          display: "inline-block",
          padding: "6px 12px",
          background: materi.iconBg,
          color: materi.iconColor,
          borderRadius: "20px",
          fontSize: "0.85rem",
          marginBottom: "1rem"
        }}>
          {materi.kategori}
        </span>
        
        <h1 style={{ 
          fontSize: "2.5rem", 
          marginBottom: "1rem",
          color: "#2c3e50"
        }}>
          {materi.icon} {materi.judul}
        </h1>
        
        <div style={{ 
          display: "flex", 
          gap: "2rem", 
          color: "#666",
          marginBottom: "1.5rem",
          flexWrap: "wrap"
        }}>
          <span>⏱️ {materi.durasi}</span>
          <span>📊 Level {materi.level}</span>
          <span>📚 {materi.totalPelajaran} Modul</span>
        </div>
        
        <p style={{ 
          fontSize: "1.1rem", 
          color: "#555",
          lineHeight: "1.6"
        }}>
          {materi.deskripsi}
        </p>
      </div>

      {/* Konten Materi */}
      <div style={{ 
        background: "white",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        marginBottom: "2rem"
      }}>
        <h2 style={{ marginBottom: "1.5rem", color: "#2c3e50" }}>
          📖 Deskripsi Materi
        </h2>
        <div 
          style={{ 
            lineHeight: "1.8",
            color: "#444"
          }}
          dangerouslySetInnerHTML={{ __html: materi.konten }}
        />
      </div>

      {/* Daftar Modul */}
      <div style={{ 
        background: "white",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ marginBottom: "1.5rem", color: "#2c3e50" }}>
          📚 Daftar Modul
        </h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {materi.materi.map((item, index) => (
            <li 
              key={index}
              style={{
                padding: "1rem",
                marginBottom: "0.5rem",
                background: "#f8f9fa",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "1rem"
              }}
            >
              <span style={{
                width: "32px",
                height: "32px",
                background: materi.progressColor,
                color: "white",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "0.9rem"
              }}>
                {index + 1}
              </span>
              <span style={{ fontSize: "1rem" }}>{item}</span>
              {index < materi.selesaiPelajaran && (
                <span style={{ 
                  marginLeft: "auto", 
                  color: materi.progressColor,
                  fontSize: "0.85rem",
                  fontWeight: "500"
                }}>
                  ✓ Selesai
                </span>
              )}
            </li>
          ))}
        </ul>
        
        <button 
          style={{
            marginTop: "2rem",
            padding: "14px 32px",
            background: materi.progressColor,
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1.1rem",
            fontWeight: "bold",
            width: "100%"
          }}
        >
          🚀 Mulai Belajar
        </button>
      </div>
    </div>
  );
};

export default DetailMateri;