import React, { createContext, useContext, useState, useEffect } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());

  useEffect(() => {
  }, []);

  const register = (userData) => {
    const res = authService.register(userData);
    if (res.success) setUser(res.user);
    return res;
  };

  const login = (email, password) => {
    const res = authService.login(email, password);
    if (res.success) setUser(res.user);
    return res;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const updateUser = (updates) => {
    const res = authService.updateUser(updates);
    if (res.success) setUser(res.user);
    return res;
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
