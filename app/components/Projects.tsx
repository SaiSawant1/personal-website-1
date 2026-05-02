import { projects } from "../data/portfolio";
import ProjectAccent from "./ProjectAccent";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects">
      <div className="projects-inner">
        <Reveal>
          <div className="section-label">Projects</div>
        </Reveal>
        <Reveal as="h2" className="section-title">
          Things I&apos;ve
          <br />
          actually shipped.
        </Reveal>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.name} className="project-card" delay={i * 0.1}>
              <div className="project-num">{p.num}</div>
              <div className="project-name">{p.name}</div>
              <div className="project-desc">{p.desc}</div>
              <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t} className="project-tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
              <ProjectAccent shape={p.accent} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
