import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <div className="glass-card text-center animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '600px' }}>
        <i className="fa-solid fa-rocket fa-5x" style={{ color: 'var(--primary-color)', marginBottom: '2rem' }}></i>
        <h1 style={{ marginBottom: '1.5rem', fontSize: '2.5rem' }}>AI Career Guidance</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', color: 'rgba(255,255,255,0.8)' }}>
          Discover your perfect career path through the power of artificial intelligence. We analyze your skills, aptitude, and resume to provide a personalized roadmap.
        </p>
        <Link to="/login" className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>
          Start <i className="fa-solid fa-arrow-right" style={{ marginLeft: '10px' }}></i>
        </Link>
      </div>
    </div>
  );
};

export default Welcome;
