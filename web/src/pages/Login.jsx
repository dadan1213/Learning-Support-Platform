import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Validasi format email
  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validasi input
    if (!email || !password) {
      setError("Email dan password harus diisi!");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Format email tidak valid!");
      return;
    }

    setIsLoading(true);

    try {
      console.log("🔍 Memproses login untuk:", email);
      
      const result = login(email, password);
      console.log("🔍 Hasil login:", result);

      if (result.success) {
        console.log("✅ Login berhasil!");
        
        // ✅ SMART REDIRECT: Kembali ke halaman asal, atau fallback ke /profile
        const from = location.state?.from?.pathname || "/profile";
        console.log(`🔄 Redirect ke: ${from}`);
        
        // Gunakan replace: true agar user tidak bisa kembali ke login dengan tombol back
        navigate(from, { replace: true });
        
      } else {
        console.error("❌ Login gagal:", result.error);
        setError(result.error || "Email atau Password salah!");
      }
    } catch (err) {
      console.error("💥 Error saat login:", err);
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle input dengan trim whitespace
  const handleEmailChange = (e) => {
    setEmail(e.target.value.trimStart());
    if (error) setError("");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (error) setError("");
  };

  return (
    <div className="auth-container" style={{
      minHeight: "calc(100vh - 70px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "2rem 1rem"
    }}>
      <div className="auth-card" style={{
        background: "white",
        borderRadius: "20px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
        padding: "2.5rem",
        width: "100%",
        maxWidth: "450px",
        animation: "slideUp 0.3s ease"
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            fontSize: "3rem",
            marginBottom: "0.5rem"
          }}>🎓</div>
          <h2 style={{ 
            fontSize: "1.8rem", 
            fontWeight: 700, 
            color: "#1a202c",
            margin: 0
          }}>
            Selamat Datang Kembali
          </h2>
          <p style={{ 
            color: "#718096", 
            fontSize: "0.95rem",
            margin: "0.5rem 0 0"
          }}>
            Login untuk melanjutkan pembelajaran
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{ 
            background: "#fff5f5", 
            color: "#c53030", 
            padding: "12px 16px", 
            marginBottom: "1.5rem", 
            borderRadius: "10px", 
            textAlign: "center",
            border: "1px solid #fc8181",
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Email Input */}
          <div className="form-group" style={{ marginBottom: "1.25rem" }}>
            <label 
              htmlFor="email"
              style={{ 
                display: "block", 
                marginBottom: "0.5rem", 
                fontWeight: 500,
                color: "#2d3748",
                fontSize: "0.95rem"
              }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={handleEmailChange}
              required
              disabled={isLoading}
              autoComplete="email"
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e2e8f0",
                borderRadius: "10px",
                fontSize: "1rem",
                transition: "border-color 0.2s",
                boxSizing: "border-box",
                background: isLoading ? "#f7fafc" : "white",
                cursor: isLoading ? "not-allowed" : "text"
              }}
              onFocus={(e) => {
                if (!isLoading) e.target.style.borderColor = "#667eea";
              }}
              onBlur={(e) => {
                if (!isLoading) e.target.style.borderColor = "#e2e8f0";
              }}
            />
          </div>

          {/* Password Input */}
          <div className="form-group" style={{ marginBottom: "1.5rem" }}>
            <label 
              htmlFor="password"
              style={{ 
                display: "block", 
                marginBottom: "0.5rem", 
                fontWeight: 500,
                color: "#2d3748",
                fontSize: "0.95rem"
              }}
            >
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={handlePasswordChange}
                required
                disabled={isLoading}
                autoComplete="current-password"
                style={{
                  width: "100%",
                  padding: "12px 45px 12px 16px",
                  border: "2px solid #e2e8f0",
                  borderRadius: "10px",
                  fontSize: "1rem",
                  transition: "border-color 0.2s",
                  boxSizing: "border-box",
                  background: isLoading ? "#f7fafc" : "white",
                  cursor: isLoading ? "not-allowed" : "text"
                }}
                onFocus={(e) => {
                  if (!isLoading) e.target.style.borderColor = "#667eea";
                }}
                onBlur={(e) => {
                  if (!isLoading) e.target.style.borderColor = "#e2e8f0";
                }}
              />
              {/* Toggle Show/Hide Password */}
              <button
                type="button"
                onClick={() => !isLoading && setShowPassword(!showPassword)}
                disabled={isLoading}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  fontSize: "1.2rem",
                  padding: "4px",
                  opacity: isLoading ? 0.5 : 1,
                  color: "#718096"
                }}
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "14px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "1.05rem",
              fontWeight: 600,
              cursor: isLoading ? "not-allowed" : "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 14px rgba(102, 126, 234, 0.4)",
              opacity: isLoading ? 0.8 : 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem"
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.6)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 14px rgba(102, 126, 234, 0.4)";
            }}
          >
            {isLoading ? (
              <>
                <span style={{
                  width: "20px",
                  height: "20px",
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderTop: "2px solid white",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite"
                }} />
                Memproses...
              </>
            ) : (
              "Masuk Sekarang"
            )}
          </button>
        </form>

        {/* Register Link */}
        <p style={{ 
          textAlign: "center", 
          marginTop: "1.75rem", 
          color: "#718096",
          fontSize: "0.95rem"
        }}>
          Belum punya akun?{" "}
          <Link 
            to="/register" 
            style={{ 
              color: "#667eea", 
              fontWeight: 600,
              textDecoration: "none",
              transition: "color 0.2s"
            }}
            onMouseEnter={(e) => e.target.style.color = "#764ba2"}
            onMouseLeave={(e) => e.target.style.color = "#667eea"}
          >
            Daftar Sekarang
          </Link>
        </p>

        {/* Demo Credentials (Hanya untuk Development) */}
        {import.meta?.env?.DEV && (
          <div style={{ 
            marginTop: "2rem", 
            padding: "1rem 1.25rem", 
            background: "#f7fafc", 
            borderRadius: "10px",
            fontSize: "0.85rem",
            color: "#4a5568",
            border: "1px dashed #cbd5e0"
          }}>
            <p style={{ 
              fontWeight: 600, 
              marginBottom: "0.75rem",
              color: "#2d3748",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              🔑 Akun Demo (Klik untuk autofill)
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { label: "🎓 Murid", email: "murid@lsp.com", pass: "murid123" },
                { label: "👨‍🏫 Guru", email: "guru@lsp.com", pass: "guru123" },
                { label: "⚙️ Admin", email: "admin@lsp.com", pass: "admin123" }
              ].map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(account.pass);
                    setError("");
                  }}
                  disabled={isLoading}
                  style={{
                    padding: "8px 12px",
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    textAlign: "left",
                    fontSize: "0.85rem",
                    cursor: isLoading ? "not-allowed" : "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.borderColor = "#667eea";
                      e.currentTarget.style.background = "#f0f4ff";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#e2e8f0";
                    e.currentTarget.style.background = "white";
                  }}
                >
                  <span>{account.label}</span>
                  <span style={{ 
                    color: "#718096", 
                    fontSize: "0.8rem",
                    fontFamily: "monospace"
                  }}>
                    {account.email}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Login;