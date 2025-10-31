'use client';

import Link from 'next/link';

export default function ContactSection() {
  return (
    <section className="contact-section-home">
      <div className="contact-section-container">
        <div className="contact-home-content">
          <div className="contact-home-left">
            <h2>Let's Work Together</h2>
            <p>I'm always interested in hearing about new projects and opportunities.</p>
            <Link href="/contact" className="contact-cta-btn">Get In Touch →</Link>
          </div>
          <div className="contact-home-right">
            <div className="contact-info-item">
              <h4>Email</h4>
              <a href="mailto:jon@example.com">jon@example.com</a>
            </div>
            <div className="contact-info-item">
              <h4>Social</h4>
              <div className="social-links">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">Dribbble</a>
              </div>
            </div>
            <div className="contact-info-item">
              <h4>Location</h4>
              <p>San Francisco, CA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
