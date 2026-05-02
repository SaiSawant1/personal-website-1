import type { ProjectAccent as Accent } from "../data/portfolio";

export default function ProjectAccent({ shape }: { shape: Accent }) {
  if (shape === "circle") {
    return (
      <svg className="project-accent" viewBox="0 0 80 80" fill="none">
        <circle
          cx="40"
          cy="40"
          r="35"
          stroke="oklch(0.78 0.14 195 / 0.15)"
          strokeWidth="1"
        />
        <circle
          cx="40"
          cy="40"
          r="25"
          stroke="oklch(0.78 0.14 195 / 0.1)"
          strokeWidth="1"
        />
        <circle cx="40" cy="40" r="5" fill="oklch(0.78 0.14 195 / 0.3)" />
      </svg>
    );
  }
  if (shape === "square") {
    return (
      <svg className="project-accent" viewBox="0 0 80 80" fill="none">
        <rect
          x="10"
          y="10"
          width="60"
          height="60"
          stroke="oklch(0.78 0.14 145 / 0.15)"
          strokeWidth="1"
        />
        <rect
          x="22"
          y="22"
          width="36"
          height="36"
          stroke="oklch(0.78 0.14 145 / 0.1)"
          strokeWidth="1"
        />
        <rect
          x="34"
          y="34"
          width="12"
          height="12"
          fill="oklch(0.78 0.14 145 / 0.3)"
        />
      </svg>
    );
  }
  return (
    <svg className="project-accent" viewBox="0 0 80 80" fill="none">
      <polygon
        points="40,8 72,60 8,60"
        stroke="oklch(0.78 0.14 75 / 0.15)"
        strokeWidth="1"
        fill="none"
      />
      <polygon
        points="40,22 60,54 20,54"
        stroke="oklch(0.78 0.14 75 / 0.1)"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="40" cy="44" r="5" fill="oklch(0.78 0.14 75 / 0.3)" />
    </svg>
  );
}
