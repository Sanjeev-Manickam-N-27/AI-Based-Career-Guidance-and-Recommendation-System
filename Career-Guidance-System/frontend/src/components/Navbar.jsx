import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:5000/api/logout', { method: 'POST', credentials: 'include' });
      setUser(null);
      navigate('/login');
    } catch (err) {
      console.error('Logout error', err);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <i className="fa-solid fa-compass"></i>
        <span>AI CareerGuide</span>
      </Link>
      
      <div className="nav-links">
        {user ? (
          <div className="user-profile">
            <span><i className="fa-regular fa-user"></i> {user.username}</span>
            <button onClick={handleLogout} className="btn-logout">
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </button>
          </div>
        ) : (
          <>
            <Link to="/login" className="btn-secondary">Login</Link>
            <Link to="/register" className="btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
