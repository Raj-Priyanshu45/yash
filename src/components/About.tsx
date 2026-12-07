import { profile } from "../lib/content";
import { SectionLabel } from "./SectionLabel";

export function About() {
  return (
    <section id="profile" className="section" aria-labelledby="profile-title">
      <div className="page">
        <div className="section-head">
          <SectionLabel index="01" label="Profile" />
          <div>
            <h2 id="profile-title" className="section-title" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">Backend systems,</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">
                  built to be <em>understood.</em>
                </span>
              </span>
            </h2>
            <p className="section-intro" data-reveal="fade">
              I like the parts users rarely see but always feel: identity boundaries that hold,
              messages that arrive live and gateways that stay calm under load.
            </p>
          </div>
        </div>

        <div className="about-grid">
          <div>
            <blockquote className="about-quote" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">Reliability is a</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">design decision,</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">
                  not a <em>retrofit.</em>
                </span>
              </span>
            </blockquote>

            <div className="about-copy">
              <p>
                I’m Yash, an Information Science engineering student at Siddaganga Institute of
                Technology. I work in Java and Spring Boot, building the parts users rarely see:
                real-time messaging, authentication boundaries, service routing and the data models
                that hold it all together.
              </p>
              <p>
                My work sits between reliability and clarity — a chat backend that keeps every
                message in its room, a commerce API that respects every role, an API gateway that
                limits and traces every routed call. Good systems explain themselves when something
                goes wrong.
              </p>
            </div>
          </div>

          <dl className="about-facts" aria-label="Profile details">
            <div className="fact-row" data-fact-row>
              <dt>Based</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="fact-row" data-fact-row>
              <dt>Studying</dt>
              <dd>B.E. ISE / SIT</dd>
            </div>
            <div className="fact-row" data-fact-row>
              <dt>CGPA</dt>
              <dd>{profile.education.cgpa} / 10</dd>
            </div>
            <div className="fact-row" data-fact-row>
              <dt>Focus</dt>
              <dd>Spring Boot · WebSocket · distributed systems</dd>
            </div>
            <div className="fact-row" data-fact-row>
              <dt>Involvement</dt>
              <dd>AI Brewary · Quizzing</dd>
            </div>
          </dl>
        </div>

        <div className="about-diagram" data-reveal="fade">
          <div className="diagram-top mono">
            <span>Signal path / how the work behaves</span>
            <span>Request → trace</span>
          </div>
          <div className="diagram-flow">
            <span className="diagram-line" data-schematic-line aria-hidden="true" />
            <div className="diagram-node">
              <strong>01 / Request</strong>
              <span>REST, WebSocket or routed API traffic enters the system.</span>
            </div>
            <div className="diagram-node">
              <strong>02 / Identity</strong>
              <span>JWT, OAuth2 and role checks establish the boundary.</span>
            </div>
            <div className="diagram-node">
              <strong>03 / Route</strong>
              <span>Gateway policy applies limits, fallbacks and routing.</span>
            </div>
            <div className="diagram-node">
              <strong>04 / Observe</strong>
              <span>Tracing and events make the path legible.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
