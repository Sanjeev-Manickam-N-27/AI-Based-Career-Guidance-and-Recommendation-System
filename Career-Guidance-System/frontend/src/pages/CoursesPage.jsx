import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { getCourseLink } from '../utils/courseLinks';

const CoursesPage = () => {
  const { result } = useOutletContext();

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
        <i className="fa-solid fa-graduation-cap" style={{ color: 'var(--accent-primary)', marginRight: '10px' }}></i>
        Recommended Courses
      </h2>

      <div className="glass-card" style={{ padding: '2rem' }}>
        {result.courses && result.courses.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {result.courses.map((course, idx) => (
              <a
                key={idx}
                href={getCourseLink(course)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', display: 'block' }}
              >
                <div style={{ 
                  background: 'rgba(0,0,0,0.2)', 
                  padding: '1.5rem', 
                  borderRadius: '12px',
                  border: '1px solid var(--card-border)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  transition: 'transform 0.2s',
                  cursor: 'pointer'
                }} className="course-card">
                  <div style={{ 
                    background: 'var(--accent-gradient)', 
                    width: '40px', height: '40px', 
                    borderRadius: '8px', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <i className="fa-solid fa-play" style={{ color: 'white' }}></i>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{course}</h4>
                    <p style={{ color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: '500' }}>Start Learning →</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-center text-secondary">No courses recommended at this time.</p>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
