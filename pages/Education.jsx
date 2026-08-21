import React from "react";

const EDUCATION = [
  {
    school: "VV College of Engineering",
    detail: "B.E. Electrical and Electronics Engineering",
    meta: "2022 – 2026",
    score: "CGPA 7.84",
  },
  {
    school: "Sri Ramakrishna Hr. Sec. School, Thisaiyanvilai",
    detail: "Higher Secondary (12th)",
    meta: "",
    score: "75.1%",
  },
  {
    school: "Sri Ramakrishna Hr. Sec. School, Thisaiyanvilai",
    detail: "Secondary (10th)",
    meta: "",
    score: "77.2%",
  },
];

function Education() {
  return (
    <section className="education" id="education">
      <p className="eyebrow center">Academic background</p>
      <h2 className="section-title">Education</h2>

      <div className="timeline">
        {EDUCATION.map((e, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <h3>{e.school}</h3>
              <p className="timeline-detail">{e.detail}</p>
              <div className="timeline-meta">
                {e.meta && <span>{e.meta}</span>}
                <span className="timeline-score">{e.score}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
