// AboutValues.jsx

import "react";
import "../styles/AboutValues.css";

const AboutValues = () => {
  const values = [
    {
      icon: "💡",
      title: "Innovation",
      description: "We stay ahead of technology trends to deliver cutting-edge solutions."
    },
    {
      icon: "🤝",
      title: "Integrity",
      description: "Transparent communication and honest partnerships with our clients."
    },
    {
      icon: "⚡",
      title: "Excellence",
      description: "Commitment to delivering high-quality work that exceeds expectations."
    },
    {
      icon: "👥",
      title: "Collaboration",
      description: "Working closely with clients to bring their vision to life."
    }
  ];

  return (
    <section className="about-values">
      <div className="about-values-container">
        <div className="about-values-header">
          <span className="about-section-tag">Core Principles</span>
          <h2>What Drives Us</h2>
          <p>Our values shape everything we do and every project we undertake</p>
        </div>
        
        <div className="about-values-grid">
          {values.map((value, index) => (
            <div key={index} className="about-value-card">
              <div className="about-value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutValues;