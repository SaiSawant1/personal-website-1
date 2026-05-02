import { skills } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills">
      <Reveal>
        <div className="section-label">Tech Stack</div>
      </Reveal>
      <Reveal as="h2" className="section-title">
        Every layer,
        <br />
        covered.
      </Reveal>
      <div className="skills-grid">
        {skills.map((cat, i) => (
          <Reveal key={cat.name} className="skill-category" delay={i * 0.1}>
            <div className="skill-cat-header">
              <div className="skill-cat-icon">{cat.icon}</div>
              <div className="skill-cat-name">{cat.name}</div>
            </div>
            <div className="skill-tags">
              {cat.tags.map((t) => (
                <span key={t} className="skill-tag">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
