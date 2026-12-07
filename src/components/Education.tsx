import { profile } from "../lib/content";
import { SectionLabel } from "./SectionLabel";

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="page">
        <div className="section-head">
          <SectionLabel index="05" label="Education" />
          <div>
            <h2 id="education-title" className="section-title" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">The formal</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">
                  <em>record.</em>
                </span>
              </span>
            </h2>
          </div>
        </div>

        <div className="education-grid">
          <div>
            <div className="education-kicker">
              <span>{profile.education.period}</span>
              <span>/</span>
              <span>Tumkur, Karnataka</span>
            </div>
            <h3 className="education-name" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">Siddaganga</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">Institute of</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">Technology</span>
              </span>
            </h3>
            <p className="education-degree" data-reveal="fade">
              {profile.education.degree}. A foundation in systems, data and the engineering
              decisions that make software hold together.
            </p>
          </div>

          <div className="education-score" data-reveal="scale">
            <p className="education-number">{profile.education.cgpa}</p>
            <p className="education-number-label">CGPA / 10.0</p>
          </div>
        </div>

        <p className="education-rule">
          B.E. Information Science and Engineering / 2024 — Present / Siddaganga Institute of
          Technology
        </p>
      </div>
    </section>
  );
}
