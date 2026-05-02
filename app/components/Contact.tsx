import { contact } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact">
      <Reveal className="contact-inner">
        <div className="section-label" style={{ justifyContent: "center" }}>
          Contact
        </div>
        <h2 className="contact-lead">
          Let&apos;s build
          <br />
          something <span style={{ color: "var(--cyan)" }}>great.</span>
        </h2>
        <p className="contact-sub">
          I&apos;m open to full-time engineering roles, freelance projects, and
          interesting technical problems. If you&apos;re building something
          ambitious, let&apos;s talk.
        </p>
        <div className="contact-links">
          <a href={`mailto:${contact.email}`} className="contact-link primary">
            Send Email
          </a>
          <a
            href={contact.github}
            className="contact-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={contact.linkedin}
            className="contact-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href={contact.resume}
            className="contact-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>
        </div>
      </Reveal>
    </section>
  );
}
