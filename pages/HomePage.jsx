import React from "react";

function HomePage() {
  return (
    <div>
      <img
        className="image-gradient"
        src="/gradient.png"
        alt="gradient"
      />

      <div className="home">
        <header>
          <h1 className="logo">Portfolio</h1>

          <div className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <nav>
            <a href="#home">Home</a>
            <a href="#skill">Skills</a>
            <a href="#project">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div className="content" id="home">
          <h1>Hi, I'm Thinesh Thina</h1>

          <h2 className="fsd">full stack developer</h2>

          <p className="explain">
            I'm a Full-Stack Developer with 1 year of hands-on experience building fast, scalable,
            and responsive web applications using React.js, Node.js, Express, MongoDB, and PostgreSQL/MySQL.
            I specialize in creating secure RESTful APIs, implementing modern frontend interfaces,
            and managing full deployment pipelines using tools like Docker and Git.
          </p>

          <div className="button">
            <a
              href="/assets/resume/THINESH-THINA-.-S-FlowCV-Resume-20260205.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-get-resume"
            >
              View Resume
            </a>
          </div>
        </div>

        <spline-viewer
          className="animation"
          url="https://prod.spline.design/8raSoYC4trOFunIn/scene.splinecode"
        ></spline-viewer>
      </div>
    </div>
  );
}

export default HomePage;