import React from 'react';

const About: React.FC = () => (
  <section className="editorial-about" id="about" aria-labelledby="about-title">
    <div className="editorial-wrap about-layout">
      <p className="editorial-label editorial-section-label">About</p>
      <h2 id="about-title" className="about-title" data-reveal="type">
        <span>I design and build</span>
        <span>for the web.</span>
      </h2>
      <div className="about-copy" data-reveal>
        <p className="about-lede">I’m Muhammad Ayaan, a full-stack creative developer based in Karachi, Pakistan.</p>
        <p className="about-detail">
          I work across frontend, backend, and creative development. My focus is on clear interfaces, thoughtful interactions, and software that people can use with confidence.
        </p>
      </div>
    </div>
  </section>
);

export default About;
