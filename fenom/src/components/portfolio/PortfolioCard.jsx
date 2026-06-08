// PortfolioCard.jsx

import React from 'react';

const PortfolioCard = ({ tag, title, description, gradient }) => {
  return (
    <div className="port-card">
      <div className="port-card-inner">
        <div className={`port-bg ${gradient}`}></div>
        <div className="port-arrow">↗</div>
        <div className="port-tag">{tag}</div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default PortfolioCard;