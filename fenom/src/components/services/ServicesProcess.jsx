// ServicesProcess.jsx

import React from "react";
import "../../styles/ServicesProcess.css";

const ServicesProcess = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description: "We learn about your business, goals, and target audience to create a tailored strategy."
    },
    {
      number: "02",
      title: "Planning",
      description: "Detailed project roadmap with timelines, milestones, and technology recommendations."
    },
    {
      number: "03",
      title: "Development",
      description: "Agile development process with regular updates and feedback loops."
    },
    {
      number: "04",
      title: "Testing",
      description: "Rigorous quality assurance to ensure everything works perfectly."
    },
    {
      number: "05",
      title: "Launch",
      description: "Seamless deployment and go-live support to ensure smooth transition."
    },
    {
      number: "06",
      title: "Support",
      description: "Ongoing maintenance, updates, and technical support."
    }
  ];

  return (
    <section className="services-process">
      <div className="services-process-container">
        <div className="services-process-header">
          <span className="services-section-tag">How We Work</span>
          <h2>Our Development Process</h2>
          <p>A streamlined approach to deliver quality results</p>
        </div>
        
        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesProcess;