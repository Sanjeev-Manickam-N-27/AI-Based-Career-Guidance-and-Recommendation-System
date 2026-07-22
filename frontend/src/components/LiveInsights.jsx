import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const LiveInsights = ({ career }) => {
    const [insights, setInsights] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:5000/api/market-insights?career=${career}`)
            .then(res => res.json())
            .then(data => setInsights(data))
            .catch(console.error);
    }, [career]);

    if (!insights) return <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>Loading Market Insights...</div>;

    const barData = {
        labels: insights.trending_skills.map(s => s.name),
        datasets: [{
            label: 'Demand Score',
            data: insights.trending_skills.map(s => s.demand),
            backgroundColor: 'rgba(139, 92, 246, 0.7)',
            borderColor: '#8B5CF6',
            borderWidth: 1,
            borderRadius: 4
        }]
    };

    return (
        <div className="glass-card" style={{ padding: '1.5rem', marginTop: '2rem', zIndex: 1, position: 'relative' }}>
            <h3 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <i className="fa-solid fa-chart-line" style={{ color: '#8B5CF6' }}></i> Live Industry Insights
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Market Demand</div>
                    <div style={{ fontSize: '2rem', color: '#3B82F6', fontWeight: 'bold' }}>{insights.demand_level}</div>
                    <div style={{ fontSize: '0.85rem', color: '#8B5CF6', marginTop: '0.5rem' }}>{insights.live_job_count} Live Jobs</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Average Salary</div>
                    <div style={{ fontSize: '2rem', color: '#22c55e', fontWeight: 'bold' }}><i className="fa-solid fa-indian-rupee" style={{ marginRight: '0.5rem' }}></i>{insights.avg_salary}</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Hiring Trend</div>
                    <div style={{ fontSize: '2rem', color: '#e879f9', fontWeight: 'bold' }}>{insights.hiring_trend}</div>
                </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <h4 style={{ marginBottom: '1rem', color: '#CBD5F5' }}>Trending Skills in {career || 'Tech'}</h4>
                <div style={{ height: '250px' }}>
                    <Bar 
                        data={barData} 
                        options={{ 
                            maintainAspectRatio: false, 
                            scales: { 
                                y: { 
                                    beginAtZero: true, 
                                    grid: { color: 'rgba(255,255,255,0.05)' },
                                    ticks: { color: '#94A3B8' }
                                }, 
                                x: { 
                                    grid: { display: false },
                                    ticks: { color: '#94A3B8' }
                                } 
                            }, 
                            plugins: { 
                                legend: { display: false } 
                            } 
                        }} 
                    />
                </div>
            </div>

            {insights.live_jobs && insights.live_jobs.length > 0 && (
                <div style={{ marginTop: '3rem' }}>
                    <h4 style={{ marginBottom: '1.5rem', color: '#CBD5F5', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <i className="fa-brands fa-linkedin" style={{ color: '#0A66C2' }}></i> Recent Job Postings (LinkedIn)
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                        {insights.live_jobs.map((job, index) => (
                            <a key={index} href={job.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                <div style={{ 
                                    background: 'rgba(255,255,255,0.03)', 
                                    padding: '1.2rem', 
                                    borderRadius: '8px', 
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    transition: 'all 0.2s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = '#8B5CF6'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                                >
                                    <div>
                                        <h5 style={{ color: '#E2E8F0', fontSize: '1.1rem', marginBottom: '0.3rem' }}>{job.title}</h5>
                                        <div style={{ color: '#94A3B8', fontSize: '0.9rem', display: 'flex', gap: '1rem' }}>
                                            <span><i className="fa-solid fa-building" style={{ marginRight: '4px' }}></i> {job.company}</span>
                                            <span><i className="fa-solid fa-location-dot" style={{ marginRight: '4px' }}></i> {job.location}</span>
                                        </div>
                                    </div>
                                    <div style={{ color: '#8B5CF6', fontSize: '0.85rem', fontWeight: '500', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem' }}>
                                        <span>{job.time_posted}</span>
                                        <span style={{ padding: '0.2rem 0.6rem', background: 'rgba(139, 92, 246, 0.2)', borderRadius: '4px' }}>Apply <i className="fa-solid fa-arrow-up-right-from-square"></i></span>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
export default LiveInsights;
