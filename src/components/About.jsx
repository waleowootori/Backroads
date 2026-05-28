import React from "react";

import aboutImg from "../images/about.jpeg";

const About = () => {
  return (
    <section className="section" id="about">
      <div className="section-title">
        <h2>
          about <span>us</span>
        </h2>
      </div>

      <div className="section-center about-center">
        <div className="about-img">
          <img src={aboutImg} className="about-photo" alt="awesome beach" />
        </div>
        <article className="about-info">
          <h3>explore the difference</h3>
          <p>
            BackRoads creates small-group travel experiences for people who want
            more than a quick photo stop. We plan routes that mix famous sights
            with local markets, quiet trails, family-run restaurants, and
            meaningful cultural moments.
          </p>
          <p>
            Every tour is designed with trusted guides, comfortable stays, and
            flexible pacing, so your journey feels organized without losing its
            sense of discovery.
          </p>
          <a href="#" className="btn">
            read more
          </a>
        </article>
      </div>
    </section>
  );
};

export default About;
