import React, { useState } from 'react';
// --- 5. Import the new LogoIcon ---
import { LogoIcon } from '../components/icons';
// --- 1. Import toast ---
import toast from 'react-hot-toast';

// This component is the entire Login/Register page
const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // --- 2. We no longer need the 'error' or 'message' state ---
  // const [error, setError] = useState('');
  // const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // --- 3. Clear any existing toasts ---
    toast.dismiss();
    setIsLoading(true);
    
    const url = isLogin ? '/api/auth/login' : '/api/auth/register';
    const body = isLogin 
      ? JSON.stringify({ email, password })
      : JSON.stringify({ username, email, password });
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
      });
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      if (isLogin) {
        // Pass token and username up to the auth context
        toast.success(`Welcome back, ${data.username}!`);
        onLogin(data.token, data.username);
      } else {
        // --- 4. Use toast for success message ---
        toast.success('Registration successful! Please login.');
        setIsLogin(true);
        setUsername('');
        setEmail('');
        setPassword('');
      }
    } catch (err) {
      // --- 5. Use toast for error message ---
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="auth-logo">
          {/* --- 6. Use the new LogoIcon --- */}
          <LogoIcon />
        </div>
        <h2>{isLogin ? 'Sign In' : 'Sign Up'}</h2>
        <form onSubmit={handleSubmit}>
          {/* --- 6. Remove error and message divs --- */}
          
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                className="form-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="button" className="button-link" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Need an account? Sign Up' : 'Have an account? Sign In'}
            </button>
            <button type="submit" className="button-primary" disabled={isLoading}>
              {isLoading ? 'Loading...' : (isLogin ? 'Sign In' : 'Sign Up')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;