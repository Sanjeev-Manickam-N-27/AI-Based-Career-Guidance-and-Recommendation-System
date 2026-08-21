import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import Login3DHero from '../components/Login3DHero';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { checkAuth } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
        credentials: 'include'
      });
      
      const data = await res.json();
      
      if (res.ok) {
        await checkAuth(); // Update global state
        if (data.role === 'student') {
          try {
            const checkRes = await fetch('http://localhost:5000/api/check-user-result', { credentials: 'include' });
            const checkData = await checkRes.json();
            if (checkData.hasResult) {
              navigate('/dashboard_student');
            } else {
              navigate('/test');
            }
          } catch (e) {
            navigate('/test');
          }
        } else {
          navigate('/dashboard_parent');
        }
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred during login');
    }
  };

  return (
    <>
      <Login3DHero />
      <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          className="auth-container glass-card"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ width: '100%', margin: '0' }}
        >
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Login to continue your career journey</p>
        </div>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email ID</label>
            <input 
              type="email" 
              placeholder="you@example.com"
              pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
              title="Enter a valid email address, such as you@example.com"
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="btn-primary full-width">
            Login <i className="fa-solid fa-arrow-right"></i>
          </button>
        </form>
        
        <div className="auth-footer">
          Don't have an account? <Link to="/register">Sign up here</Link>
        </div>
        </motion.div>
      </div>
    </>
  );
};

export default Login;
