import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Login3DHero from '../components/Login3DHero';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        navigate('/login');
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('An error occurred during registration');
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
          <h2>Create Account</h2>
          <p>Join us to discover your ideal career path</p>
        </div>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>I am a...</label>
            <div className="role-selector">
              <label className="radio-card">
                <input 
                  type="radio" 
                  name="role" 
                  value="student" 
                  checked={role === 'student'} 
                  onChange={() => setRole('student')} 
                />
                <div className="radio-content">
                  <i className="fa-solid fa-user-graduate"></i>
                  <span>Student</span>
                </div>
              </label>
              
              <label className="radio-card">
                <input 
                  type="radio" 
                  name="role" 
                  value="parent" 
                  checked={role === 'parent'} 
                  onChange={() => setRole('parent')} 
                />
                <div className="radio-content">
                  <i className="fa-solid fa-users"></i>
                  <span>Parent</span>
                </div>
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Email ID</label>
            <input 
              type="email" 
              placeholder="you@example.com"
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
            Register <i className="fa-solid fa-user-plus"></i>
          </button>
        </form>
        
        <div className="auth-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
        </motion.div>
      </div>
    </>
  );
};

export default Register;
