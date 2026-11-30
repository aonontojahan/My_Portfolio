import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { profile } from "@/data/content";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name} — ${profile.title} based in ${profile.location}.`,
};

const approachSteps = [
  "Understand",
  "Strategize",
  "Execute",
  "Measure",
  "Optimize",
  "Grow",
];

type Tool = { name: string; color: string };

const toolCategories: {
  title: string;
  gradient: string;
  items: Tool[];
}[] = [
  {
    title: "Programming Languages",
    gradient: "linear-gradient(135deg, #3b82f6, #4f46e5)",
    items: [
      { name: "Python", color: "#3776ab" },
      { name: "C", color: "#00599c" },
      { name: "C++", color: "#00599c" },
      { name: "Java", color: "#b07219" },
      { name: "SQL", color: "#4479a1" },
    ],
  },
  {
    title: "Frontend",
    gradient: "linear-gradient(135deg, #f97316, #ef4444)",
    items: [
      { name: "HTML", color: "#e34c26" },
      { name: "CSS", color: "#1572b6" },
      { name: "JavaScript", color: "#b8930b" },
      { name: "React", color: "#0891b2" },
      { name: "Next.js", color: "#111827" },
      { name: "Tailwind", color: "#06b6d4" },
    ],
  },
  {
    title: "Backend",
    gradient: "linear-gradient(135deg, #10b981, #0d9488)",
    items: [
      { name: "FastAPI", color: "#059669" },
      { name: "SQLAlchemy", color: "#b91c1c" },
      { name: "Pydantic", color: "#db2777" },
      { name: "Alembic", color: "#6366f1" },
      { name: "JWT", color: "#475569" },
      { name: "Uvicorn", color: "#0d9488" },
    ],
  },
  {
    title: "Database",
    gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    items: [
      { name: "PostgreSQL", color: "#336791" },
      { name: "MySQL", color: "#00758f" },
    ],
  },
  {
    title: "Tools",
    gradient: "linear-gradient(135deg, #6b7280, #374151)",
    items: [
      { name: "Git", color: "#f05032" },
      { name: "GitHub", color: "#24292e" },
      { name: "Actions", color: "#2088ff" },
      { name: "VS Code", color: "#007acc" },
      { name: "Figma", color: "#f24e1e" },
      { name: "Vercel", color: "#111827" },
      { name: "Windows", color: "#0078d6" },
      { name: "Ubuntu", color: "#e95420" },
    ],
  },
  {
    title: "Testing",
    gradient: "linear-gradient(135deg, #f43f5e, #dc2626)",
    items: [
      { name: "Playwright", color: "#2e1f8f" },
      { name: "Cypress", color: "#17202c" },
      { name: "Mocha", color: "#8d6748" },
      { name: "Chai", color: "#a30701" },
      { name: "Postman", color: "#ff6c37" },
      { name: "Newman", color: "#c7365f" },
      { name: "Jira", color: "#0052cc" },
    ],
  },
  {
    title: "Currently Exploring",
    gradient: "linear-gradient(135deg, #fbbf24, #ea580c)",
    items: [
      { name: "Docker", color: "#2496ed" },
      { name: "AWS", color: "#d97706" },
      { name: "Kubernetes", color: "#326ce5" },
      { name: "CI/CD", color: "#2088ff" },
      { name: "TensorFlow", color: "#ff6f00" },
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero — dark band */}
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-16 bg-[#1e293b] text-white">
        <div className="container-page">
          <div className="mx-auto max-w-5xl text-center">
            <Reveal>
              <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Hi, I&apos;m {profile.name}
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-3 text-xl font-semibold text-[#2ee89e] sm:text-2xl">
                {profile.title}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Body — bio + What I Do + Approach + photo */}
      <section className="pt-16 pb-16 sm:pt-24 sm:pb-16 bg-[#f8fafc]">
        <div className="container-page">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            {/* Row 1: Bio text full width */}
            <div className="lg:col-span-12 space-y-10">
              <Reveal>
                <div className="space-y-5 text-muted leading-relaxed">
                  <p className="text-lg">
                    I help businesses build reliable web applications, develop scalable APIs, and deliver high-quality digital products through software development and quality engineering. As a Software Developer & SDET Engineer, I specialize in building responsive web applications, backend APIs, database-driven systems, and automated testing solutions. My technical toolkit includes JavaScript, TypeScript, React, Python, FastAPI, PostgreSQL, Playwright, and Postman.
                  </p>
                  <p className="text-lg">
                    As {profile.title}, I focus on writing maintainable code, validating application functionality, identifying defects, and improving software reliability through effective testing and automation.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Row 2: What I Do (left) + Photo (right) */}
            <div className="lg:col-span-8 space-y-10">
              <Reveal delay={0.08}>
                <div>
                  <h2 className="font-heading text-3xl font-bold text-fg mb-6">
                    What I Do
                  </h2>
                  <div className="space-y-8">
                    <div>
                      <p className="font-heading text-xl font-semibold text-fg">
                        01. Software Development
                      </p>
                      <p className="mt-1 text-lg leading-relaxed">
                        Building reliable, maintainable software solutions with
                        clean code, efficient architecture, and modern
                        development practices.
                      </p>
                      <p className="mt-2 text-base text-[#10b981] font-medium">
                        JavaScript • TypeScript • Python • Problem Solving •
                        AI-Assisted Development
                      </p>
                    </div>
                    <div>
                      <p className="font-heading text-xl font-semibold text-fg">
                        02. Web Development
                      </p>
                      <p className="mt-1 text-lg leading-relaxed">
                        Developing responsive, user-friendly web applications
                        with modern frontend technologies and scalable backend
                        systems.
                      </p>
                      <p className="mt-2 text-base text-[#10b981] font-medium">
                        React • FastAPI • REST APIs • PostgreSQL • SQLAlchemy
                      </p>
                    </div>
                    <div>
                      <p className="font-heading text-xl font-semibold text-fg">
                        03. Software Testing & QA
                      </p>
                      <p className="mt-1 text-lg leading-relaxed">
                        Ensuring software quality through systematic testing,
                        test case design, functional validation, and defect
                        identification.
                      </p>
                      <p className="mt-2 text-base text-[#10b981] font-medium">
                        Manual Testing • Functional Testing • Integration
                        Testing • Regression Testing • API Testing
                      </p>
                    </div>
                    <div>
                      <p className="font-heading text-xl font-semibold text-fg">
                        04. Test Automation Engineering
                      </p>
                      <p className="mt-1 text-lg leading-relaxed">
                        Designing and implementing automated tests to validate
                        application functionality, improve test coverage, and
                        ensure reliable software releases.
                      </p>
                      <p className="mt-2 text-base text-[#10b981] font-medium">
                        Playwright • Mocha • Chai • API Automation • End-to-End
                        Testing
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Photo column — right side of What I Do */}
            <div className="lg:col-span-4 flex items-start justify-center">
              <Reveal delay={0.1} className="-mt-8 lg:mt-20">
                <Image
                  src="/assets/aonontojahan.png"
                  alt={profile.name}
                  width={500}
                  height={600}
                  className="object-cover rounded-2xl"
                  priority
                />
              </Reveal>
            </div>

            {/* Row 3: Consulting & Collaboration — full width */}
            <div className="lg:col-span-12 space-y-10">
              <Reveal delay={0.16}>
                <div className="space-y-4 text-muted leading-relaxed">
                  <p className="text-lg">
                    <span className="font-semibold text-fg">
                      Consulting & Collaboration:
                    </span>{" "}
                    Have a project in mind or looking for someone to bring your ideas to life? I&apos;d love to hear about your vision and explore how we can work together. Whether you&apos;re planning a new web application, improving an existing system, or enhancing software quality through testing and automation, I&apos;m always open to new opportunities and collaborations. My focus is on delivering practical, business-oriented solutions that solve real-world problems, improve efficiency, and create measurable value. I look forward to connecting, collaborating, and building something meaningful together!
                  </p>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* Tools & Technologies — light gray band */}
      <section className="pt-8 pb-24 sm:pt-16 sm:pb-32 bg-[#f8fafc]">
        <div className="container-page">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center space-y-4 mb-16">
              <h2 className="font-heading text-2xl font-bold text-fg sm:text-3xl">
                Tools & Technologies
              </h2>
              <p className="text-muted">
                The tools and technologies I use to build reliable analytics,
                optimize marketing performance, and turn data into actionable
                insights.
              </p>
            </div>
          </Reveal>

          {/* Cards — 4 on row 1, 3 centered on row 2 — all identical size */}
          <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-12 gap-6">
            {toolCategories.map((cat, i) => (
              <Reveal
                key={cat.title}
                delay={i * 0.05}
                className={
                  i < 4
                    ? "lg:col-span-3"
                    : i === 4
                      ? "lg:col-span-4 lg:col-start-1"
                      : i === 5
                        ? "lg:col-span-4 lg:col-start-5"
                        : "lg:col-span-4 lg:col-start-9"
                }
              >
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2ee89e]/50 hover:shadow-[0_20px_45px_-24px_rgba(16,185,129,0.45)]">
                  {/* Top accent line */}
                  <span
                    className="block h-1 w-full opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: cat.gradient }}
                  />

                  <div className="flex flex-1 flex-col p-6">
                    {/* Header */}
                    <div className="mb-4 flex items-start gap-3">
                      <span
                        className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ background: cat.gradient }}
                      />
                      <h3 className="font-heading text-[15px] font-bold leading-snug text-fg">
                        {cat.title}
                      </h3>
                    </div>

                    {/* Divider */}
                    <div className="mb-5 h-px w-full bg-gradient-to-r from-[#e2e8f0] to-transparent" />

                    {/* Tech badges — wrapped flex */}
                    <div className="flex-1 flex flex-wrap gap-3 content-start">
                      {cat.items.map((item) => (
                        <span
                          key={item.name}
                          className="inline-flex items-center rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold tracking-tight text-white transition-all duration-300 transform group-hover:scale-110 group-hover:-translate-y-1"
                          style={{
                            backgroundColor: item.color,
                            boxShadow: `0 0 10px ${item.color}33`,
                          }}
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — bright green rounded banner */}
      <section className="pt-8 pb-16 sm:pt-12 sm:pb-16 bg-[#10b981] text-white">
        <div className="container-page">
          <Reveal>
            <div
              className="mx-auto max-w-4xl rounded-3xl p-6 sm:p-8 text-center bg-[#10b981] text-white"
            >
              <p className="text-lg sm:text-xl leading-relaxed mb-8">
                Whether you&apos;re looking to bring a new idea to life, build
                a modern web application, improve an existing system, or ensure
                your software performs reliably, I&apos;m here to help. I work
                closely with clients to understand their goals, solve
                technical challenges, and deliver practical software solutions
                that improve efficiency, enhance user experience, and support
                business growth.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#10b981] px-8 py-3.5 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Let&apos;s Work Together
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}