// ProcessSteps.jsx

import React from 'react';
import ProcessStep from './ProcessStep';

const ProcessSteps = () => {
  const steps = [
    { number: "01", title: "Discovery", description: "Understanding Your Goals - We dig into your business, audience, and competitors to build a strategy that actually works for you." },
    { number: "02", title: "Design", description: "Wireframes & Visual Identity - Prototypes and mockups reviewed with you before a single line of code is written." },
    { number: "03", title: "Build", description: "Development & Testing - Coded to spec, rigorously tested across devices and browsers, optimized for speed." },
    { number: "04", title: "Launch", description: "Deploy & Support - Smooth handoff with full documentation. We stay on call post-launch so nothing is left to chance." }
  ];

  return (
    <div className="process-steps">
      {steps.map((step, index) => (
        <ProcessStep key={index} {...step} />
      ))}
    </div>
  );
};

export default ProcessSteps;