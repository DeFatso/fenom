// PortfolioRightColumn.jsx

import React from 'react';
import PortfolioCard from './PortfolioCard';

const PortfolioRightColumn = ({ projects }) => {
  return (
    <div className="portfolio-right">
      {projects.map((project, index) => (
        <PortfolioCard key={index} {...project} />
      ))}
    </div>
  );
};

export default PortfolioRightColumn;