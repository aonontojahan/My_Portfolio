# Portfolio Website Build Plan — Aononto Jahan

## Goal
Build a professional, multi-page portfolio website for Aononto Jahan (Full Stack Developer & Software Engineer, Dhaka, Bangladesh) using Next.js + Tailwind, dark-theme-first with a light/dark toggle, mint-green accent, and smooth scroll-reveal animations. Vercel-ready.

## Confirmed Decisions
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS.
- **CV:** Real file provided by user at `public/Aonont Jahan CV.pdf`; download button points there.
- **Contact:** Links only (email, WhatsApp, location, socials) — no form, no backend.
- **Deployment:** Vercel-ready (no static export).
- **Content source of truth:** The user's real CV (Summary, Work Experience, Technical Skills, 3 real projects, Education, SDET/QA + AI focus). The original brief's 7 sample projects and 4 generic roles are dropped. Services section retained from the original brief (CV does not cover services).

## Tech / Dependencies
- `next`, `react`, `react-dom`, `typescript`, `@types/*`
- `tailwindcss`, `postcss`, `autoprefixer`
- `next-themes` (dark/light toggle, default dark)
- `framer-motion` (scroll-reveal + card animations)
- `lucide-react` (role & UI icons)
- Fonts via `next/font/google`: Inter (body), Poppins (headings)

## File Structure
```
app/
  layout.tsx            # fonts, ThemeProvider, Navbar, Footer, metadata
  page.tsx              # Home
  about/page.tsx
  projects/page.tsx
  expertise/page.tsx
  services/page.tsx
  contact/page.tsx
  globals.css           # Tailwind + CSS vars for theme/accent
components/
  Navbar.tsx            # responsive nav + theme toggle + mobile menu
  Footer.tsx            # socials, copyright
  ThemeToggle.tsx
  SectionHeading.tsx
  Reveal.tsx            # framer-motion scroll-reveal wrapper
  ProjectCard.tsx       # hover, opens modal with details + GitHub link
  ExperienceItem.tsx    # role/company/period + bullets (timeline)
  SkillGroup.tsx
  ServiceCard.tsx
  ContactLink.tsx
  Modal.tsx             # reusable accessible dialog (projects)
data/
  content.ts            # all content (bio, roles, education, projects, skills, services, socials)
public/
  Aonont Jahan CV.pdf   # user-provided
  favicon / og image (optional)
tailwind.config.ts
next.config.ts
tsconfig.json
package.json
```

## Content Model (data/content.ts)
Centralize all copy so pages stay clean (CV as source of truth):
- `summary`: CSE graduate from IUBAT specializing in Software Engineering & SDET; hands-on web dev + test automation; skilled in JS/TS/React/Python/FastAPI/PostgreSQL + Playwright/Postman/Mocha/Chai; using AI coding agents (Claude Code); expanding into Docker/Linux/CI-CD/DevOps; interested in AI-driven test automation, RAG, LLM workflows.
- `experience[]`: role, company, period, bullet points.
  - Junior Executive, SkyTech Solution — Aug 2026 – Oct 2026 (client calls/meetings, needs analysis, tailored solutions).
  - Intern Software Developer, SysTech World — Feb 2026 – Jun 2026 (Python/FastAPI backend, PostgreSQL schemas, HTML/CSS frontend, Git/GitHub).
