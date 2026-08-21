import React from 'react';
import { useOutletContext } from 'react-router-dom';
import CareerSimulation from '../components/CareerSimulation';

const SimulationPage = () => {
  const { result } = useOutletContext();

  return (
    <div className="animate-fade-in">
      <h2 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
        <i className="fa-solid fa-gamepad" style={{ color: 'var(--accent-primary)', marginRight: '10px' }}></i>
        Interactive Career Simulation
      </h2>

      <div style={{ marginBottom: '2rem' }}>
        <p className="text-secondary" style={{ fontSize: '1.1rem' }}>
          Test your knowledge with these real-world scenarios tailored to a <strong>{result.predicted_career}</strong> role.
        </p>
      </div>

      <CareerSimulation simulation={result.simulation} />
    </div>
  );
};

export default SimulationPage;
