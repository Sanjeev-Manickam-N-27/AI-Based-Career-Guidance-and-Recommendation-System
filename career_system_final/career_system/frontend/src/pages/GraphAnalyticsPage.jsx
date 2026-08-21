import React, { useMemo } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const GraphAnalyticsPage = () => {
  const { result } = useOutletContext();
  const navigate = useNavigate();

  const handleRetake = async () => {
    try {
      await fetch('http://localhost:5000/api/reset-result', {
        method: 'POST',
        credentials: 'include'
      });
      navigate('/test');
    } catch (err) {
      console.error('Failed to reset results', err);
      navigate('/test');
    }
  };

  // Process data for Career Match Graph (Bar Chart)
  const barData = useMemo(() => {
    const labels = result?.all_matches?.map(m => m.career) || [];
    const data = result?.all_matches?.map(m => m.match) || [];
    return {
      labels,
      datasets: [
        {
          label: 'Match Percentage',
          data,
          backgroundColor: 'rgba(99, 102, 241, 0.6)',
          borderColor: 'rgba(99, 102, 241, 1)',
          borderWidth: 1,
        },
      ],
    };
  }, [result]);

  // Process data for Skill Gap Chart (Pie Chart)
  const pieData = useMemo(() => {
    const known = result?.selected_skills?.length || 0;
    const missing = result?.skill_gap?.length || 0;
    return {
      labels: ['Known Skills', 'Missing Skills'],
      datasets: [
        {
          data: [known, missing],
          backgroundColor: ['rgba(34, 197, 94, 0.6)', 'rgba(239, 68, 68, 0.6)'],
          borderColor: ['rgba(34, 197, 94, 1)', 'rgba(239, 68, 68, 1)'],
          borderWidth: 1,
        },
      ],
    };
  }, [result]);

  // Process data for Progress Graph (Line Chart)
  const lineData = useMemo(() => {
    const history = result?.history || [];
    const labels = history.map(h => new Date(h.timestamp).toLocaleDateString());
    const data = history.map(h => h.match_percentage);
    return {
      labels,
      datasets: [
        {
          label: 'Match Percentage Over Time',
          data,
          borderColor: 'rgba(168, 85, 247, 1)',
          backgroundColor: 'rgba(168, 85, 247, 0.2)',
          fill: true,
          tension: 0.4,
        },
      ],
    };
  }, [result]);

  const history = result?.history || [];
  
  const evolutionData = useMemo(() => {
    if (history.length < 2) return null;
    
    const first = history[0];
    const latest = history[history.length - 1];
    const previous = history[history.length - 2];
    
    const improvement = latest.match_percentage - first.match_percentage;
    
    const prevSkills = previous.selected_skills || [];
    const currentSkills = latest.selected_skills || [];
    
    const newlyAcquired = currentSkills.filter(s => !prevSkills.includes(s));
    
    const careerChanges = [];
    history.forEach((h, i) => {
      if (i === 0 || h.predicted_career !== history[i-1].predicted_career) {
        careerChanges.push(h.predicted_career);
      }
    });

    return {
      improvement,
      newlyAcquired,
      careerChanges
    };
  }, [history]);

  return (
    <div className="animate-fade-in">
      <div className="dashboard-header" style={{ textAlign: 'left', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Graph Analytics</h1>
          <p style={{ fontSize: '1.1rem' }}>Visualize your career progression and skill gaps.</p>
        </div>
        <button onClick={handleRetake} className="btn-primary">
          Update Skills <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Skill Evolution Tracker */}
        {evolutionData && (
          <div className="glass-card" style={{ padding: '2rem', borderLeft: '4px solid var(--accent-primary)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>
              <i className="fa-solid fa-ranking-star" style={{ color: 'var(--accent-primary)', marginRight: '10px' }}></i>
              Skill Evolution Tracker
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
              <div>
                <p className="text-secondary" style={{ marginBottom: '0.5rem' }}>Overall Improvement</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 'bold', color: evolutionData.improvement >= 0 ? 'var(--success)' : 'var(--error)' }}>
                    {evolutionData.improvement > 0 ? '+' : ''}{evolutionData.improvement}%
                  </span>
                  <span className="text-secondary" style={{ fontSize: '0.9rem' }}>since first assessment</span>
                </div>
              </div>
              
              <div>
                <p className="text-secondary" style={{ marginBottom: '0.5rem' }}>Recently Acquired Skills</p>
                {evolutionData.newlyAcquired.length > 0 ? (
                  <div className="skill-tags">
                    {evolutionData.newlyAcquired.map(s => <span key={s} className="tag tag-blue">{s}</span>)}
                  </div>
                ) : (
                  <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>No new skills since last update.</p>
                )}
              </div>

              <div>
                <p className="text-secondary" style={{ marginBottom: '0.5rem' }}>Career Path Evolution</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                  {evolutionData.careerChanges.map((career, idx) => (
                    <React.Fragment key={idx}>
                      <span style={{ fontWeight: '500', color: idx === evolutionData.careerChanges.length - 1 ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
                        {career}
                      </span>
                      {idx < evolutionData.careerChanges.length - 1 && <i className="fa-solid fa-arrow-right text-secondary" style={{ fontSize: '0.8rem' }}></i>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Career Match Analysis</h3>
            {result?.all_matches ? (
              <Bar data={barData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
            ) : (
              <p className="text-secondary text-center">Data not available.</p>
            )}
          </div>
          
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Current Skill Gap</h3>
            <div style={{ width: '70%', maxWidth: '300px' }}>
              <Pie data={pieData} options={{ responsive: true }} />
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Your Progress History</h3>
          {result?.history && result.history.length > 0 ? (
             <Line data={lineData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
          ) : (
             <p className="text-secondary text-center">Not enough history to show progress. Keep updating your skills!</p>
          )}
        </div>

      </div>
    </div>
  );
};

export default GraphAnalyticsPage;
