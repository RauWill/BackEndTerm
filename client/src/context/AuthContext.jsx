import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as authApi from '../services/auth.api';
import { extractError } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { localStorage.clear(); }
    }
    setLoading(false);
  }, []);

  const persist = (userData, access, refresh) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
  };

  const register = async (data) => {
    const res = await authApi.register(data);
    const { user: u, accessToken, refreshToken } = res.data.data;
    persist(u, accessToken, refreshToken);
    return u;
  };

  const login = async (data) => {
    const res = await authApi.login(data);
    const { user: u, accessToken, refreshToken } = res.data.data;
    persist(u, accessToken, refreshToken);
    return u;
  };

  const logout = async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    try { await authApi.logout(refreshToken); } catch {}
    setUser(null);
    localStorage.clear();
  };

  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      localStorage.setItem('user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isParent = user?.role === 'PARENT';
  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateUser, isParent, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
