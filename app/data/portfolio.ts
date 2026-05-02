export type TerminalLine =
  | { type: "prompt"; text: string; cursor?: boolean }
  | { type: "output"; items: TerminalOutputItem[] };

export type TerminalOutputItem =
  | { label: string; val: string }
  | { plain: string };

export type SkillCategory = {
  name: string;
  icon: string;
  tags: string[];
};

export type ProjectAccent = "circle" | "square" | "triangle";

export type Project = {
  num: string;
  name: string;
  desc: string;
  tags: string[];
  links: { label: string; href: string }[];
  accent: ProjectAccent;
};

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  bullets: string[];
};

export const identity = {
  firstName: "Sai",
  lastName: "Sawant.",
  fullName: "Sai Suhas Sawant",
  navLogo: "sai.sawant",
  role: "Full Stack Engineer",
  eyebrow: "Full Stack Engineer & Systems Builder",
  tagline: "I build things from",
  taglineEm1: "database",
  taglineMid: "to",
  taglineEm2: "deployment",
  location: "Pune, India",
  available: true,
};

export const terminalLines: TerminalLine[] = [
  { type: "prompt", text: "whoami" },
  {
    type: "output",
    items: [
      { label: "role", val: '"Full Stack Engineer"' },
      { label: "current", val: '"Docxster AI"' },
      { label: "open_to_work", val: "true" },
    ],
  },
  { type: "prompt", text: "ls ./specialties" },
  {
    type: "output",
    items: [{ plain: "backend  frontend  realtime  systems" }],
  },
  { type: "prompt", text: "_", cursor: true },
];

export const aboutCopy = {
  paragraphs: [
    {
      parts: [
        { text: "I'm a full-stack engineer who lives at the intersection of " },
        { hl: "performance" },
        { text: " and " },
        { hl: "developer experience" },
        {
          text: ". I care about shipping software that scales — both technically and in how it feels to use.",
        },
      ],
    },
    {
      parts: [
        { text: "At " },
        { hl: "Docxster AI" },
        {
          text: " I built an async thumbnail pipeline that cut cloud egress by 96%, optimized our frontend bundle from 12.3MB to 1.5MB, and integrated Gmail API + Google Pub/Sub for real-time email sync.",
        },
      ],
    },
    {
      parts: [
        { text: "Outside work I write " },
        { hl: "real-time multiplayer systems" },
        {
          text: " in Go (DoodleDuel — 1,024-buffered WebSocket channels per hub), and contribute to open source — two merged PRs in Form Bricks (9.1k★).",
        },
      ],
    },
  ],
};

export const stats = [
  { num: "2+", label: "Years Building" },
  { num: "96%", label: "Egress Cut" },
  { num: "10+", label: "Projects Shipped" },
  { num: "8.28", label: "B.Tech CGPA" },
];

export const skills: SkillCategory[] = [
  {
    name: "Frontend",
    icon: "⬡",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "Vite",
      "JavaScript",
    ],
  },
  {
    name: "Backend",
    icon: "⬡",
    tags: ["Go", "Node.js", "Express", "Gin", "C++", "Echo", "WebSockets"],
  },
  {
    name: "Data & DB",
    icon: "⬡",
    tags: [
      "PostgreSQL",
      "MySQL",
      "REST APIs",
      "Gorilla WebSocket",
      "Google Pub/Sub",
      "Gmail API",
    ],
  },
  {
    name: "DevOps & Cloud",
    icon: "⬡",
    tags: ["Docker", "AWS S3", "Vercel", "Linux", "Git", "GitHub", "NPM"],
  },
];

export const projects: Project[] = [
  {
    num: "01 / Featured",
    name: "DoodleDuel",
    desc: "Real-time multiplayer Pictionary built on Go/Echo + React 19. Bi-directional Gorilla WebSocket with 1,024-capacity buffered channels per hub, 3-tier concurrency model (sync.RWMutex + per-client goroutine pairs + room-level select loops), supporting 2–12 players per room across concurrent sessions.",
    tags: ["Go", "Echo", "React 19", "TypeScript", "WebSockets", "Zustand"],
    links: [
      { label: "GitHub →", href: "https://github.com/SaiSawant1" },
      { label: "Demo →", href: "https://vimeo.com/1083131795" },
    ],
    accent: "circle",
  },
  {
    num: "02",
    name: "Docxster Thumbnail Pipeline",
    desc: "Async thumbnail generation pipeline for PDFs, images and videos. Drove a 96% reduction in cloud egress costs and a 60% drop in load times. Plus admin dashboard with role-based access, project workflows, and analytics charts.",
    tags: ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS S3"],
    links: [{ label: "Site →", href: "https://docxster.com" }],
    accent: "square",
  },
  {
    num: "03",
    name: "Form Bricks — OSS",
    desc: "Two merged PRs in Form Bricks (9.1k★). Added dynamic randomization of form categories for multi-choice and ranking questions to reduce response bias, plus seamless copy of survey actions between dev and production environments.",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Open Source"],
    links: [
      {
        label: "Form Bricks →",
        href: "https://github.com/formbricks/formbricks",
      },
      { label: "My PRs →", href: "https://github.com/SaiSawant1" },
    ],
    accent: "triangle",
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "May 2025 — Present",
    role: "Full Stack Developer",
    company: "Docxster AI · Bangalore, India",
    bullets: [
      "Engineered an async thumbnail pipeline for PDFs, images and videos — cut cloud egress costs by 96% and significantly reduced load times.",
      "Optimized frontend bundle from 12.3 MB → 1.5 MB (88%) via Vite manual code-splitting; load completion 10.35s → 3.98s (60% faster).",
      "Integrated Gmail API with Google Pub/Sub for real-time email sync — instant detection of receipts, invoices and notifications without manual refresh.",
      "Redesigned admin dashboard with role-based access control, user management, project creation workflows and analytics charts.",
    ],
  },
  {
    period: "May 2023 — Jul 2023",
    role: "SDE Intern",
    company: "Elite Bridge · Pune, India",
    bullets: [
      "Built a Windows Administration System with a small team — researched, implemented and documented end-to-end.",
      "Applied the singleton design pattern for thread-safe single-point access throughout the application.",
      "Tech stack: C++, QT, MySQL.",
    ],
  },
  {
    period: "2021 — 2025",
    role: "B.Tech in Computer Science Engineering",
    company: "D Y Patil International University · Pune (CGPA 8.28)",
    bullets: [
      "Coursework: DSA, Operating Systems, Computer Networks, DBMS.",
      "Open-source contributor — Form Bricks (9.1k★, two merged feature PRs).",
    ],
  },
];

export const contact = {
  email: "saisawant2003@gmail.com",
  github: "https://github.com/SaiSawant1",
  linkedin: "https://linkedin.com/in/sai2003",
  resume: "/sai_resume_fullstack.pdf",
};
