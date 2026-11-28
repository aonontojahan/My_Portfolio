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
  summary: string;
  detail: string;
  tech: string[];
  github: string;
}

export interface SkillGroup {
  title: string;
  icon: IconName;
  items: string[];
}

export interface Service {
  title: string;
  description: string;
  icon: IconName;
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
  title: "A Software Developer & QA Engineer",
  tagline:
    "Computer Science & Engineering graduate and Software Developer focused on building impactful digital solutions through clean code, scalable architecture, and quality-driven engineering. Experienced in software development and test automation, with a strong focus on building reliable applications, automating testing workflows, solving complex problems, and delivering high-quality user experiences.",
  location: "Dhaka, Bangladesh",
  email: "aonontojahan@gmail.com",
  whatsapp: "+8801723740704",
  whatsappLink: "https://wa.me/8801723740704",
  cv: "/Aonont Jahan CV.pdf",
  photo: "/assets/aonontojahan.png",
  summary: [
    "Computer Science and Engineering graduate from IUBAT specializing in Software Engineering and SDET, with hands-on experience in web development and test automation.",
    "Skilled in JavaScript, TypeScript, React, Python, FastAPI, and PostgreSQL, along with Playwright, Postman, Mocha, and Chai for functional, integration, regression, and API testing.",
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
    summary:
      "End-to-end QA portfolio for dMoney with acceptance criteria, defect reports, and automated API, integration, and E2E tests.",
    detail:
      "Authored acceptance criteria and defect reports, automated a 30-request Postman suite (100 assertions, 100% pass) across 5 roles, wrote 32 Mocha + Chai integration tests, and developed Playwright (TypeScript) E2E tests using the Page Object Model.",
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
    summary:
      "Real-time electronics marketplace with WebSockets negotiation and an escrow-based payment system.",
    detail:
      "Developed a second-hand electronics marketplace where buyers and sellers negotiate in real time over WebSockets, backed by an escrow-based payment system that holds funds until both parties confirm the transaction — ensuring secure, trustworthy exchanges between strangers.",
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
    summary:
      "Role-based school management system for Admins, Teachers, Students, and Guardians with JWT auth and server-side RBAC.",
    detail:
      "Built a role-based school management system covering student records, classes, attendance, exams/results, fees, and reports — with JWT access/refresh authentication and server-side role-based access control enforcing permissions at the API layer.",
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
      "Postman",
      "Newman",
      "Mocha",
      "Chai",
      "Functional",
      "Integration",
      "Regression",
      "API Testing",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: "cloud",
    items: [
      "Git",
      "GitHub",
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
    title: "Frontend Development",
    description:
      "Modern, responsive portfolio websites with clean UI, smooth animations, and optimized performance.",
    icon: "layout",
  },
  {
    title: "FastAPI Backend Development",
    description:
      "Scalable, secure backend systems with REST APIs, authentication, and database integration.",
    icon: "server",
  },
  {
    title: "Full Stack Web Applications",
    description:
      "Complete web apps combining frontend design with powerful backend systems.",
    icon: "layers",
  },
  {
    title: "Technical Consulting",
    description:
      "Architecture, tech stack selection, and scalability advice to ship the right product.",
    icon: "briefcase",
  },
  {
    title: "Social Media Creation & Management",
    description:
      "Engaging content, brand presence, and audience growth across platforms.",
    icon: "sparkles",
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
  { label: "Expertise", href: "/expertise" },
  { label: "Services", href: "/services" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];