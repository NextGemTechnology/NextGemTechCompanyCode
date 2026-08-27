import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS } from '../config/constants.js';
import { authService } from '../services/auth.service.js';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) || '');
  const [admin, setAdmin] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AUTH_ADMIN);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.AUTH_ADMIN);
    setToken('');
    setAdmin(null);
  }, []);

  const login = useCallback((jwtToken, adminData) => {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, jwtToken);
    if (adminData) {
      localStorage.setItem(STORAGE_KEYS.AUTH_ADMIN, JSON.stringify(adminData));
      setAdmin(adminData);
    }
    setToken(jwtToken);
  }, []);

  // Validate session on app launch
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    authService
      .getMe(token)
      .then((res) => {
        if (res.success && res.admin) {
          setAdmin(res.admin);
          localStorage.setItem(STORAGE_KEYS.AUTH_ADMIN, JSON.stringify(res.admin));
        } else {
          logout();
        }
      })
      .catch(() => {
        logout();
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token, logout]);

  return (
    <AuthContext.Provider
      value={{
        token,
        admin,
        isAuthenticated: !!token,
        loading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
