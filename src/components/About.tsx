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
              I’m an ISE student at SIT. Most of my work is backend: authentication, message
              delivery, service routing and the records behind each request.
            </p>
          </div>
        </div>

        <div className="about-grid">
          <div>
            <blockquote className="about-quote" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">When something</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">fails, the trail</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">should tell you where.</span>
              </span>
            </blockquote>

            <div className="about-copy">
              <p>
                I’m Yash, an Information Science engineering student at Siddaganga Institute of
                Technology. I work in Java and Spring Boot on real-time messaging, authentication
                boundaries, service routing and the data models behind them.
              </p>
              <p>
                The three projects here cover a WebSocket chat backend, a multi-role commerce API
                and an API gateway. All three depend on clear ownership, reliable state and logs
                that show what happened.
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
