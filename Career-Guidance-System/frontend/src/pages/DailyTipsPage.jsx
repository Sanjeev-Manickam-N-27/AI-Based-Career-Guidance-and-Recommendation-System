import React, { useState, useEffect } from 'react';

const DailyTipsPage = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTips = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/daily-tips', { credentials: 'include' });
      const data = await res.json();
      if (res.ok) {
        setTips(data.tips || []);
      }
    } catch (error) {
      console.error('Failed to fetch tips', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTips();
  }, []);

  return (
    <div className="animate-fade-in">
      <div className="dashboard-header" style={{ textAlign: 'left', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Daily Tips</h1>
          <p style={{ fontSize: '1.1rem' }}>Personalized advice to accelerate your career growth.</p>
        </div>
        <button onClick={fetchTips} className="btn-secondary" disabled={loading}>
          <i className={`fa-solid fa-rotate ${loading ? 'fa-spin' : ''}`}></i> Refresh
        </button>
      </div>

      {loading ? (
        <div className="layout-loading"><div className="spinner"></div></div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {tips.map((tip, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ color: 'var(--accent-primary)', fontSize: '1.5rem' }}>
                  <i className="fa-solid fa-lightbulb"></i>
                </div>
                <p style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-primary)', lineHeight: '1.5' }}>
                  {tip}
                </p>
              </div>
            </div>
          ))}
          {tips.length === 0 && (
             <div className="empty-state">
                <i className="fa-solid fa-inbox"></i>
                <p>No tips available right now.</p>
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DailyTipsPage;
