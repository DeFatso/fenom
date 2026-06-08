// Footer.jsx

import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-logo">FENOM<span>.</span></div>
      <ul className="footer-links">
        <li><a href="/#services">Services</a></li>
        <li><a href="/#work">Work</a></li>
        <li><a href="/#process">Process</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
      <p className="footer-copy">© {currentYear} Fenom Web Solutions. All rights reserved.</p>
    </footer>
  );
};

export default Footer;