import { experience } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience">
      <Reveal>
        <div className="section-label">Experience</div>
      </Reveal>
      <Reveal as="h2" className="section-title">
        Where I&apos;ve
        <br />
        made my mark.
      </Reveal>
      <div className="timeline">
        {experience.map((item, i) => (
          <Reveal key={item.role} className="timeline-item" delay={i * 0.1}>
            <div className="timeline-dot" />
            <div className="timeline-period">{item.period}</div>
            <div className="timeline-role">{item.role}</div>
            <div className="timeline-company">{item.company}</div>
            <ul className="timeline-body">
              {item.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
