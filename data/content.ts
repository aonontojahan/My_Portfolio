export type IconName =
  | "code"
  | "server"
  | "layers"
  | "briefcase"
  | "sparkles"
  | "layout"
  | "wrench"
  | "cloud"
  | "cpu"
  | "flask"
  | "graduation"
  | "mail"
  | "phone"
  | "map-pin"
  | "download";

export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface Project {
  name: string;
  problem: string;
  summary: string;
  detail: string;
  quality: string;
  tech: string[];
  github: string;
}

export interface SkillGroup {
  title: string;
  icon: IconName;
  items: string[];
}

export interface Service {
  tag: string;
  title: string;
  icon: IconName;
  /** "What I Do" — short description of the service */
  description: string;
  /** "What is included" checklist */
  includes: string[];
  /** e.g. "$150" */
  price?: string;
  /** "Best for" — who benefits */
  bestFor?: string;
  /** CTA button label */
  cta: string;
}

export interface Social {
  platform: string;
  handle: string;
  url: string;
}

export interface Education {
  degree: string;
  institution: string;
  group: string;
  board: string;
  result: string;
}

export const profile = {
  name: "Aononto Jahan",
  title: "Software Developer & SDET",
  tagline:
    "I build reliable web applications and APIs — then test them like they matter. As a Computer Science & Engineering graduate and Software Developer & SDET, I combine clean code, scalable backend systems, and automated testing to ship software with confidence.",
  location: "Uttara, Dhaka, Bangladesh",
  email: "aonontojahan@gmail.com",
  whatsapp: "+8801723740704",
  whatsappLink: "https://wa.me/8801723740704",
  cv: "/assets/Aononto Jahan's CV.pdf",
  photo: "/assets/aonontojahan.png",
  summary: [
    "Computer Science & Engineering graduate and Software Developer & SDET with hands-on experience building web applications, REST APIs, and database-driven systems — and validating them through API, functional, regression, and automated end-to-end testing.",
    "Skilled in JavaScript, TypeScript, React, Next.js, Python, FastAPI, and PostgreSQL, along with Playwright, Cypress, Postman, Newman, Mocha, Chai, and Jira for functional, integration, regression, API, and end-to-end testing. I use GitHub Actions to keep CI checks consistent on every release.",
    "Comfortable using AI coding agents (e.g., Claude Code) for development and research, and currently expanding into Docker, Linux, CI/CD, and DevOps. Strong interest in AI-driven test automation, RAG systems, and LLM workflows.",
  ],
  highlights: [
    "SDET & Test Automation",
    "Full Stack Development",
    "AI-Driven Workflows",
  ],
};

