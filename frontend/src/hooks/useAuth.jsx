import React, { useState, useContext, createContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('bookstore_token'));
  const [username, setUsername] = useState(localStorage.getItem('bookstore_username'));
  const [isLoading, setIsLoading] = useState(true); // Check auth on load

  useEffect(() => {
    // Check local storage on initial app load
    const storedToken = localStorage.getItem('bookstore_token');
    const storedUsername = localStorage.getItem('bookstore_username');
    
    if (storedToken && storedUsername) {
      setToken(storedToken);
      setUsername(storedUsername);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (newToken, newUsername) => {
    localStorage.setItem('bookstore_token', newToken);
    localStorage.setItem('bookstore_username', newUsername);
    setToken(newToken);
    setUsername(newUsername);
  };

  const handleLogout = () => {
    localStorage.removeItem('bookstore_token');
    localStorage.removeItem('bookstore_email'); // Also remove email if it's there
    localStorage.removeItem('bookstore_username');
    setToken(null);
    setUsername(null);
  };

  const value = {
    token,
    username,
    isLoading,
    handleLogin,
    handleLogout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};