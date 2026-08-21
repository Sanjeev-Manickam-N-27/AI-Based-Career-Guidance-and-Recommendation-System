import React, { useState, useEffect, useMemo } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import Dashboard3D from '../components/Dashboard3D';
import LiveInsights from '../components/LiveInsights';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DashboardOverview = () => {
  const { result, user } = useOutletContext();
  const [projects, setProjects] = useState([]);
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

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/get-projects', { credentials: 'include' });
        const data = await res.json();
        if (res.ok) {
          setProjects(data.projects || []);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchProjects();
  }, []);

  const totalExtractedSkills = useMemo(() => {
    const skills = new Set();
    projects.forEach(p => {
      p.extracted_skills?.forEach(s => skills.add(s));
    });
    return skills.size;
  }, [projects]);

  const barData = useMemo(() => {
    const skillCounts = {};
    projects.forEach(p => {
      p.extracted_skills?.forEach(s => {
        skillCounts[s] = (skillCounts[s] || 0) + 1;
      });
    });
    
    const sortedSkills = Object.entries(skillCounts).sort((a, b) => b[1] - a[1]);
    const labels = sortedSkills.map(s => s[0]);
    const data = sortedSkills.map(s => s[1]);
    
    return {
      labels,
      datasets: [
        {
          label: 'Number of Projects',
          data,
          backgroundColor: 'rgba(56, 189, 248, 0.6)',
          borderColor: 'rgba(56, 189, 248, 1)',
          borderWidth: 1,
        }
      ]
    };
  }, [projects]);

  return (
    <>
    <Dashboard3D />
    <div className="animate-fade-in" style={{ position: 'relative', zIndex: 1 }}>
      <div className="dashboard-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome back, {user.username}!</h1>
        <p style={{ fontSize: '1.1rem' }}>Here is a quick overview of your career profile.</p>
        <button onClick={handleRetake} className="btn-primary mt-2">
          Retake Assessment <i className="fa-solid fa-rotate-right"></i>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-card result-card" style={{ padding: '2rem' }}>
          <div className="icon-wrapper" style={{ margin: '0 0 1.5rem 0', width: '60px', height: '60px', fontSize: '1.5rem' }}>
            <i className="fa-solid fa-trophy"></i>
          </div>
          <p className="text-secondary" style={{ marginBottom: '0.5rem' }}>Predicted Career Path</p>
          <h2 style={{ color: 'var(--accent-primary)', fontSize: '2rem', marginBottom: '1.5rem' }}>
            {result.predicted_career}
          </h2>
          
          <div className="match-score">
            <div className="progress-bar-container large">
              <div className="progress-bar" style={{ width: `${result.match_percentage}%` }}></div>
            </div>
            <span style={{ fontWeight: '500' }}>{result.match_percentage}% Skill Match</span>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h3 style={{ marginBottom: '1.5rem' }}><i className="fa-solid fa-chart-pie" style={{ color: '#fbbf24' }}></i> Quick Stats</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
            <span className="text-secondary">Skills Mastered</span>
            <span style={{ fontWeight: '600' }}>{result.selected_skills.length}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
            <span className="text-secondary">Skills to Learn</span>
            <span style={{ fontWeight: '600', color: '#f87171' }}>{result.skill_gap.length}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
            <span className="text-secondary">Assessment Date</span>
            <span style={{ fontWeight: '600' }}>{new Date(result.timestamp).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Project Insights Section */}
      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>Project Insights</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
             <h3 style={{ marginBottom: '1.5rem' }}><i className="fa-solid fa-folder-open" style={{ color: 'var(--accent-primary)' }}></i> Portfolio Summary</h3>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
              <span className="text-secondary">Total Projects</span>
              <span style={{ fontWeight: '600' }}>{projects.length}</span>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
              <span className="text-secondary">Unique Skills Extracted</span>
              <span style={{ fontWeight: '600', color: 'var(--accent-primary)' }}>{totalExtractedSkills}</span>
             </div>
          </div>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
             <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Top Skills from Projects</h3>
             {projects.length > 0 && totalExtractedSkills > 0 ? (
               <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { ticks: { stepSize: 1 } } } }} />
             ) : (
               <div className="empty-state text-secondary" style={{ padding: '2rem', textAlign: 'center' }}>
                 No skills extracted yet. Add some projects to see your graph!
               </div>
             )}
          </div>
        </div>
      </div>

      <LiveInsights career={result.predicted_career} />

    </div>
    </>
  );
};

export default DashboardOverview;
