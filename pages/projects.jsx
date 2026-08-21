import React, { useState } from "react";

const PROJECTS = [
  {
    title: "MSME Scheme Generator",
    tag: "Full Stack",
    description:
      "A full-stack web app that helps users discover and check eligibility for MSME government schemes through an intuitive search interface, with 10–15 REST API endpoints backing scheme search and eligibility checks.",
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    github: "https://github.com/Thinesh-Thina/MSME-Project",
    demo: "https://example.com/msme-demo",
  },
  {
    title: "Hospital Management System",
    tag: "Full Stack",
    description:
      "A role-based management system for administrators, doctors, and patients, with JWT-based authentication, role-specific authorization, and a responsive PostgreSQL-backed schema.",
    stack: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    github: "https://github.com/Thinesh-Thina/Hospital-Management-System",
    demo: "https://example.com/hospital-demo",
  },
  {
    title: "Family Travel Tracker",
    tag: "Full Stack",
    description:
      "A travel-tracking web app that lets families record and view shared travel history on a centralized map, with REST API endpoints supporting full CRUD functionality.",
    stack: ["React.js", "Node.js", "PostgreSQL"],
    github: "https://github.com/Thinesh-Thina/Family-Travel-Tracker",
    demo: "https://example.com/travel-tracker-demo",
  },
];

const FILTERS = ["All", "Full Stack"];

function Projects() {
  const [filter, setFilter] = useState("All");
  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tag === filter);

  return (
    <section className="projects" id="project">
      <p className="eyebrow center">A curated selection</p>
      <h2 className="project-title">Featured Projects</h2>
      <p className="project-sub">
        Real screenshots and live links are on the way — for now, here's what
        each project does and how it was built.
      </p>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={filter === f ? "filter-pill active" : "filter-pill"}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="project-container">
        {visible.map((p) => (
          <div className="project-card" key={p.title}>
            <div className="project-thumb" aria-hidden="true">
              <span className="project-thumb-tag">{p.tag}</span>
              <span className="project-thumb-label">{p.title}</span>
            </div>

            <h3>{p.title}</h3>
            <p>{p.description}</p>

            <div className="project-tags">
              {p.stack.map((s) => (
                <button key={s} tabIndex={-1}>
                  {s}
                </button>
              ))}
            </div>

            <div className="project-links">
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <i className="fa-brands fa-github"></i> Code
              </a>
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link primary"
              >
                <i className="fa-solid fa-arrow-up-right-from-square"></i> Live
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
