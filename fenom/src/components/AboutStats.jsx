// AboutStats.jsx

import "react";
import "../styles/AboutStats.css";

const AboutStats = () => {
  const stats = [
    { number: "150+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "5+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <section className="about-stats">
      <div className="about-stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="about-stat-item">
            <div className="about-stat-number">{stat.number}</div>
            <div className="about-stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutStats;