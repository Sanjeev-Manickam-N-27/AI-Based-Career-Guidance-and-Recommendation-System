import React, { useState, useEffect } from 'react';

const SkillTestPage = () => {
  const [testData, setTestData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState('');
  const [result, setResult] = useState(null);

  const fetchNewTest = async () => {
    setLoading(true);
    setResult(null);
    setSelectedOption('');
    try {
      const res = await fetch('http://localhost:5000/api/skill-test', { credentials: 'include' });
      const data = await res.json();
      if (res.ok) {
        setTestData(data);
      }
    } catch (error) {
      console.error('Failed to fetch test', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNewTest();
  }, []);

  const handleSubmit = async () => {
    if (!selectedOption) return;
    
    try {
      const res = await fetch('http://localhost:5000/api/submit-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skill: testData.skill,
          question: testData.question,
          answer: selectedOption,
          question_id: testData.question_id
        }),
        credentials: 'include'
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
      }
    } catch (error) {
      console.error('Failed to submit test', error);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="dashboard-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Skill Test</h1>
        <p style={{ fontSize: '1.1rem' }}>Test your knowledge on areas you need to improve.</p>
      </div>

      {loading ? (
        <div className="layout-loading"><div className="spinner"></div></div>
      ) : testData ? (
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <span className="tag tag-blue" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
              <i className="fa-solid fa-code"></i> Topic: {testData.skill}
            </span>
          </div>
          
          <h2 style={{ fontSize: '1.3rem', marginBottom: '2rem', lineHeight: '1.4' }}>{testData.question}</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {testData.options.map((option, idx) => (
              <label 
                key={idx} 
                style={{
                  display: 'block', 
                  padding: '1rem', 
                  background: selectedOption === option ? 'rgba(99, 102, 241, 0.2)' : 'rgba(0,0,0,0.2)',
                  border: `1px solid ${selectedOption === option ? 'var(--accent-primary)' : 'var(--card-border)'}`,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <input 
                  type="radio" 
                  name="quiz-option" 
                  value={option}
                  checked={selectedOption === option}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  style={{ display: 'none' }}
                />
                <span style={{ fontSize: '1.05rem' }}>{option}</span>
              </label>
            ))}
          </div>

          {!result ? (
            <button 
              className="btn-primary full-width" 
              onClick={handleSubmit}
              disabled={!selectedOption}
            >
              Submit Answer <i className="fa-solid fa-paper-plane"></i>
            </button>
          ) : (
            <div className={`alert ${result.correct ? 'alert-success' : 'alert-error'}`} style={{ textAlign: 'center', marginTop: '2rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>
                <i className={`fa-solid ${result.correct ? 'fa-circle-check' : 'fa-circle-xmark'}`}></i> 
                {result.correct ? ' Correct!' : ' Incorrect'}
              </h3>
              {!result.correct && <p style={{ margin: 0 }}>Correct Answer: {result.correct_answer}</p>}
              <button className="btn-secondary mt-2" onClick={fetchNewTest}>
                Try Another Question <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="empty-state">
           <i className="fa-solid fa-triangle-exclamation"></i>
           <p>Could not load a test right now.</p>
        </div>
      )}
    </div>
  );
};

export default SkillTestPage;
