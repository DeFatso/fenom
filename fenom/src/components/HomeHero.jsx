// HomeHero.jsx

import "react";
import "../styles/HomeHero.css";

const HomeHero = () => {
  return (
    <section className="hero">
      <div className="overlay"></div>

      <div className="hero-content">
        <div className="hero-left">
          <h1>
            WE BUILD DIGITAL
            <br />
            EXPERIENCES
          </h1>

          <p>
            Fenom Web Solutions creates modern websites, powerful web
            applications, e-commerce platforms, and scalable digital
            solutions that help businesses grow online.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;