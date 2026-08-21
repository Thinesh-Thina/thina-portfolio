import React from "react";

const CERTS = [
  {
    title: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy · Dr. Angela Yu",
    meta: "62 hours · Completed July 2026",
    icon: "fa-solid fa-code",
  },
  {
    title: "Full Stack Development Internship",
    issuer: "National Informatics Centre (NIC), Chennai",
    meta: "Mar – Jun 2026 · MSME Scheme Recommendation Platform",
    icon: "fa-solid fa-certificate",
  },
];

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <p className="eyebrow center">Verified learning</p>
      <h2 className="section-title">Certifications</h2>

      <div className="cert-grid">
        {CERTS.map((c) => (
          <div className="cert-card" key={c.title}>
            <div className="cert-icon">
              <i className={c.icon}></i>
            </div>
            <div>
              <h3>{c.title}</h3>
              <p className="cert-issuer">{c.issuer}</p>
              <p className="cert-meta">{c.meta}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
