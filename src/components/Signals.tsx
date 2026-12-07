import { signals } from "../lib/content";
import { SectionLabel } from "./SectionLabel";

export function Signals() {
  return (
    <section id="signals" className="section signals-section" aria-labelledby="signals-title">
      <div className="page">
        <div className="section-head">
          <SectionLabel index="06" label="Recorded signals" />
          <div>
            <h2 id="signals-title" className="section-title" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">Evidence,</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">
                  not <em>adjectives.</em>
                </span>
              </span>
            </h2>
            <p className="section-intro" data-reveal="fade">
              A short record of involvement and academic work: events coordinated, students
              reached and a foundation kept in good standing.
            </p>
          </div>
        </div>

        <div className="signals-grid">
          {signals.map((signal) => (
            <div className="signal-card" key={signal.label}>
              <p className="signal-value">{signal.value}</p>
              <p className="signal-label">{signal.label}</p>
              <p className="signal-note">{signal.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
