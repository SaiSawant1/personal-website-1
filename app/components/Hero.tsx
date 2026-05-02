"use client";

import { identity } from "../data/portfolio";
import Terminal from "./Terminal";

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-grid-bg" aria-hidden />
      <div className="hero-glow" aria-hidden />
      <div className="hero-glow-2" aria-hidden />

      <div className="hero-content">
        <div className="hero-eyebrow">{identity.eyebrow}</div>

        <h1 className="hero-name">
          {identity.firstName}
          <br />
          <span className="accent">{identity.lastName}</span>
        </h1>

        <p className="hero-title-line">
          {identity.tagline} <em>{identity.taglineEm1}</em>{" "}
          {identity.taglineMid} <em>{identity.taglineEm2}</em>.
        </p>

        <Terminal />

        <div className="hero-cta">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn-ghost">
            Get in Touch
          </a>
        </div>
      </div>

      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-hint-line" />
      </div>
    </section>
  );
}
