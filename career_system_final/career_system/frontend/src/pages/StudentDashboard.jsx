import React, { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import ChatbotWidget from '../components/ChatbotWidget';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLatestResult = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/get-user-result', {
          credentials: 'include'
        });
        
        if (res.ok) {
          const data = await res.json();
          setResult(data);
        } else {
          setResult(null);
        }
      } catch (err) {
        console.error('Failed to fetch dashboard', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchLatestResult();
  }, []);

  if (loading) return (
    <div className="layout-loading">
      <div className="spinner"></div>
      <p>Loading your dashboard...</p>
    </div>
  );

  // If no result is found, force them to take the test
  if (!result && !loading) {
    return <Navigate to="/test" replace />;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-content">
        <Outlet context={{ result, user }} />
      </main>
      <ChatbotWidget />
    </div>
  );
};

export default StudentDashboard;
