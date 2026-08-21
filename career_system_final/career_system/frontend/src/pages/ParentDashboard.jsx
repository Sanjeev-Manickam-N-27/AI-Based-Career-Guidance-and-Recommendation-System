import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ParentDashboard = () => {
  const [studentUsername, setStudentUsername] = useState('');
  const [results, setResults] = useState([]);
  const [searchedStudent, setSearchedStudent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const res = await fetch(`http://localhost:5000/api/get-results?student_username=${encodeURIComponent(studentUsername)}`, {
        method: 'GET',
        credentials: 'include'
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setResults(data.results);
        setSearchedStudent(data.searched_student);
        if (data.results.length === 0) {
          setError(`No results found for ${studentUsername}.`);
        }
      } else {
        setError(data.error || 'Student not found');
        setResults([]);
        setSearchedStudent('');
      }
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Parent Dashboard</h1>
        <p>Monitor your child's career assessment progress.</p>
      </div>

      <div className="parent-search-container glass-card">
        <h3>Search Student</h3>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem' }}>
          <div className="search-input-group" style={{ flex: 1 }}>
            <i className="fa-solid fa-magnifying-glass"></i>
            <input 
              type="text" 
              placeholder="Enter student username..." 
              value={studentUsername} 
              onChange={e => setStudentUsername(e.target.value)} 
              required 
              style={{ width: '100%' }}
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
        {error && <div className="alert alert-error" style={{ marginTop: '1rem' }}>{error}</div>}
      </div>

      {searchedStudent && results.length > 0 && (
        <>
          <h2 style={{ marginBottom: '1.5rem' }}>Results for "{searchedStudent}"</h2>
          <div className="results-grid">
            {results.map(res => (
              <div key={res._id} className="glass-card result-card">
                <div className="result-date">
                  <i className="fa-regular fa-calendar"></i> {new Date(res.timestamp).toLocaleDateString()}
                </div>
                <h3 className="predicted-career">{res.predicted_career}</h3>
                
                <div className="match-score">
                  <div className="progress-bar-container">
                    <div className="progress-bar" style={{ width: `${res.match_percentage}%` }}></div>
                  </div>
                  <span>{res.match_percentage}% Skill Match</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ParentDashboard;
