import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';

const ProfilePage = () => {
  const { user, result } = useOutletContext();
  const [isEditing, setIsEditing] = useState(false);
  
  return (
    <div className="animate-fade-in">
      <div className="dashboard-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>User Profile</h1>
        <p style={{ fontSize: '1.1rem' }}>Manage your personal information and skills.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {/* User Info Card */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="icon-wrapper" style={{ margin: 0, width: '80px', height: '80px', fontSize: '2rem' }}>
              <i className="fa-solid fa-user"></i>
            </div>
            <div>
              <h2 style={{ marginBottom: '0.2rem' }}>{user.username}</h2>
              <span className="tag tag-blue" style={{ textTransform: 'capitalize' }}>{user.role} Account</span>
            </div>
          </div>
          
          <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1.5rem' }}>
            <div style={{ marginBottom: '1rem' }}>
              <label>Username</label>
              <input type="text" value={user.username} readOnly disabled className="form-input" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--card-border)', color: 'var(--text-secondary)' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Role</label>
              <input type="text" value={user.role} readOnly disabled className="form-input" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--card-border)', color: 'var(--text-secondary)' }} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Current Target Career</label>
              <input type="text" value={result ? result.predicted_career : 'Not assessed yet'} readOnly disabled className="form-input" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--card-border)', color: 'var(--text-secondary)' }} />
            </div>
          </div>
        </div>

        {/* Skills Card */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0 }}><i className="fa-solid fa-code" style={{ color: '#818cf8', marginRight: '0.5rem' }}></i> Your Skills</h3>
            <button 
              className="btn-secondary" 
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}
              onClick={() => setIsEditing(!isEditing)}
            >
              <i className={`fa-solid ${isEditing ? 'fa-check' : 'fa-pen'}`}></i> {isEditing ? 'Save' : 'Edit'}
            </button>
          </div>
          
          <p className="text-secondary" style={{ marginBottom: '1.5rem' }}>
            These are the skills you indicated during your last assessment. 
            {isEditing && <span style={{ color: 'var(--accent-primary)', display: 'block', marginTop: '0.5rem' }}>To fully update your career trajectory, please retake the assessment from the dashboard.</span>}
          </p>

          {result && result.selected_skills && result.selected_skills.length > 0 ? (
            <div className="skill-tags" style={{ gap: '0.8rem' }}>
              {result.selected_skills.map((skill, index) => (
                <span key={index} className="tag tag-blue" style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>
                  <i className="fa-solid fa-check" style={{ marginRight: '0.4rem' }}></i> {skill}
                </span>
              ))}
              {isEditing && (
                 <span className="tag" style={{ padding: '0.5rem 1rem', fontSize: '1rem', border: '1px dashed var(--card-border)', cursor: 'pointer' }}>
                   <i className="fa-solid fa-plus"></i> Add Skill
                 </span>
              )}
            </div>
          ) : (
            <div className="empty-state" style={{ padding: '1.5rem' }}>
              <i className="fa-solid fa-book-open" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}></i>
              <p>No skills recorded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
