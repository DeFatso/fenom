// src/components/HomeAboutSection.jsx
import "../styles/HomeAboutSection.css";

const HomeAboutSection = () => {
  return (
    <section className="home-about-wrapper">
      {/* ABOUT SECTION */}
      <div className="home-about-top">
        <div className="home-about-images">
          <div className="home-img-main">
            <img
              src="/images/team-on computers.png"
              alt="Team collaborating at computers"
            />
          </div>

          <div className="home-img-overlay">
            <img
              src="/images/typing.png"
              alt="Person typing on keyboard"
            />
          </div>

          <button className="home-btn-learn">
            Learn More →
          </button>
        </div>

        <div className="home-about-content">
          <p className="home-eyebrow">About Us</p>

          <h2 className="home-heading">
            Great Team
            <br />
            <span className="home-highlight">Excellent</span> Services
          </h2>

          <img
            src="/images/squiggle-top.svg"
            alt=""
            aria-hidden="true"
            className="home-squiggle-top"
          />
        </div>
      </div>

      {/* SERVICES SECTION */}
      <div className="home-services-bottom">
        <div className="home-services-content">
          <p className="home-eyebrow">Our Services</p>

          <h2 className="home-heading-dark">
            No Project Too Small,
            <br />
            No Project Too Big
          </h2>

          <p className="home-description">
            Lorem ipsum dolor sit amet consectetur.
            Amet lectus mi ultricies dictum facilisis sem.
            Imperdiet massa turpis sit proin metus volutpat.
          </p>

          <button className="home-btn-services">
            View Services
          </button>
        </div>

        <img
          src="/images/squiggle-bg.svg"
          alt=""
          aria-hidden="true"
          className="home-squiggle-bg"
        />
      </div>

      {/* WOMAN IMAGE - OUTSIDE BOTH SECTIONS */}
      <img
        src="/images/woman-on-laptop.png"
        alt="Woman working on laptop"
        className="home-woman-image"
      />
    </section>
  );
};

export default HomeAboutSection;