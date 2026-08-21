import React from 'react';
import { useOutletContext } from 'react-router-dom';

const SkillGapPage = () => {
  const { result } = useOutletContext();

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
        <i className="fa-solid fa-arrow-trend-up" style={{ color: 'var(--accent-primary)', marginRight: '10px' }}></i>
        Skill Gap Analysis
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-card" style={{ padding: '2rem', borderTop: '4px solid var(--success)' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fa-solid fa-check-circle" style={{ color: 'var(--success)' }}></i> 
            Skills You Have
          </h3>
          {result.selected_skills && result.selected_skills.length > 0 ? (
            <ul className="skill-tags">
              {result.selected_skills.map(skill => (
                <li key={skill} className="tag tag-blue" style={{ fontSize: '1rem', padding: '0.6rem 1.2rem' }}>{skill}</li>
              ))}
            </ul>
          ) : (
            <p className="text-secondary">No skills identified yet.</p>
          )}
        </div>

        <div className="glass-card" style={{ padding: '2rem', borderTop: '4px solid var(--error)' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--error)' }}></i> 
            Skills You Need
          </h3>
          {result.skill_gap && result.skill_gap.length > 0 ? (
            <ul className="skill-tags">
              {result.skill_gap.map(skill => (
                <li key={skill} className="tag tag-red" style={{ fontSize: '1rem', padding: '0.6rem 1.2rem' }}>{skill}</li>
              ))}
            </ul>
          ) : (
            <div style={{ padding: '1rem', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '8px', color: 'var(--success)' }}>
              <i className="fa-solid fa-party-horn"></i> You have all the core skills required for this role!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillGapPage;
