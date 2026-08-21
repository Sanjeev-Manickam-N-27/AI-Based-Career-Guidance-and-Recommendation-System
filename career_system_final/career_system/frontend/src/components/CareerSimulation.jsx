import React, { useState } from 'react';

const CareerSimulation = ({ simulation }) => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isComplete, setIsComplete] = useState(false);

  if (!simulation || simulation.length === 0) return null;

  const currentScenario = simulation[currentScenarioIndex];

  const handleOptionClick = (option) => {
    if (showFeedback) return;
    
    setSelectedOption(option);
    setShowFeedback(true);
    setScore(score + option.score);
  };

  const handleNext = () => {
    if (currentScenarioIndex < simulation.length - 1) {
      setCurrentScenarioIndex(currentScenarioIndex + 1);
      setShowFeedback(false);
      setSelectedOption(null);
    } else {
      setIsComplete(true);
    }
  };

  return (
    <div className="glass-card mt-2 animate-fade-in" style={{ padding: '1.5rem', marginBottom: '2rem', border: '1px solid #10b981' }}>
      <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <i className="fa-solid fa-gamepad" style={{ color: '#10b981' }}></i> Day in the Life Simulation
      </h3>

      {!isComplete ? (
        <div>
          <div style={{ marginBottom: '1rem', color: 'var(--primary-color)', fontWeight: 'bold' }}>
            Scenario {currentScenarioIndex + 1} of {simulation.length}
          </div>
          <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
            {currentScenario.scenario}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {currentScenario.options.map((option, idx) => {
              let btnClass = "btn-secondary";
              let bgColor = '';
              
              if (showFeedback && selectedOption === option) {
                bgColor = option.score === 10 ? '#10b981' : (option.score > 0 ? '#f59e0b' : '#ef4444');
              }

              return (
                <button 
                  key={idx} 
                  className={btnClass}
                  style={{ 
                    textAlign: 'left', 
                    padding: '1rem',
                    backgroundColor: bgColor,
                    borderColor: bgColor ? 'transparent' : '',
                    color: bgColor ? '#fff' : ''
                  }}
                  onClick={() => handleOptionClick(option)}
                  disabled={showFeedback}
                >
                  {option.text}
                </button>
              );
            })}
          </div>

          {showFeedback && (
            <div className="animate-fade-in" style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: `4px solid ${selectedOption.score === 10 ? '#10b981' : (selectedOption.score > 0 ? '#f59e0b' : '#ef4444')}` }}>
              <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>{selectedOption.feedback}</p>
              <button className="btn-primary" onClick={handleNext}>
                {currentScenarioIndex < simulation.length - 1 ? 'Next Scenario' : 'See Results'} <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center animate-fade-in" style={{ padding: '2rem 0' }}>
          <i className="fa-solid fa-medal fa-4x" style={{ color: '#fbbf24', marginBottom: '1rem' }}></i>
          <h2 style={{ marginBottom: '1rem' }}>Simulation Complete!</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Your Performance Score:</p>
          <div style={{ fontSize: '3rem', color: '#10b981', fontWeight: 'bold', marginBottom: '1rem' }}>
            {score} <span style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.5)' }}>/ {simulation.length * 10}</span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>
            {score === simulation.length * 10 ? 'Flawless execution! You are more than ready.' : 'Great effort! Review the feedback to hone your skills.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default CareerSimulation;
