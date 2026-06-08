// ProcessSection.jsx

import React from 'react';
import ProcessSteps from './ProcessSteps';
import '../../styles/Process.css';

const ProcessSection = () => {
  return (
    <section id="process" style={{ padding: '0 2rem 6rem' }}>
      <div className="process-section reveal">
        <div className="section-label">How We Work</div>
        <h2>From Brief to Launch</h2>
        <p className="section-sub">
          A clear, collaborative process with no surprises — just results.
        </p>
        <ProcessSteps />
      </div>
    </section>
  );
};

export default ProcessSection;