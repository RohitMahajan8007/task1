import { createContext, useState, useEffect } from 'react';
import authService from '../services/auth.service';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  const loginUser = async (email, password) => {
    const data = await authService.login(email, password);
    setToken(data.token);
    return data;
  };

  const registerUser = async (email, password) => {
    return await authService.register(email, password);
  };

  const logoutUser = () => {
    authService.logout();
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, loginUser, registerUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};
