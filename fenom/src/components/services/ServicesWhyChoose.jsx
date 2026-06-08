// ServicesWhyChoose.jsx

import React from "react";
import "../../styles/ServicesWhyChoose.css";

const ServicesWhyChoose = () => {
  const reasons = [
    {
      icon: "⚡",
      title: "Fast Delivery",
      description: "We respect your time and deliver projects on schedule without compromising quality."
    },
    {
      icon: "💎",
      title: "Quality Code",
      description: "Clean, maintainable, and scalable code following industry best practices."
    },
    {
      icon: "🤝",
      title: "Client Focus",
      description: "Your success is our success. We work closely with you at every step."
    },
    {
      icon: "🛡️",
      title: "Security First",
      description: "Robust security measures to protect your data and your customers."
    },
    {
      icon: "📞",
      title: "24/7 Support",
      description: "Round-the-clock technical support and maintenance services."
    },
    {
      icon: "💰",
      title: "Competitive Pricing",
      description: "High-quality solutions at prices that make sense for your business."
    }
  ];

  return (
    <section className="services-why-choose">
      <div className="services-why-container">
        <div className="services-why-header">
          <span className="services-section-tag">Why Choose Us</span>
          <h2>What Sets Us Apart</h2>
          <p>Why businesses trust Fenom for their digital needs</p>
        </div>
        
        <div className="why-choose-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="why-card">
              <div className="why-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesWhyChoose;