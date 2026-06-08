// AboutUs.jsx
import React from "react";
import Layout from "../components/Layout";
import AboutHero from "../components/AboutHero";
import AboutMission from "../components/AboutMission";
import AboutValues from "../components/AboutValues";
import AboutStats from "../components/AboutStats";
import AboutTeam from "../components/AboutTeam";

const AboutUs = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <AboutHero />
      <AboutMission />
      <AboutValues />
      <AboutStats />
      <AboutTeam />
    </Layout>
  );
};

export default AboutUs;