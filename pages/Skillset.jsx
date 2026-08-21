import React from "react";

const GROUPS = [
  {
    title: "Languages & Frameworks",
    items: [
      { icon: "devicon-html5-plain-wordmark colored", label: "HTML5" },
      { icon: "devicon-css3-plain-wordmark colored", label: "CSS3" },
      { icon: "devicon-javascript-plain colored", label: "JavaScript" },
      { icon: "devicon-react-original-wordmark colored", label: "React.js" },
      { icon: "devicon-express-original-wordmark", label: "Express" },
      { icon: "devicon-nodejs-plain-wordmark colored", label: "Node.js" },
    ],
  },
  {
    title: "Databases",
    items: [
      { icon: "devicon-postgresql-plain-wordmark colored", label: "PostgreSQL" },
      { icon: "devicon-mongodb-plain-wordmark colored", label: "MongoDB" },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { icon: "devicon-vscode-plain-wordmark colored", label: "VS Code" },
      { icon: "devicon-postman-plain colored", label: "Postman" },
      { icon: "devicon-bootstrap-plain-wordmark colored", label: "Bootstrap" },
      { icon: "devicon-git-plain-wordmark colored", label: "Git" },
      { icon: "devicon-github-original-wordmark", label: "GitHub" },
    ],
  },
];

function Skillset() {
  return (
    <section className="skill" id="skill">
      <p className="eyebrow center">What I work with</p>
      <h2 className="section-title">My Skillset</h2>

      {GROUPS.map((group) => (
        <div className="skills-section" key={group.title}>
          <h3>{group.title}</h3>
          <div className="icon-grid">
            {group.items.map((item) => (
              <div className="icon-chip" key={item.label}>
                <i className={item.icon}></i>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skillset;
