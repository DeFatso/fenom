// HeroStats.jsx

import React from 'react';

const HeroStats = () => {
  const stats = [
    { number: "120", suffix: "+", label: "Projects Delivered" },
    { number: "98", suffix: "%", label: "Client Satisfaction" },
    { number: "5", suffix: "yr", label: "In the Industry" }
  ];

  return (
    <div className="hero-stats">
      {stats.map((stat, index) => (
        <div key={index}>
          <div className="stat-num">
            {stat.number}<span>{stat.suffix}</span>
          </div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default HeroStats;