import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

// Data user dummy (untuk demo)
const users = [
  { email: "admin@lsp.com", password: "admin123", name: "Admin LSP", role: "admin" },
  { email: "murid@lsp.com", password: "murid123", name: "Murid", role: "murid" },
  { email: "guru@lsp.com", password: "guru123", name: "Pembimbing", role: "guru" },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Cek auth status saat app pertama load
  useEffect(() => {
    const checkAuth = () => {
      try {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        const userName = localStorage.getItem("userName");
        const userRole = localStorage.getItem("userRole");
        const userEmail = localStorage.getItem("userEmail"); // ✅ Ambil email dari storage

        if (isLoggedIn === "true" && userName) {
          setUser({
            name: userName,
            email: userEmail || `${userRole || "user"}@lsp.com`, // ✅ Prioritaskan email asli
            userRole: userRole || "user",
          });
        }
      } catch (error) {
        console.error("Error checking auth:", error);
        // Cleanup jika ada data corrupt
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("userName");
        localStorage.removeItem("userRole");
        localStorage.removeItem("userEmail");
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // ✅ Fungsi Login dengan validasi
  const login = (email, password) => {
    // Validasi input
    if (!email || !password) {
      return { success: false, error: "Email dan password harus diisi!" };
    }

    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userData = {
        name: foundUser.name,
        email: foundUser.email,
        userRole: foundUser.role,
      };
      
      // ✅ Simpan semua data user ke localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", foundUser.name);
      localStorage.setItem("userRole", foundUser.role);
      localStorage.setItem("userEmail", foundUser.email); // ✅ Simpan email
      
      setUser(userData); // ✅ Update state React
      
      return { success: true, user: userData };
    }
    
    return { success: false, error: "Email atau Password salah!" };
  };

  // ✅ Fungsi Logout
  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail"); // ✅ Hapus email juga
    setUser(null);
  };

  // ✅ Opsional: Fungsi Register (jika nanti dibutuhkan)
  const register = (name, email, password, role = "murid") => {
    if (!name || !email || !password) {
      return { success: false, error: "Semua field harus diisi!" };
    }
    
    // Cek apakah email sudah terdaftar
    if (users.find(u => u.email === email)) {
      return { success: false, error: "Email sudah terdaftar!" };
    }
    
    // Untuk demo: tambahkan ke array users (tidak persisten)
    const newUser = { name, email, password, role };
    users.push(newUser);
    
    return { success: true, message: "Registrasi berhasil! Silakan login." };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Custom hook dengan error handling
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};