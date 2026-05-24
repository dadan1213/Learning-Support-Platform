import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);
const USER_KEY = 'lsp_user';

function storedUser() {
  try {
    return localStorage.getItem('token') && JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storedUser);

  const saveSession = useCallback((token, nextUser) => {
    localStorage.setItem('token', token);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const login = useCallback(async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    saveSession(response.data.token, response.data.user);
    return response.data.user;
  }, [saveSession]);

  const register = useCallback(async (name, email, password) => {
    await api.post('/auth/register', { name, email, password });
  }, []);

  const completeGitHubLogin = useCallback(async code => {
    const response = await api.post('/auth/github/callback', { code });
    saveSession(response.data.token, response.data.user);
    return response.data.user;
  }, [saveSession]);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem('github_oauth_state');
    setUser(null);
  }, []);

  const value = useMemo(() => ({
    user, loading: false, login, register, completeGitHubLogin, logout
  }), [completeGitHubLogin, login, logout, register, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
