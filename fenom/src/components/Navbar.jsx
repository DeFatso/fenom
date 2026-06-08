// Navbar.jsx

import  { useState, useEffect } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    // Prevent body scroll when menu is open
    if (!isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    closeMobileMenu();
    // Handle smooth scroll or navigation
    if (href.startsWith('/#')) {
      const element = document.querySelector(href.substring(2));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (href === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo with image */}
        <a href="/" className="logo" onClick={(e) => handleLinkClick(e, '/')}>
          <img 
            src="/images/fenom-logo.png" 
            alt="Fenom Web Solutions Logo" 
            className="logo-image"
          />
          {/* Fallback text if image doesn't load */}
          <span className="logo-text">FENOM</span>
        </a>

        {/* Desktop Navigation */}
        <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="/#home" onClick={(e) => handleLinkClick(e, '/#home')}>
              Home
            </a>
          </li>
          <li className="nav-item">
            <a href="/#services" onClick={(e) => handleLinkClick(e, '/#services')}>
              Services
            </a>
          </li>
          <li className="nav-item">
            <a href="/#work" onClick={(e) => handleLinkClick(e, '/#work')}>
              Work
            </a>
          </li>
          <li className="nav-item">
            <a href="/#process" onClick={(e) => handleLinkClick(e, '/#process')}>
              Process
            </a>
          </li>
          <li className="nav-item">
            <a href="/about" onClick={(e) => handleLinkClick(e, '/about')}>
              About
            </a>
          </li>
          <li className="nav-item">
            <a href="/#contact" className="nav-cta" onClick={(e) => handleLinkClick(e, '/#contact')}>
              Get Quote
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button (Hamburger) */}
        <button 
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} 
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-overlay ${isMobileMenuOpen ? 'active' : ''}`} onClick={closeMobileMenu}></div>
    </nav>
  );
};

export default Navbar;