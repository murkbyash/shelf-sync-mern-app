import React from 'react';
import { useAuth, AuthProvider } from './hooks/useAuth';
import AuthPage from './pages/AuthPage';
import Bookstore from './pages/BookStore';
import { Spinner } from './components/Spinner';
// --- 1. Import Toaster ---
import { Toaster } from 'react-hot-toast';

// This component decides which page to show
const AppContent = () => {
  const { token, username, isLoading, handleLogin, handleLogout } = useAuth();

  if (isLoading) {
    return <Spinner />; // Show a loading spinner while checking auth
  }

  if (!token || !username) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return <Bookstore token={token} username={username} onLogout={handleLogout} />;
};

// This is the main App component
const App = () => {
  return (
    <AuthProvider>
      {/* --- 2. Add Toaster component here --- */}
      <Toaster 
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
      <AppContent />
    </AuthProvider>
  );
};

export default App;