import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { authApi } from '../api/authApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('enigma_token') || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const parseToken = (jwtToken) => {
    try {
      const decoded = jwtDecode(jwtToken);
      // Check token expiration
      if (decoded.exp && decoded.exp * 1000 < Date.now()) {
        localStorage.removeItem('enigma_token');
        return null;
      }
      return {
        username: decoded.sub,
        role: decoded.role || 'ROLE_USER',
      };
    } catch (e) {
      console.error('Failed to parse JWT token', e);
      localStorage.removeItem('enigma_token');
      return null;
    }
  };

  useEffect(() => {
    if (token) {
      const parsedUser = parseToken(token);
      if (parsedUser) {
        setUser(parsedUser);
      } else {
        setToken(null);
        setUser(null);
      }
    } else {
      setUser(null);
    }
    setLoading(false);
  }, [token]);

  const login = async (username, password) => {
    const res = await authApi.login(username, password);
    if (res.token) {
      localStorage.setItem('enigma_token', res.token);
      setToken(res.token);
      const parsedUser = parseToken(res.token);
      setUser(parsedUser);
      return parsedUser;
    }
    throw new Error('Authentication failed: No token received');
  };

  const register = async (username, password) => {
    const res = await authApi.register(username, password);
    // After registration, automatically log in
    return await login(username, password);
  };

  const loginWithToken = (jwtToken) => {
    localStorage.setItem('enigma_token', jwtToken);
    setToken(jwtToken);
    const parsedUser = parseToken(jwtToken);
    setUser(parsedUser);
    return parsedUser;
  };

  const logout = () => {
    localStorage.removeItem('enigma_token');
    setToken(null);
    setUser(null);
  };

  const value = {
    token,
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ROLE_ADMIN',
    loading,
    login,
    register,
    loginWithToken,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
