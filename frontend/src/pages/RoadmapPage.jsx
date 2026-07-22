import React from 'react';
import { useOutletContext } from 'react-router-dom';

const RoadmapPage = () => {
  const { result } = useOutletContext();

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
        <i className="fa-solid fa-map-location-dot" style={{ color: 'var(--accent-primary)', marginRight: '10px' }}></i>
        Your Career Roadmap
      </h2>

      <div className="glass-card" style={{ padding: '2rem' }}>
        {result.roadmap && result.roadmap.length > 0 ? (
          <div className="roadmap-timeline">
            {result.roadmap.map((step, idx) => (
              <div key={idx} className="timeline-step">
                <div className="timeline-marker">{idx + 1}</div>
                <div className="timeline-content">
                  <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{step}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-secondary">No roadmap available for this career path.</p>
        )}
      </div>
    </div>
  );
};

export default RoadmapPage;
