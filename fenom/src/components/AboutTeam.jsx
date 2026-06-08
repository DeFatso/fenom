// AboutTeam.jsx

import "react";
import "../styles/AboutTeam.css";

const AboutTeam = () => {
  const team = [
    {
      name: "Tafadzwa Chikwanha",
      role: "Founder & Lead Developer",
      bio: "Full-stack developer with 8+ years of experience in web technologies.",
      social: { linkedin: "#", twitter: "#", github: "#" }
    },
    {
      name: "Ruvarashe Mugadza",
      role: "Creative Director",
      bio: "UI/UX specialist passionate about creating beautiful user experiences.",
      social: { linkedin: "#", twitter: "#", dribbble: "#" }
    },
    {
      name: "Takudzwa Moyo",
      role: "Project Manager",
      bio: "Ensuring projects are delivered on time and exceed client expectations.",
      social: { linkedin: "#", twitter: "#" }
    }
  ];

  return (
    <section className="about-team">
      <div className="about-team-container">
        <div className="about-team-header">
          <span className="about-section-tag">Meet The Team</span>
          <h2>The Minds Behind Fenom</h2>
          <p>Passionate professionals dedicated to your digital success</p>
        </div>
        
        <div className="about-team-grid">
          {team.map((member, index) => (
            <div key={index} className="about-team-card">
              <div className="about-team-avatar">
                <div className="about-team-avatar-placeholder">
                  {member.name.charAt(0)}
                </div>
              </div>
              <h3>{member.name}</h3>
              <p className="about-team-role">{member.role}</p>
              <p className="about-team-bio">{member.bio}</p>
              <div className="about-team-social">
                {member.social.linkedin && (
                  <a href={member.social.linkedin} className="social-link">🔗</a>
                )}
                {member.social.twitter && (
                  <a href={member.social.twitter} className="social-link">🐦</a>
                )}
                {member.social.github && (
                  <a href={member.social.github} className="social-link">💻</a>
                )}
                {member.social.dribbble && (
                  <a href={member.social.dribbble} className="social-link">🎨</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;