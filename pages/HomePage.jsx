import React from "react";

function HomePage() {
  return (
    <div className="home" id="home">
      <img className="image-gradient" src="/gradient.png" alt="" aria-hidden="true" />
      <div className="noise" aria-hidden="true"></div>

      <div className="hero-inner">
        <div className="eyebrow">
          <span className="status-dot"></span>
          Full Stack Developer &middot; Open to work
        </div>

        <h1 className="hero-title">
          Building
          <br />
          <span className="accent-text">Full-Stack</span>
          <br />
          Web Applications
        </h1>

        <p className="explain">
          I'm <strong>Thinesh Thina</strong>. I build fast, scalable, and
          responsive web applications with React.js, Node.js, Express, and
          PostgreSQL — from database schema to deployed product.
        </p>

        <div className="button">
          <a href="#project" className="btn-primary">
            Explore Work <i className="fa-solid fa-arrow-right"></i>
          </a>
          <a
            href="/assets/resume/THINESH-THINA-.-S-FlowCV-Resume-20260205.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-get-resume"
          >
            <i className="fa-solid fa-download"></i> Resume
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/Thinesh-Thina" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/thinesh-thina-s-8965aa2a1" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="mailto:thineshthinasankar@gmail.com" aria-label="Email">
            <i className="fa-solid fa-envelope"></i>
          </a>
        </div>
      </div>

      <spline-viewer
        className="animation"
        url="https://prod.spline.design/8raSoYC4trOFunIn/scene.splinecode"
      ></spline-viewer>

      <div className="scroll-cue" aria-hidden="true">
        <span></span>
      </div>
    </div>
  );
}

export default HomePage;
