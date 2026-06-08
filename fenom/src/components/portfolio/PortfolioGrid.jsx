// PortfolioGrid.jsx

import React from 'react';
import PortfolioCard from './PortfolioCard';
import PortfolioRightColumn from './PortfolioRightColumn';

const PortfolioGrid = () => {
  const mainProject = {
    tag: "E-Commerce · Shopify",
    title: "Luxe Botanicals",
    description: "Skincare brand — 3× conversion rate improvement",
    gradient: "port-bg-1"
  };

  const rightProjects = [
    { tag: "SaaS · Web App", title: "FlowDesk Analytics", description: "B2B dashboard platform", gradient: "port-bg-2" },
    { tag: "Branding · CMS", title: "Morrow Architecture", description: "Award-winning portfolio site", gradient: "port-bg-3" }
  ];

  return (
    <div className="portfolio-grid reveal">
      <PortfolioCard {...mainProject} />
      <PortfolioRightColumn projects={rightProjects} />
    </div>
  );
};

export default PortfolioGrid;