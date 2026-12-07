import { useState } from "react";
import { profile, projects, type Project } from "../lib/content";
import { useMediaQuery } from "../hooks/useReducedMotion";
import { ArrowUpRight } from "./Icons";
import { ChatComSchematic, ShopNeticSchematic, GatewaySchematic } from "./Schematics";
import { SectionLabel } from "./SectionLabel";

function Schematic({ project }: { project: Project }) {
  if (project.id === "chatcom") return <ChatComSchematic />;
  if (project.id === "shopnetic") return <ShopNeticSchematic />;
  return <GatewaySchematic />;
}

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="project-preview" id="project-preview" aria-live="polite">
      <div className="preview-top">
        <span>Build / {project.number}</span>
        <span>{project.year} / {project.category}</span>
      </div>
      <div className="preview-body">
        <h3 className="preview-name">{project.name}</h3>
        <p className="preview-summary">{project.summary}</p>
        <div className="schematic" key={project.id}>
          <Schematic project={project} />
        </div>
        <ul className="preview-details">
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <div className="preview-bottom">
          <div className="preview-stack">
            {project.stack.map((item) => (
              <span className="stack-tag" key={item}>
                {item}
              </span>
            ))}
          </div>
          <a
            className="text-link preview-link"
            href={project.link ?? `mailto:${profile.email}?subject=${encodeURIComponent(`Walkthrough: ${project.name}`)}`}
            {...(project.link ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {project.linkLabel}
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const mobile = useMediaQuery("(max-width: 900px)");
  const activeProject = projects.find((project) => project.id === activeId) ?? projects[0];

  const onSelect = (project: Project) => {
    setActiveId(project.id);
    if (mobile) {
      setExpandedId((current) => (current === project.id ? null : project.id));
    }
  };

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="page">
        <div className="section-head">
          <SectionLabel index="03" label="Selected builds" />
          <div>
            <h2 id="work-title" className="section-title" data-reveal="heading">
              <span className="line-mask">
                <span className="line-mask-inner">Selected</span>
              </span>
              <span className="line-mask">
                <span className="line-mask-inner">
                  <em>builds.</em> Real systems.
                </span>
              </span>
            </h2>
            <p className="section-intro" data-reveal="fade">
              Backend work with a bias toward traceability: every message leaves a record, every
              route has a boundary, every permission has a reason.
            </p>
          </div>
        </div>

        <div className="projects-layout">
          <div className="project-list" role="list" aria-label="Selected projects">
            {projects.map((project) => {
              const isActive = activeId === project.id;
              const isExpanded = mobile && expandedId === project.id;

              return (
                <div key={project.id} role="listitem">
                  <button
                    type="button"
                    className={`project-row${isActive ? " is-active" : ""}`}
                    onMouseEnter={() => !mobile && setActiveId(project.id)}
                    onFocus={() => setActiveId(project.id)}
                    onClick={() => onSelect(project)}
                    aria-expanded={mobile ? isExpanded : undefined}
                    aria-pressed={mobile ? undefined : isActive}
                    aria-controls={mobile ? `project-${project.id}-detail` : "project-preview"}
                  >
                    <span className="project-row-inner">
                      <span className="project-number">{project.number}</span>
                      <span>
                        <span className="project-name">{project.name}</span>
                        <span className="project-category">{project.category}</span>
                      </span>
                      <span className="project-arrow" aria-hidden="true">
                        <ArrowUpRight />
                      </span>
                    </span>
                  </button>

                  {mobile ? (
                    <div
                      className="project-mobile-detail"
                      id={`project-${project.id}-detail`}
                      hidden={!isExpanded}
                    >
                      <p>{project.summary}</p>
                      <ul>
                        {project.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                      <div className="project-mobile-stack">
                        {project.stack.map((item) => (
                          <span className="stack-tag" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                      <a
                        className="text-link project-mobile-link"
                        href={project.link ?? `mailto:${profile.email}?subject=${encodeURIComponent(`Walkthrough: ${project.name}`)}`}
                        {...(project.link ? { target: "_blank", rel: "noreferrer" } : {})}
                      >
                        {project.linkLabel}
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <ProjectPreview project={activeProject} />
        </div>
      </div>
    </section>
  );
}
