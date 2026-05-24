import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  console.log("🔍 ProtectedRoute - Loading:", loading);
  console.log("🔍 ProtectedRoute - User:", user);
  console.log("🔍 ProtectedRoute - Location:", location.pathname);

  if (loading) {
    console.log("⏳ Masih loading...");
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        fontSize: '1.2rem',
        color: '#6B7280'
      }}>
        Loading...
      </div>
    );
  }

  if (!user) {
    console.log("❌ User tidak ada, redirect ke login");
    console.log("🔍 LocalStorage isLoggedIn:", localStorage.getItem("isLoggedIn"));
    console.log("🔍 LocalStorage userName:", localStorage.getItem("userName"));
    return <Navigate to="/login" state={{ from: location, message: 'Silakan login terlebih dahulu' }} replace />;
  }

  console.log("✅ User ada, render children");
  return children;
};

export default ProtectedRoute;