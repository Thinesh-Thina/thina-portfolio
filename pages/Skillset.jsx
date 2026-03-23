import React from "react";

function Skillset() {
  return (
    <div className="skill" id="skill">
      <h1 className="section-title">My Skillset</h1>

      <div className="skills-section">
        <h2>Languages & Frameworks</h2>
        <div className="icon-grid">
          <i className="devicon-html5-plain-wordmark"></i>
          <i className="devicon-css3-plain-wordmark"></i>
          <i className="devicon-javascript-plain"></i>
          <i className="devicon-react-original-wordmark colored"></i>
          <i className="devicon-express-original-wordmark"></i>
          <i className="devicon-nodejs-plain-wordmark"></i>
        </div>
      </div>

      <div className="skills-section">
        <h2>Databases</h2>
        <div className="icon-grid">
          <i className="devicon-postgresql-plain-wordmark"></i>
          <i className="devicon-mongodb-plain-wordmark colored"></i>
        </div>
      </div>

      <div className="skills-section">
        <h2>Tools</h2>
        <div className="icon-grid">
          <i className="devicon-vscode-plain-wordmark colored"></i>
          <i className="devicon-postman-plain colored"></i>
          <i className="devicon-bootstrap-plain-wordmark"></i>
          <i className="devicon-git-plain-wordmark"></i>
          <i className="devicon-github-original-wordmark"></i>
        </div>
      </div>
    </div>
  );
}

export default Skillset;