import React from 'react';

const Contact: React.FC = () => (
  <section id="contact" aria-labelledby="contact-title" className="editorial-contact">
    <div className="editorial-wrap">
      <p className="editorial-label editorial-section-label">Contact</p>
      <h2 id="contact-title" className="contact-title" data-reveal>Have a project <span>in mind?</span></h2>
      <a className="contact-email" data-reveal href="mailto:muhammedayaan213@gmail.com?subject=Project%20enquiry">
        <span className="editorial-label">Email me</span>
        <strong>muhammedayaan213@gmail.com</strong>
        <span className="contact-email-icon" aria-hidden="true">↗</span>
      </a>
    </div>
  </section>
);

export default Contact;
