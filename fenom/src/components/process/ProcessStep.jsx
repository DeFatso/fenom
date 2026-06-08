// ProcessStep.jsx

import React from 'react';

const ProcessStep = ({ number, title, description }) => {
  return (
    <div className="step">
      <div className="step-num">{number} — {title}</div>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
};

export default ProcessStep;