import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
    setSubmitError("");
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nama.trim()) {
      newErrors.nama = "Nama lengkap harus diisi";
    } else if (formData.nama.trim().length < 3) {
      newErrors.nama = "Nama minimal 3 karakter";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email harus diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!formData.password) {
      newErrors.password = "Password harus diisi";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password minimal 6 karakter";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Konfirmasi password harus diisi";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Password tidak cocok";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSubmitError("");

    try {
      // TODO: Ganti dengan API endpoint Anda
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama: formData.nama,
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registrasi gagal");
      }

      // Simpan token jika ada
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // Redirect ke halaman login atau dashboard
      alert("Registrasi berhasil! Silakan login.");
      navigate("/login");
      
    } catch (error) {
      setSubmitError(error.message || "Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h2 style={{ textAlign: "center", marginBottom: "2rem", fontSize: "2rem" }}>Buat Akun</h2>
      
      {submitError && (
        <div style={{
          backgroundColor: "#fee",
          color: "#c33",
          padding: "0.75rem",
          borderRadius: "0.5rem",
          marginBottom: "1rem",
          textAlign: "center"
        }}>
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nama Lengkap</label>
          <input 
            type="text" 
            name="nama"
            placeholder="John Doe"
            value={formData.nama}
            onChange={handleChange}
            style={{
              borderColor: errors.nama ? "#e74c3c" : "",
              borderWidth: errors.nama ? "2px" : ""
            }}
          />
          {errors.nama && (
            <span style={{ color: "#e74c3c", fontSize: "0.875rem" }}>
              {errors.nama}
            </span>
          )}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email"
            placeholder="nama@email.com"
            value={formData.email}
            onChange={handleChange}
            style={{
              borderColor: errors.email ? "#e74c3c" : "",
              borderWidth: errors.email ? "2px" : ""
            }}
          />
          {errors.email && (
            <span style={{ color: "#e74c3c", fontSize: "0.875rem" }}>
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            name="password"
            placeholder="Buat password aman"
            value={formData.password}
            onChange={handleChange}
            style={{
              borderColor: errors.password ? "#e74c3c" : "",
              borderWidth: errors.password ? "2px" : ""
            }}
          />
          {errors.password && (
            <span style={{ color: "#e74c3c", fontSize: "0.875rem" }}>
              {errors.password}
            </span>
          )}
        </div>

        <div className="form-group">
          <label>Konfirmasi Password</label>
          <input 
            type="password" 
            name="confirmPassword"
            placeholder="Ulangi password"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={{
              borderColor: errors.confirmPassword ? "#e74c3c" : "",
              borderWidth: errors.confirmPassword ? "2px" : ""
            }}
          />
          {errors.confirmPassword && (
            <span style={{ color: "#e74c3c", fontSize: "0.875rem" }}>
              {errors.confirmPassword}
            </span>
          )}
        </div>

        <button 
          type="submit" 
          className="btn-submit"
          disabled={loading}
          style={{
            opacity: loading ? 0.7 : 1,
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Mendaftar..." : "Daftar"}
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: "1.5rem", color: "var(--text-gray)" }}>
        Sudah punya akun? <Link to="/login" style={{ color: "var(--primary-color)", fontWeight: "bold" }}>Login</Link>
      </p>
    </div>
  );
};

export default Register;