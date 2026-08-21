import React from "react";
import Header from "../pages/Header";
import HomePage from "../pages/HomePage";
import Skillset from "../pages/Skillset";
import Projects from "../pages/projects";
import Education from "../pages/Education";
import Certifications from "../pages/Certifications";
import Contact from "../pages/Contact";
import Footer from "../pages/Footer";
import CursorCat from "../pages/CursorCat";

function App() {
  return (
    <div className="page">
      <CursorCat />
      <Header />
      <main>
        <HomePage />
        <Skillset />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
