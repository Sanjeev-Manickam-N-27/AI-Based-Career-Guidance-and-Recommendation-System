import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import CareerSimulation from '../components/CareerSimulation';
import { getCourseLink } from '../utils/courseLinks';

const Result = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/result/${id}`, {
          credentials: 'include'
        });
        const data = await res.json();
        
        if (res.ok) {
          setResult(data.result);
        } else {
          setError(data.error || 'Failed to fetch result');
        }
      } catch (err) {
        setError('Error fetching result');
      } finally {
        setLoading(false);
      }
    };
    
    fetchResult();
  }, [id]);

  if (loading) return <div className="container text-center mt-2">Loading...</div>;
  if (error) return <div className="container text-center mt-2 alert alert-error">{error}</div>;
  if (!result) return null;

  return (
    <div className="container">
      <div className="glass-card result-main">
        <div className="icon-wrapper">
          <i className="fa-solid fa-trophy"></i>
        </div>
        <p>Your Predicted Career Path</p>
        <h1>{result.predicted_career}</h1>
        
        <div className="match-container">
          <div className="progress-bar-container large">
            <div className="progress-bar" style={{ width: `${result.match_percentage}%` }}></div>
          </div>
          <p><strong>{result.match_percentage}% Match</strong> based on your skills and quiz.</p>
        </div>
      </div>

      <div className="result-details">
        <div className="glass-card detail-card">
          <h3><i className="fa-solid fa-check-circle" style={{ color: '#4ade80' }}></i> Your Skills</h3>
          <p>Skills you currently possess from test and resume:</p>
          <ul className="skill-tags">
            {result.selected_skills.map(skill => (
              <li key={skill} className="tag tag-blue">{skill}</li>
            ))}
          </ul>
        </div>
        
        <div className="glass-card detail-card">
          <h3><i className="fa-solid fa-arrow-trend-up" style={{ color: '#f87171' }}></i> Skill Gap</h3>
          <p>Skills you need to learn for this career:</p>
          {result.skill_gap.length === 0 ? (
            <p style={{ color: '#4ade80', fontWeight: 500 }}>You have all the core skills!</p>
          ) : (
            <ul className="skill-tags">
              {result.skill_gap.map(skill => (
                <li key={skill} className="tag tag-red">{skill}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="glass-card mt-2" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
          <i className="fa-solid fa-map-location-dot"></i> Your Career Roadmap
        </h2>
        
        <div className="roadmap-timeline">
          {result.roadmap.map((step, idx) => (
            <div key={idx} className="timeline-step">
              <div className="timeline-marker">{idx + 1}</div>
              <div className="timeline-content">
                <p>{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card mt-2" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
          <i className="fa-solid fa-graduation-cap"></i> Recommended Courses
        </h2>
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {result.courses && result.courses.map((course, idx) => (
            <li key={idx} style={{ padding: '0.5rem 0', display: 'flex', alignItems: 'center' }}>
              <i className="fa-solid fa-play" style={{ color: 'var(--primary-color)', marginRight: '10px' }}></i>
              <a href={getCourseLink(course)} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                {course}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {result.twin && (
        <div className="glass-card mt-2 animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem', border: '1px solid var(--primary-color)' }}>
          <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fa-solid fa-user-astronaut" style={{ color: 'var(--primary-color)' }}></i> AI Career Twin
          </h2>
          <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--text-color)' }}>
            "In 5 years, you could be working as a {result.twin.title}..."
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Estimated Salary</h3>
              <p><i className="fa-solid fa-indian-rupee" style={{ marginRight: '0.5rem', color: 'var(--primary-color)' }}></i>{result.twin.salary_range}</p>
            </div>
            <div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Career Growth</h3>
              <p>{result.twin.growth_path}</p>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Daily Tasks</h3>
              <p>{result.twin.daily_tasks}</p>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Skills You Will Gain</h3>
              <ul className="skill-tags" style={{ marginTop: '0.5rem' }}>
                {result.twin.skills_gained && result.twin.skills_gained.map(skill => (
                  <li key={skill} className="tag tag-blue">{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {result.mentors && result.mentors.length > 0 && (
        <div className="glass-card mt-2 animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fa-solid fa-users" style={{ color: '#fbbf24' }}></i> Recommended Mentors & Role Models
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {result.mentors.map((mentor, idx) => (
              <div key={idx} className="glass-card detail-card" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
                <h3 style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '0.2rem' }}>{mentor.name}</h3>
                <p style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.6)', marginBottom: '1rem', fontSize: '0.9rem' }}>{mentor.role}</p>
                
                <div style={{ marginBottom: '0.8rem' }}>
                  <strong style={{ color: 'var(--text-color)' }}>Achievements: </strong>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>{mentor.achievements}</span>
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <strong style={{ color: 'var(--text-color)' }}>Why Relevant: </strong>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>{mentor.relevance}</span>
                </div>
                
                <div style={{ padding: '1rem', background: 'rgba(251, 191, 36, 0.1)', borderLeft: '3px solid #fbbf24', borderRadius: '4px' }}>
                  <i className="fa-solid fa-quote-left" style={{ color: '#fbbf24', opacity: 0.5, marginRight: '8px' }}></i>
                  <span style={{ fontStyle: 'italic', fontSize: '0.95rem' }}>{mentor.advice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <CareerSimulation simulation={result.simulation} />

      <div className="text-center" style={{ marginBottom: '4rem' }}>
        <Link to="/dashboard_student" className="btn-secondary">
          <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Result;
