import { experience } from "../lib/content";
import { SectionLabel } from "./SectionLabel";

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="page">
        <div className="section-head">
          <SectionLabel index="02" label="Experience" />
          <div>
            <h2 id="experience-title" className="section-title" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">Club work and</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">coordination.</span>
              </span>
            </h2>
            <p className="section-intro" data-reveal="fade">
              At AI Brewary and Quizzing I coordinated events, kept schedules moving and worked
              with the club’s project team.
            </p>
          </div>
        </div>

        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-row" key={`${item.organisation}-${item.period}`}>
              <div className="experience-period">{item.period}</div>
              <h3 className="experience-role">
                {item.organisation}
                <small>
                  {item.role} / {item.context}
                </small>
              </h3>
              <p className="experience-summary">{item.summary}</p>
              <div className="experience-notes">
                {item.notes.map((note) => (
                  <span className="note-tag" key={note}>
                    {note}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
