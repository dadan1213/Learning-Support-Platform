import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  
  const [userData] = useState(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      return JSON.parse(storedUser);
    }
    return { name: "User", email: "", role: "" };
  });

  const [selectedSubjects, setSelectedSubjects] = useState(() => {
    const savedSubjects = localStorage.getItem("selectedSubjects");
    return savedSubjects ? JSON.parse(savedSubjects) : [];
  });
  
  const [showSubjectSelector, setShowSubjectSelector] = useState(false);

  const availableSubjects = [
    { id: 1, name: "Matematika", icon: "📐", color: "#667eea", slug: "matematika" },
    { id: 2, name: "Bahasa Indonesia", icon: "📚", color: "#764ba2", slug: "bahasa-indonesia" },
    { id: 3, name: "Bahasa Inggris", icon: "🌐", color: "#f093fb", slug: "bahasa-inggris" },
    { id: 4, name: "IPA (Fisika)", icon: "⚛️", color: "#4facfe", slug: "ipa-fisika" },
    { id: 5, name: "IPA (Biologi)", icon: "🧬", color: "#43e97b", slug: "ipa-biologi" },
    { id: 6, name: "IPS", icon: "🌍", color: "#fa709a", slug: "ips" },
    { id: 7, name: "TIK/Informatika", icon: "💻", color: "#fee140", slug: "tik" },
    { id: 8, name: "Pendidikan Agama", icon: "🕌", color: "#30cfd0", slug: "agama" },
  ];

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      navigate("/login");
    }
  }, [navigate]);

  const handleSubjectToggle = (subjectId) => {
    setSelectedSubjects(prev => {
      const newSubjects = prev.includes(subjectId)
        ? prev.filter(id => id !== subjectId)
        : [...prev, subjectId];
      localStorage.setItem("selectedSubjects", JSON.stringify(newSubjects));
      return newSubjects;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    localStorage.removeItem("selectedSubjects");
    navigate("/login");
  };

  const getSelectedSubjectsData = () => {
    return availableSubjects.filter(subject => selectedSubjects.includes(subject.id));
  };

  // ✅ FUNGSI YANG DIPERBAIKI
  const navigateToSection = (section, subjectSlug = null) => {
    const pathMap = {
      'materi': '/materi-pembelajaran',
      'progres': '/progres-pembelajaran', 
      'video': '/video-pembelajaran'
    };
    
    const basePath = pathMap[section] || `/${section}`;
    
    if (subjectSlug) {
      navigate(`${basePath}/${subjectSlug}`);
    } else {
      navigate(basePath);
    }
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 70px)",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "2rem 1rem"
    }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Profile Card */}
        <div style={{
          background: "white",
          borderRadius: "20px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          padding: "2.5rem",
          textAlign: "center",
          marginBottom: "2rem"
        }}>
          {/* Avatar */}
          <div style={{
            width: "100px",
            height: "100px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "50%",
            margin: "-80px auto 1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "3rem",
            color: "white",
            fontWeight: "bold",
            boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)",
            border: "5px solid white"
          }}>
            {userData.name.charAt(0).toUpperCase()}
          </div>

          <h1 style={{ color: "#1a202c", marginBottom: "0.5rem" }}>
            Selamat Datang, {userData.name}!
          </h1>
          <p style={{ color: "#718096", marginBottom: "1.5rem" }}>
            Informasi akun Anda
          </p>

          {/* Info Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginBottom: "2rem"
          }}>
            {/* Email, Role, Status cards */}
          </div>

          {/* 📌 NAVIGATION CARDS */}
          {selectedSubjects.length > 0 ? (
            <div style={{ marginBottom: "2rem" }}>
              <h3 style={{ color: "#2d3748", marginBottom: "1.5rem", fontSize: "1.25rem" }}>
                🎓 Akses Pembelajaran Anda
              </h3>
              
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1rem"
              }}>
                {/* Card Materi Pembelajaran */}
                <div
                  onClick={() => navigateToSection('materi')}
                  style={{
                    padding: "1.5rem",
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    borderRadius: "15px",
                    cursor: "pointer",
                    color: "white",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(102, 126, 234, 0.4)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(102, 126, 234, 0.3)";
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>📚</div>
                  <h4 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>Materi Pembelajaran</h4>
                  <p style={{ margin: 0, fontSize: "0.875rem", opacity: 0.9 }}>
                    {getSelectedSubjectsData().length} mata pelajaran
                  </p>
                </div>

                {/* Card Progres Pembelajaran */}
                <div
                  onClick={() => navigateToSection('progres')}
                  style={{
                    padding: "1.5rem",
                    background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                    borderRadius: "15px",
                    cursor: "pointer",
                    color: "white",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    boxShadow: "0 10px 30px rgba(240, 147, 251, 0.3)"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(240, 147, 251, 0.4)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(240, 147, 251, 0.3)";
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>📊</div>
                  <h4 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>Progres Pembelajaran</h4>
                  <p style={{ margin: 0, fontSize: "0.875rem", opacity: 0.9 }}>
                    Lihat perkembangan belajar Anda
                  </p>
                </div>

                {/* Card Video Pembelajaran */}
                <div
                  onClick={() => navigateToSection('video')}
                  style={{
                    padding: "1.5rem",
                    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                    borderRadius: "15px",
                    cursor: "pointer",
                    color: "white",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    boxShadow: "0 10px 30px rgba(79, 172, 254, 0.3)"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(79, 172, 254, 0.4)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(79, 172, 254, 0.3)";
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>🎥</div>
                  <h4 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>Video Pembelajaran</h4>
                  <p style={{ margin: 0, fontSize: "0.875rem", opacity: 0.9 }}>
                    Konten pembelajaran digital
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div style={{
              padding: "1.5rem",
              background: "#fff5f5",
              border: "2px solid #fc8181",
              borderRadius: "12px",
              marginBottom: "2rem",
              color: "#c53030"
            }}>
              <p style={{ margin: 0, fontWeight: "bold" }}>⚠️ Anda belum memilih mata pelajaran</p>
              <p style={{ margin: "0.5rem 0 0", fontSize: "0.875rem" }}>
                Silakan pilih materi pembelajaran di bawah untuk memulai belajar
              </p>
            </div>
          )}

          {/* Tombol Action */}
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => setShowSubjectSelector(!showSubjectSelector)}
              style={{
                padding: "12px 24px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)"
              }}
            >
              {showSubjectSelector ? "Tutup Pilihan Materi" : "Pilih Materi Pembelajaran"}
            </button>
            <button
              onClick={() => navigate("/")}
              style={{
                padding: "12px 24px",
                background: "#48bb78",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Ke Home
            </button>
            <button
              onClick={handleLogout}
              style={{
                padding: "12px 24px",
                background: "#e53e3e",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Section Pilih Materi */}
        {showSubjectSelector && (
          <div style={{
            background: "white",
            borderRadius: "20px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
            padding: "2.5rem"
          }}>
            <h2 style={{ color: "#1a202c", marginBottom: "0.5rem", textAlign: "center" }}>
              📚 Pilih Materi Pembelajaran
            </h2>
            <p style={{ color: "#718096", marginBottom: "2rem", textAlign: "center" }}>
              Pilih mata pelajaran yang ingin Anda pelajari
            </p>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "1rem",
              marginBottom: "1.5rem"
            }}>
              {availableSubjects.map((subject) => {
                const isSelected = selectedSubjects.includes(subject.id);
                return (
                  <div
                    key={subject.id}
                    onClick={() => handleSubjectToggle(subject.id)}
                    style={{
                      padding: "1.5rem",
                      background: isSelected ? subject.color + "20" : "#f7fafc",
                      border: `2px solid ${isSelected ? subject.color : "#e2e8f0"}`,
                      borderRadius: "12px",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "all 0.3s",
                      position: "relative"
                    }}
                  >
                    {isSelected && (
                      <div style={{
                        position: "absolute",
                        top: "8px",
                        right: "8px",
                        width: "24px",
                        height: "24px",
                        background: subject.color,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: "0.8rem"
                      }}>
                        ✓
                      </div>
                    )}
                    <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>
                      {subject.icon}
                    </div>
                    <h3 style={{ margin: 0, color: isSelected ? subject.color : "#2d3748" }}>
                      {subject.name}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;