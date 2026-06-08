// AboutMission.jsx

import "react";
import "../styles/AboutMission.css";

const AboutMission = () => {
  return (
    <section className="about-mission">
      <div className="about-mission-container">
        <div className="about-mission-content">
          <span className="about-section-tag">Our Purpose</span>
          <h2>Our Mission & Vision</h2>
          <div className="about-mission-grid">
            <div className="about-mission-card">
              <div className="about-mission-icon">🎯</div>
              <h3>Mission</h3>
              <p>
                To empower businesses of all sizes with cutting-edge web solutions 
                that drive growth, enhance user experiences, and deliver measurable 
                results in the digital landscape.
              </p>
            </div>
            <div className="about-mission-card">
              <div className="about-mission-icon">👁️</div>
              <h3>Vision</h3>
              <p>
                To become Africa's most trusted digital partner, recognized for 
                transforming ideas into powerful digital experiences that shape 
                the future of online business.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMission;