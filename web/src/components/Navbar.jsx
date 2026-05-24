import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const status = localStorage.getItem("isLoggedIn");
    return status === "true";
  });

  // Fungsi Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
    navigate("/login"); // Kembali ke halaman login
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">LSP Student</Link>
      </div>
      <div className="nav-links">
        {/* Jika sudah login, tampilkan Logout. Jika belum, tampilkan Login/Register */}
        {isLoggedIn ? (
          <button onClick={handleLogout} className="btn-logout" style={{ marginLeft: "10px", cursor: "pointer" }}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-register">
              Register
            </Link>
            {isLoggedIn && (
  <Link to="/profile" style={{ marginLeft: "1rem" }}>
    Profile
  </Link>
)}
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;