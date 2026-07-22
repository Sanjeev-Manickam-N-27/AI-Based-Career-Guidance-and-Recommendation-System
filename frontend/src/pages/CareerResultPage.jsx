import React, { useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import CareerOrbit3D from '../components/CareerOrbit3D';
import SkillMap3D from '../components/SkillMap3D';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const CareerResultPage = () => {
  const { result } = useOutletContext();

  const getRiskColor = (type, value) => {
    const val = value.toLowerCase();
    if (type === 'demand' || type === 'stability') {
      if (val.includes('high')) return '#22c55e'; // Green
      if (val.includes('moderate')) return '#eab308'; // Yellow
      return '#ef4444'; // Red
    }
    if (type === 'automation') {
      if (val.includes('high')) return '#ef4444'; // Red (High risk is bad)
      if (val.includes('moderate')) return '#eab308'; // Yellow
      return '#22c55e'; // Green (Low risk is good)
    }
    if (type === 'growth') {
      const pct = parseInt(val.replace('%', ''));
      if (pct >= 25) return '#22c55e';
      if (pct >= 15) return '#eab308';
      return '#ef4444';
    }
    return 'var(--text-secondary)';
  };

  const skillsData = useMemo(() => {
    if (!result) return [];
    const skills = [];
    result.selected_skills?.forEach(s => skills.push({ label: s, strength: Math.floor(Math.random() * 20) + 80 }));
    result.skill_gap?.forEach(s => skills.push({ label: s, strength: Math.floor(Math.random() * 20) + 20 }));
    return skills;
  }, [result]);

  const radarData = result?.career_risk ? {
    labels: ['Job Demand', 'Automation Risk', 'Future Growth', 'Industry Stability'],
    datasets: [
      {
        label: 'Career Profile Score (0-100)',
        data: result.career_risk.scores,
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(99, 102, 241, 1)',
      },
    ],
  } : null;

  return (
    <div className="animate-fade-in" style={{ position: 'relative', zIndex: 1 }}>
      <h2 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
        <i className="fa-solid fa-user-astronaut" style={{ color: 'var(--accent-primary)', marginRight: '10px' }}></i>
        AI Career Twin
      </h2>

      <CareerOrbit3D careerName={result.predicted_career} />

      {result.twin ? (
        <div className="glass-card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
          <p style={{ fontStyle: 'italic', marginBottom: '2rem', color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
            "In 5 years, you could be working as a <strong style={{ color: 'var(--text-primary)' }}>{result.twin.title}</strong>..."
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--success)' }}>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>Estimated Salary</h4>
              <p style={{ fontSize: '1.5rem', fontWeight: '600' }}><i className="fa-solid fa-indian-rupee" style={{ marginRight: '0.5rem', color: 'var(--success)' }}></i>{result.twin.salary_range}</p>
            </div>
            
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-primary)' }}>
              <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>Career Growth</h4>
              <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>{result.twin.growth_path}</p>
            </div>
            
            <div style={{ gridColumn: '1 / -1', background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px' }}>
              <h4 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Daily Tasks</h4>
              <p style={{ lineHeight: '1.8' }}>{result.twin.daily_tasks}</p>
            </div>
            
            <div style={{ gridColumn: '1 / -1', background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px' }}>
              <h4 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Skills You Will Gain</h4>
              <ul className="skill-tags">
                {result.twin.skills_gained.map(skill => (
                  <li key={skill} className="tag tag-blue">{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-card text-center" style={{ padding: '3rem', marginBottom: '2rem' }}>
          <p>No twin data available for this role yet.</p>
        </div>
      )}

      {/* 3D Skill Map */}
      <h3 style={{ marginTop: '2rem', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
        <i className="fa-solid fa-network-wired" style={{ color: 'var(--accent-primary)', marginRight: '10px' }}></i>
        Interactive Skill Map
      </h3>
      <SkillMap3D skillsData={skillsData} />

      {/* Career Risk and Stability Analyzer */}
      {result.career_risk && (
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
            <i className="fa-solid fa-shield-halved" style={{ color: 'var(--accent-secondary)', marginRight: '10px' }}></i> 
            Career Risk & Stability Analyzer
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <i className="fa-solid fa-arrow-trend-up" style={{ fontSize: '2rem', marginBottom: '1rem', color: getRiskColor('demand', result.career_risk.demand_level) }}></i>
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Job Demand</h4>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: getRiskColor('demand', result.career_risk.demand_level) }}>
                  {result.career_risk.demand_level}
                </span>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <i className="fa-solid fa-robot" style={{ fontSize: '2rem', marginBottom: '1rem', color: getRiskColor('automation', result.career_risk.automation_risk) }}></i>
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Automation Risk</h4>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: getRiskColor('automation', result.career_risk.automation_risk) }}>
                  {result.career_risk.automation_risk}
                </span>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <i className="fa-solid fa-seedling" style={{ fontSize: '2rem', marginBottom: '1rem', color: getRiskColor('growth', result.career_risk.future_growth) }}></i>
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Future Growth</h4>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: getRiskColor('growth', result.career_risk.future_growth) }}>
                  {result.career_risk.future_growth}
                </span>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <i className="fa-solid fa-building-columns" style={{ fontSize: '2rem', marginBottom: '1rem', color: getRiskColor('stability', result.career_risk.industry_stability) }}></i>
                <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Industry Stability</h4>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: getRiskColor('stability', result.career_risk.industry_stability) }}>
                  {result.career_risk.industry_stability}
                </span>
              </div>
            </div>

            {/* Radar Chart */}
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Stability Profile</h4>
              <div style={{ width: '80%', maxWidth: '300px' }}>
                <Radar 
                  data={radarData} 
                  options={{ 
                    scales: { 
                      r: { 
                        min: 0, 
                        max: 100, 
                        ticks: { display: false },
                        grid: { color: 'rgba(255,255,255,0.1)' },
                        angleLines: { color: 'rgba(255,255,255,0.1)' },
                        pointLabels: { color: 'rgba(255,255,255,0.7)', font: { size: 12 } }
                      } 
                    },
                    plugins: { legend: { display: false } }
                  }} 
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recommended Mentors Section */}
      {result.mentors && result.mentors.length > 0 && (
        <div className="mt-2">
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>
            <i className="fa-solid fa-users" style={{ color: '#fbbf24', marginRight: '10px' }}></i> 
            Recommended Mentors
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {result.mentors.map((mentor, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <h4 style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '0.2rem' }}>{mentor.name}</h4>
                <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>{mentor.role}</p>
                
                <div style={{ marginBottom: '1rem', flex: 1 }}>
                  <p style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}><strong style={{ color: 'var(--text-primary)' }}>Why Relevant: </strong> <span style={{ color: 'var(--text-secondary)' }}>{mentor.relevance}</span></p>
                  <p style={{ fontSize: '0.95rem' }}><strong style={{ color: 'var(--text-primary)' }}>Achievements: </strong> <span style={{ color: 'var(--text-secondary)' }}>{mentor.achievements}</span></p>
                </div>
                
                <div style={{ padding: '1rem', background: 'rgba(251, 191, 36, 0.1)', borderLeft: '3px solid #fbbf24', borderRadius: '4px', marginTop: 'auto' }}>
                  <i className="fa-solid fa-quote-left" style={{ color: '#fbbf24', opacity: 0.5, marginRight: '8px' }}></i>
                  <span style={{ fontStyle: 'italic', fontSize: '0.95rem' }}>{mentor.advice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerResultPage;
