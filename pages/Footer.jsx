import React from "react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <a href="#home" className="logo">
            Thinesh Thina<span className="dot">.</span>
          </a>
          <p>
            Full Stack Developer building responsive, scalable web
            applications with React, Node.js, and PostgreSQL.
          </p>
        </div>

        <div className="footer-col">
          <h4>Sitemap</h4>
          <a href="#home">/about</a>
          <a href="#skill">/skills</a>
          <a href="#project">/projects</a>
          <a href="#education">/education</a>
          <a href="#certifications">/certifications</a>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <p>Interested in working together or have any questions? Get in touch.</p>
          <div className="footer-socials">
            <a href="https://github.com/Thinesh-Thina" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="mailto:thineshthinasankar@gmail.com" aria-label="Email">
              <i className="fa-solid fa-envelope"></i>
            </a>
            <a href="https://linkedin.com/in/thinesh-thina-s-8965aa2a1" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; 2026 Thinesh Thina.</span>
        <span>Stay curious // built with passion</span>
      </div>
    </footer>
  );
}

export default Footer;
