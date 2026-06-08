// Marquee.jsx

import React from 'react';
import '../../styles/Marquee.css';

const Marquee = () => {
  const items = [
    "Web Design", "E-Commerce", "SEO Optimization", "Mobile First",
    "Brand Identity", "CMS Integration", "Performance Audits", "Custom Dev"
  ];

  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => (
          <div key={index} className="marquee-item">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;