- `projects[]` (3, with GitHub links + tech[]): SDET Journey (dMoney QA portfolio: acceptance criteria, defect reports, 30-request Postman suite/100 assertions/100% pass across 5 roles, 32 Mocha+Chai tests, Playwright TS E2E w/ POM); Secure Second Hand Marketplace (real-time WebSockets negotiation, escrow payments; Python/FastAPI/SQLAlchemy 2.0/PostgreSQL/Alembic/JWT); School Management System (role-based Admin/Teacher/Student/Guardian; records, attendance, exams/results, fees, reports; JWT access/refresh + server-side RBAC; React 19/TS/TanStack Query/Tailwind/FastAPI/SQLAlchemy 2.0/PostgreSQL/Alembic/JWT).
- `skillGroups[]`: Languages (JS, TS, Python, C, C++, Java, C#, SQL); Frameworks & APIs (FastAPI, REST, JWT Auth, SQLAlchemy, React, Next.js, TailwindCSS); Databases (PostgreSQL, MySQL); Testing & Automation (Playwright, Postman, Newman, Mocha, Chai, Functional/Integration/Regression/API); Tools & DevOps (Git, GitHub, VS Code, Linux, Docker, Kubernetes, AWS, CI/CD); Currently Learning (LangChain, RAG, AI Coding Agents, Prompt-Driven Development, LLM Workflows).
- `education[]`: B.Sc CSE IUBAT (CGPA 3.47); HSC Science Collectorate School & College, Rangpur, Dinajpur (GPA 5.00); SSC Science Bhendabari M.L High School, Rangpur, Dinajpur (GPA 5.00).
- `services[]` (from brief): Frontend Dev, FastAPI Backend, Full Stack Web Apps, Technical Consulting, Social Media Creation & Management.
- `socials[]` (platform, handle `@aonontojahan`, url), `contact` (email `aonontojahan@gmail.com`, WhatsApp `+8801723740704`, location `Dhaka, Bangladesh`).

## Design System
- Dark default; light/dark toggle persisted via `next-themes` (`attribute="class"`, `defaultTheme="dark"`).
- Accent mint `#64ffda` (CSS var `--accent`); Tailwind color token `accent`.
- Inter body, Poppins headings via CSS vars wired to Tailwind `fontFamily`.
- Background/foreground tokens adapt per theme; accessible contrast in both modes.
- Smooth scroll (`scroll-behavior: smooth`), `prefers-reduced-motion` respected.

## Pages — Content Mapping
1. **Home** — hero (name, title "Software Engineer & SDET", tagline from summary, CTA: View Projects / Download CV), short summary intro, featured projects (3 cards w/ modals), highlights strip (SDET / Full Stack / AI-focused), CTA to contact.
2. **About** — summary paragraphs, Work Experience timeline (SkyTech, SysTech with bullets), Education (BSc CSE IUBAT CGPA 3.47; HSC Science Collectorate School & College Rangpur, Dinajpur GPA 5.00; SSC Science Bhendabari M.L High School Rangpur, Dinajpur GPA 5.00), Download CV.
3. **Projects/Experience** — grid of 3 ProjectCards (SDET Journey, Secure Second Hand Marketplace, School Management System); each opens modal with description, tech tags, GitHub link.
4. **Expertise** — grouped skill chips: Languages, Frameworks & APIs, Databases, Testing & Automation, Tools & DevOps, Currently Learning.
5. **Services** — 5 ServiceCards (Frontend Dev, FastAPI Backend, Full Stack Web Apps, Technical Consulting, Social Media Creation & Management).
6. **Contact** — ContactLink blocks (Email, WhatsApp, Location) + social grid (Facebook, Instagram, X/Twitter, Threads, LinkedIn, GitHub, Pinterest, YouTube — all `@aonontojahan`) + Download CV.

## Key Implementation Notes
- `layout.tsx` wraps children with `ThemeProvider` + `Navbar` + `Footer`; sets SEO metadata (title, description, Open Graph).
- `Reveal.tsx` uses `framer-motion` `whileInView` for scroll-reveal; reduced-motion safe.
- `Modal.tsx`: accessible (focus trap, Esc to close, aria), reused by ProjectCard.
- Navbar: sticky, blurs on scroll, active-link highlight via `usePathname`, mobile hamburger menu.
- All icons from `lucide-react`; map role/service icon names in `data/content.ts`.
- WhatsApp link: `https://wa.me/8801723740704`; email: `mailto:aonontojahan@gmail.com`; socials to `https://<platform>.com/aonontojahan` (X -> x.com).
- CV button: `<a href="/Aonont Jahan CV.pdf" download>`.
- Fully responsive (mobile-first), keyboard accessible, semantic HTML.

## Validation
- `npm run build` succeeds; `npm run lint` clean.
- Manual check: all 6 routes render, theme toggle persists, modals open/close, CV downloads, nav active states, mobile menu, reduced-motion.
- Run `npm run dev` and smoke-test each page at desktop + mobile widths.

## Out of Scope
- No contact form/backend, no CMS, no auth, no comments, no analytics (can add later).
- Real CV file must be supplied by user at `public/Aonont Jahan CV.pdf`.

## Open Items
- Confirm the CV file is placed at `public/Aonont Jahan CV.pdf` before/after build (download works once present).
- Optional: provide a profile photo / OG image for hero & social sharing (not required to build).