import React from "react";

function Projects() {
  return (
    <div className="projects" id="project">
      <h1 className="project-title">Projects</h1>

      <div className="project-container">

        <div className="project-card">
          <h2>Weather App</h2>
          <p>
            A responsive weather application that fetches real-time weather data using a public API. 
            Users can search for any city and instantly view temperature, humidity, wind speed, and 
            weather conditions.
          </p>
          <button>HTML</button>
          <button>CSS</button>
          <button>JS</button>
          <button>API</button>
        </div>

        <div className="project-card">
          <h2>Expense Tracker</h2>
          <p>
            A personal finance management application that allows users to track income and expenses 
            in real time.
          </p>
          <button>HTML</button>
          <button>CSS</button>
          <button>JS</button>
        </div>

        <div className="project-card">
          <h2>E-Commerce Page</h2>
          <p>
            A responsive e-commerce interface designed to showcase products with a modern UI.
          </p>
          <button>CSS</button>
          <button>React.js</button>
        </div>

      </div>
    </div>
  );
}

export default Projects;