export const experience: Experience[] = [
  {
    role: "Junior Executive",
    company: "SkyTech Solution",
    period: "Aug 2026 – Oct 2026",
    bullets: [
      "Engaged directly with foreign clients through calls and online meetings, identified their niche and business requirements, and recommended tailored solutions aligned with the company's service offerings.",
    ],
  },
  {
    role: "Intern Software Developer",
    company: "SysTech World",
    period: "Feb 2026 – Jun 2026",
    bullets: [
      "Built and maintained backend features using Python and FastAPI, designed PostgreSQL schemas, and contributed to frontend pages with HTML and CSS — all version-controlled with Git and GitHub.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "SDET Journey — Test Automation Portfolio",
    problem:
      "dMoney needed repeatable QA coverage across roles, APIs, and critical user flows — not one-off manual checks.",
    summary:
      "End-to-end QA portfolio for dMoney with acceptance criteria, defect reports, and automated API, integration, and E2E tests.",
    detail:
      "Authored acceptance criteria and defect reports, automated a 30-request Postman suite (100 assertions, 100% pass) across 5 roles, wrote 32 Mocha + Chai integration tests, and developed Playwright (TypeScript) E2E tests using the Page Object Model.",
    quality:
      "100% pass on the 30-request Postman suite (100 assertions), 32 Mocha + Chai integration tests, and Playwright E2E tests built on the Page Object Model.",
    tech: [
      "Postman",
      "Newman",
      "JavaScript",
      "Mocha",
      "Chai",
      "Playwright",
      "TypeScript",
      "Node.js",
      "Git",
    ],
    github: "https://github.com/aonontojahan",
  },
  {
    name: "Secure Second Hand Marketplace for Electronics",
    problem:
      "Buying and selling second-hand electronics online needs trust between strangers — especially at the payment step.",
    summary:
      "Real-time electronics marketplace with WebSockets negotiation and an escrow-based payment system.",
    detail:
      "Developed a second-hand electronics marketplace where buyers and sellers negotiate in real time over WebSockets, backed by an escrow-based payment system that holds funds until both parties confirm the transaction — ensuring secure, trustworthy exchanges between strangers.",
    quality:
      "Funds stay in escrow until both parties confirm, so the riskiest step — payment between strangers — is validated before release.",
    tech: [
      "Python",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL",
      "Alembic",
      "JWT",
    ],
    github: "https://github.com/aonontojahan",
  },
  {
    name: "School Management System (SMS)",
    problem:
      "Schools need one system for admins, teachers, students, and guardians — without permission leaks between roles.",
    summary:
      "Role-based school management system for Admins, Teachers, Students, and Guardians with JWT auth and server-side RBAC.",
    detail:
      "Built a role-based school management system covering student records, classes, attendance, exams/results, fees, and reports — with JWT access/refresh authentication and server-side role-based access control enforcing permissions at the API layer.",
    quality:
      "Server-side RBAC enforces permissions at the API layer, with JWT access/refresh authentication protecting every role's workflows.",
    tech: [
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL",
      "Alembic",
      "JWT",
    ],
    github: "https://github.com/aonontojahan",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: "code",
    items: [
      "JavaScript",
      "TypeScript",
      "Python",
      "C",
      "C++",
      "Java",
      "C#",
      "SQL",
    ],
  },
  {
    title: "Frameworks & APIs",
    icon: "layers",
    items: [
      "FastAPI",
      "REST APIs",
      "JWT Auth",
      "SQLAlchemy",
      "React",
      "Next.js",
      "TailwindCSS",
    ],
  },
  {
    title: "Databases",
    icon: "server",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    title: "Testing & Automation",
    icon: "flask",
    items: [
      "Playwright",
      "Cypress",
      "Postman",
      "Newman",
      "Mocha",
      "Chai",
      "Jira",
      "Functional",
      "Integration",
      "Regression",
      "API Testing",
      "End-to-End Testing",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: "cloud",
    items: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "VS Code",
      "Linux",
      "Docker",
      "Kubernetes",
      "AWS",
      "CI/CD",
    ],
  },
  {
    title: "Currently Learning",
    icon: "cpu",
    items: [
      "LangChain",
      "RAG",
      "AI Coding Agents",
      "Prompt-Driven Development",
      "LLM Workflows",
    ],
  },
];

export const services: Service[] = [
  {
    tag: "SVC-01",
    title: "Frontend Development",
    icon: "layout",
    description:
      "Build modern, responsive, and accessible web interfaces with clean UI, smooth animations, and optimized performance.",
    includes: [
      "Responsive layout & design",
      "Component-based architecture",
      "Smooth animations & interactions",
      "Cross-browser compatibility",
      "Performance optimization",
      "Accessibility best practices",
      "SEO-friendly markup",
      "Deployment & handoff",
    ],
    price: "$150",
    bestFor:
      "Portfolio websites, landing pages, SaaS dashboards, and marketing sites.",
    cta: "Build My Frontend",
  },
  {
    tag: "SVC-02",
    title: "FastAPI Backend Development",
    icon: "server",
    description:
      "Design scalable, secure backend systems with REST APIs, authentication, and database integration.",
    includes: [
      "REST API design",
      "Authentication & JWT",
      "Database schema design",
      "SQLAlchemy models",
      "Input validation with Pydantic",
      "Database migrations (Alembic)",
      "Error handling & logging",
      "API documentation",
    ],
    price: "$200",
    bestFor:
      "Startups & teams needing a reliable API to power their apps.",
    cta: "Build My API",
  },
  {
    tag: "SVC-03",
    title: "Full Stack Web Applications",
    icon: "layers",
    description:
      "Deliver complete web apps combining a polished frontend with a powerful backend and database.",
    includes: [
      "Frontend & backend integration",
      "React / Next.js frontend",
      "FastAPI + PostgreSQL backend",
      "User authentication",
      "Role-based access control",
      "Database design & queries",
      "Responsive UI",
      "Deployment & testing",
    ],
    price: "$400",
    bestFor:
      "Businesses and founders who need a complete, production-ready web app.",
    cta: "Build My App",
  },
  {
    tag: "SVC-04",
    title: "Test Automation",
    icon: "flask",
    description:
      "Automate API and end-to-end testing to catch regressions before your users do — and make every release safer.",
    includes: [
      "Test strategy & planning",
      "API test automation",
      "End-to-end test automation",
      "Playwright / Postman suites",
      "CI integration",
      "Regression coverage",
      "Test reporting",
      "Bug documentation",
    ],
    price: "$150",
    bestFor:
      "Teams seeking reliable, automated quality gates for every release.",
    cta: "Automate My Tests",
  },
  {
    tag: "SVC-05",
    title: "Technical Consulting",
    icon: "briefcase",
    description:
      "Get expert guidance on architecture, tech stack, and scalability so you ship the right product.",
    includes: [
      "Architecture review",
      "Tech stack recommendations",
      "Scalability planning",
      "Code review",
      "Performance audit",
      "Security considerations",
      "Roadmap planning",
      "Implementation guidance",
    ],
    price: "$100",
    bestFor:
      "Teams validating an idea or planning a new system before building.",
    cta: "Book a Session",
  },
  {
    tag: "SVC-06",
    title: "Launch Content & Social Media Support",
    icon: "sparkles",
    description:
      "Turn your product work into clear launch content: feature announcements, demo posts, portfolio updates, and consistent social content that supports your brand without distracting from the product.",
    includes: [
      "Launch content planning",
      "Feature & demo post creation",
      "Portfolio & project updates",
      "Consistent posting schedule",
      "Profile & bio polish",
      "Brand consistency",
      "Technical content ideas",
      "Basic performance review",
    ],
    price: "$80",
    bestFor:
      "Founders, developers, and small teams launching a product, portfolio, or technical service.",
    cta: "Launch With Content",
  },
];

export const education: Education[] = [
  {
    degree: "B.Sc in Computer Science & Engineering",
    institution:
      "IUBAT – International University of Business Agriculture & Technology",
    group: "CSE",
    board: "—",
    result: "CGPA 3.47",
  },
  {
    degree: "HSC (Science)",
    institution: "Collectorate School & College, Rangpur",
    group: "Science",
    board: "Dinajpur",
    result: "GPA 5.00",
  },
  {
    degree: "SSC (Science)",
    institution: "Bhendabari M.L High School, Rangpur",
    group: "Science",
    board: "Dinajpur",
    result: "GPA 5.00",
  },
];

export const socials: Social[] = [
  { platform: "GitHub", handle: "@aonontojahan", url: "https://github.com/aonontojahan" },
  { platform: "LinkedIn", handle: "@aonontojahan", url: "https://linkedin.com/in/aonontojahan" },
  { platform: "Facebook", handle: "@aonontojahan", url: "https://facebook.com/aonontojahan" },
  { platform: "Instagram", handle: "@aonontojahan", url: "https://instagram.com/aonontojahan" },
  { platform: "X / Twitter", handle: "@aonontojahan", url: "https://x.com/aonontojahan" },
  { platform: "Threads", handle: "@aonontojahan", url: "https://threads.net/@aonontojahan" },
  { platform: "Pinterest", handle: "@aonontojahan", url: "https://pinterest.com/aonontojahan" },
  { platform: "YouTube", handle: "@aonontojahan", url: "https://youtube.com/@aonontojahan" },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];