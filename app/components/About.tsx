import { aboutCopy, identity, stats } from "../data/portfolio";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about">
      <div className="about-grid">
        <Reveal className="about-text">
          <div className="section-label">About</div>
          <h2 className="section-title">
            Turning complexity into
            <br />
            clean systems.
          </h2>
          {aboutCopy.paragraphs.map((p, i) => (
            <p key={i}>
              {p.parts.map((part, j) =>
                "hl" in part ? (
                  <span key={j} className="hl">
                    {part.hl}
                  </span>
                ) : (
                  <span key={j}>{part.text}</span>
                )
              )}
            </p>
          ))}
          <div className="about-stats">
            {stats.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="code-block" delay={0.2}>
          <div className="code-line">
            <span className="ln">1</span>
            <span>
              <span className="kw">const</span>{" "}
              <span className="prop">engineer</span> = {"{"}
            </span>
          </div>
          <div className="code-line">
            <span className="ln">2</span>
            <span>
              {"  "}
              <span className="prop">name</span>:{" "}
              <span className="str">&quot;{identity.fullName}&quot;</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="ln">3</span>
            <span>
              {"  "}
              <span className="prop">role</span>:{" "}
              <span className="str">&quot;{identity.role}&quot;</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="ln">4</span>
            <span>
              {"  "}
              <span className="prop">location</span>:{" "}
              <span className="str">&quot;{identity.location}&quot;</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="ln">5</span>
            <span>
              {"  "}
              <span className="prop">focus</span>: [
            </span>
          </div>
          <div className="code-line">
            <span className="ln">6</span>
            <span>
              {"    "}
              <span className="str">&quot;real-time systems&quot;</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="ln">7</span>
            <span>
              {"    "}
              <span className="str">&quot;api design&quot;</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="ln">8</span>
            <span>
              {"    "}
              <span className="str">&quot;perf optimization&quot;</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="ln">9</span>
            <span>{"  ]"},</span>
          </div>
          <div className="code-line">
            <span className="ln">10</span>
            <span>
              {"  "}
              <span className="prop">available</span>:{" "}
              <span className="kw">{String(identity.available)}</span>,{" "}
              <span className="cm">{`//`} open to roles</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">11</span>
            <span>{"};"}</span>
          </div>
          <div className="code-line">
            <span className="ln">12</span>
            <span></span>
          </div>
          <div className="code-line">
            <span className="ln">13</span>
            <span>
              <span className="fn">console</span>.<span className="fn">log</span>
              (
            </span>
          </div>
          <div className="code-line">
            <span className="ln">14</span>
            <span>
              {"  "}
              <span className="str">{"`Let's build something great`"}</span>
            </span>
          </div>
          <div className="code-line">
            <span className="ln">15</span>
            <span>);</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
