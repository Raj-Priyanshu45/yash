import { skills } from "../lib/content";
import { SectionLabel } from "./SectionLabel";

export function Skills() {
  const total = skills.reduce((count, group) => count + group.items.length, 0);

  return (
    <section id="stack" className="skills-section" aria-labelledby="stack-title">
      <div className="page">
        <div className="section-head">
          <SectionLabel index="04" label="Operating stack" />
          <div>
            <h2 id="stack-title" className="section-title" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">Operating</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">stack.</span>
              </span>
            </h2>
            <p className="section-intro" data-reveal="fade">
              The Java and Spring tools used across the three builds above.
            </p>
          </div>
        </div>

        <div className="skills-ledger">
          {skills.map((group) => (
            <div className="skill-row" key={group.label} data-reveal="row">
              <span className="skill-label">{group.label}</span>
              <div className="skill-items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-foot">
          <span>{String(skills.length).padStart(2, "0")} groups / {String(total).padStart(2, "0")} entries</span>
          <span>Used across the three builds above</span>
        </div>
      </div>
    </section>
  );
}
