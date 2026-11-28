import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckSquare,
  ChevronDown,
  Download,
  MessageCircle,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects } from "@/data/content";

/* ── Approach bullets ── */
const approach = [
  {
    title: "Clean Code",
    text: "Maintainable and scalable solutions.",
  },
  {
    title: "Smart Development",
    text: "Turning ideas into applications.",
  },
  {
    title: "Test Automation",
    text: "Automating tests for reliability.",
  },
  {
    title: "Quality Assurance",
    text: "Delivering bug-free software.",
  },
  {
    title: "Reliable Engineering",
    text: "Building stable applications.",
  },
  {
    title: "Continuous Growth",
    text: "Learning and improving every day.",
  },
];

/* ── Philosophy text ── */
const philosophy = `I'm a Software Developer and Test Automation Engineer passionate about building reliable, scalable, and high-quality software solutions. I combine clean coding practices, modern development technologies, and smart test automation to deliver efficient applications and exceptional user experiences.`;

/* ── Ticker items ── */
const tickerItems = [
  "Software Engineer",
  "SDET",
  "Test Automation & Quality Engineering",
  "API & Integration Testing",
  "Playwright · Postman",
];

/* ── Process steps with icons ── */
const processSteps = [
  {
    number: "01",
    icon: "search",
    title: "Understand & Plan",
    text: "Every successful project begins with a clear understanding of its requirements. I take time to understand your business goals, project objectives, and technical expectations. I analyze the requirements, identify potential challenges, and create a structured development and testing plan to ensure the project moves in the right direction.",
  },
  {
    number: "02",
    icon: "code",
    title: "Develop & Automate",
    text: "I transform ideas and requirements into functional, user-friendly software applications using modern technologies, clean coding practices, and maintainable architecture. Alongside development, I implement automated test cases for APIs and application workflows to reduce repetitive testing, improve efficiency, and ensure consistent functionality.",
  },
  {
    number: "03",
    icon: "check",
    title: "Test, Validate & Deliver",
    text: "Quality is at the core of my development process. I perform functional, integration, and API testing to identify defects and verify application behavior. Through manual and automated testing, I validate critical workflows, ensure reliable API responses, and resolve potential issues before delivery. My goal is to deliver stable, scalable, and high-quality software that provides a dependable user experience.",
  },
];

/* ── Icon components ── */
function StepIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    search: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
    code: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
  };
  return icons[name] || icons.search;
}

export default function HomePage() {
  return (
    <>
      {/* ═══════════════════════════════════════
          HERO — Dark teal banner + portrait
          ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#1a3c40]">
        {/* Ambient glow effects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#2ee89e]/15 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[400px] rounded-full bg-[#2ee89e]/8 blur-[100px]"
        />

        <div className="container-page relative grid min-h-[320px] items-center gap-6 pb-8 pt-8 sm:min-h-[360px] lg:grid-cols-[1.3fr_0.7fr] lg:gap-6 lg:pb-12 lg:pt-10">
          {/* ── Left: Hero text + buttons ── */}
          <div className="relative z-10 lg:pl-12">
            <Reveal delay={0.05}>
              <h1 className="mt-6 font-heading text-[1.6rem] font-bold leading-[1.2] text-white sm:text-3xl lg:text-4xl">
                Hi, I&apos;m{" "}
                <span className="text-white">{profile.name}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-1 font-heading text-2xl font-bold leading-tight text-[#2ee89e] sm:text-3xl lg:text-[2.25rem]">
                {profile.title}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-[17px]">
                {profile.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2ee89e] px-8 py-3.5 text-[15px] font-semibold text-gray-900 shadow-[0_12px_28px_-8px_rgba(46,232,158,0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-8px_rgba(46,232,158,0.6)]"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-7 py-3 text-[15px] font-semibold text-white transition-all hover:border-[#2ee89e] hover:text-[#2ee89e]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Let&apos;s Connect
                </Link>
              </div>
            </Reveal>
          </div>

          {/* ── Right: Portrait with decorative frame ── */}
          <Reveal
            delay={0.08}
            className="relative flex items-end justify-center self-end"
          >
            <div className="relative w-[280px] sm:w-[320px] lg:w-[480px]">
              {/* Decorative ring behind the portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-[48%] rounded-full border-2 border-[#2ee89e]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-[48%] rounded-full border border-[#2ee89e]/10"
              />

              {/* Soft glow behind shoulders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-[48%] rounded-full bg-[#2ee89e]/15 blur-3xl"
              />

              {/* Portrait image */}
              <Image
                src={profile.photo}
                alt={`${profile.name} portrait`}
                width={800}
                height={800}
                priority
                className="relative z-10 mx-auto block h-auto w-full select-none object-cover drop-shadow-[0_12px_35px_rgba(0,0,0,0.5)]"
              />

              {/* Bottom gradient fade into the section */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#1a3c40] via-[#1a3c40]/70 to-transparent"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TICKER — Moving skills/roles
          ═══════════════════════════════════════ */}
      <div className="bg-white overflow-hidden py-4">
        <div className="flex animate-[ticker_30s_linear_infinite] whitespace-nowrap will-change-transform">
          {tickerItems.flatMap((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 px-8 text-sm font-medium text-gray-600"
            >
              {item}
              <span className="text-[#2ee89e]" aria-hidden="true">◆</span>
            </span>
          ))}
          {tickerItems.flatMap((item, i) => (
            <span
              key={i + tickerItems.length}
              className="inline-flex items-center gap-4 px-8 text-sm font-medium text-gray-600"
            >
              {item}
              <span className="text-[#2ee89e]" aria-hidden="true">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          DIVIDER — White gap
          ═══════════════════════════════════════ */}
      <div className="h-8 bg-white" />

      {/* ═══════════════════════════════════════
          ENGINEERING BETTER SOFTWARE
          ═══════════════════════════════════════ */}
      <section className="pb-16 sm:pb-20">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Left text */}
          <Reveal>
            <div>
              <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl">
                A smarter approach to software engineering.
              </h2>
              <div className="mt-7 space-y-3">
                {approach.map((item) => (
                  <div key={item.title} className="flex items-center gap-3">
                    <CheckSquare className="h-5 w-5 shrink-0 text-[#2ee89e]" />
                    <p className="text-[15px] leading-relaxed">
                      <span className="font-semibold text-gray-900">{item.title}: </span>
                      <span className="text-gray-600">{item.text}</span>
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-base leading-relaxed text-gray-600">{philosophy}</p>
            </div>
          </Reveal>

          {/* Right photo */}
          <Reveal delay={0.1}>
            <div className="flex flex-col items-center">
              <div className="overflow-hidden rounded-2xl shadow-xl w-full">
                <Image
                  src="/assets/aonontojahan.desk.png"
                  alt={`${profile.name} at work`}
                  width={600}
                  height={600}
                  className="h-auto w-full bg-gradient-to-br from-[#1a3c40] to-[#0f2b2e] object-cover"
                />
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2ee89e] px-7 py-3 text-sm font-semibold text-gray-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-[#2ee89e] hover:text-[#2ee89e]"
                >
                  Start a project
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FROM CODE TO QUALITY — Full-width 3 steps
          ═══════════════════════════════════════ */}
      <section className="pb-16 sm:pb-20 bg-white">
        <div className="container-page">
          {/* Center title */}
          <div className="text-center mb-12">
            <h3 className="font-heading text-xl font-semibold text-gray-900 sm:text-2xl">
              My Approach to Building Better Software in 3 Steps
            </h3>
          </div>

          {/* 3 Steps side by side - full width */}
          <div className="grid grid-cols-3 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                className="group relative rounded-2xl bg-white p-7 border border-gray-100 hover:border-[#2ee89e]/50 hover:shadow-2xl hover:shadow-[#2ee89e]/10 transition-all duration-500 hover:-translate-y-1.5 h-full overflow-hidden"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2ee89e] via-[#2ee89e]/60 to-transparent group-hover:from-[#2ee89e] group-hover:via-[#2ee89e] group-hover:to-[#2ee89e] transition-all duration-500" />

                {/* Number badge + title inline */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#2ee89e]/15 to-[#2ee89e]/5 text-[#2ee89e] font-bold text-xl shrink-0 group-hover:from-[#2ee89e] group-hover:to-[#2ee89e]/80 group-hover:text-white transition-all duration-500">
                    <span className="relative z-10">{step.number}</span>
                    <div className="absolute inset-0 rounded-xl border border-[#2ee89e]/20 group-hover:border-transparent transition-all duration-500" />
                  </div>
                  <h4 className="font-heading text-lg font-semibold text-gray-900 self-center group-hover:text-[#2ee89e] transition-colors duration-300">
                    {step.title}
                  </h4>
                </div>

                <p className="text-base leading-relaxed text-gray-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FAQ
          ═══════════════════════════════════════ */}
      <section className="pb-16 sm:pb-20">
        <div className="container-page">
          <Reveal>
            <div className="text-center">
              <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
                FAQ
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[15px] font-medium text-gray-700">
                Few questions client normally ask me
              </p>
            </div>
          </Reveal>
          <div className="mx-auto mt-10 max-w-6xl space-y-3">
{/* First question — always open, no dropdown */}
            <div className="w-full rounded-md bg-[#1a3c40] px-12 py-10 text-white">
              <div className="grid gap-3 sm:grid-cols-[1fr_1.6fr]">
                <span className="text-[15px] font-medium">How do we get started?</span>
                <p className="text-[15px] leading-relaxed">
                  We start by discussing your project requirements, goals, and expectations. Once I
                  understand your needs, I&apos;ll suggest a suitable approach, define the scope of
                  work, and outline the development and testing process.
                </p>
              </div>
            </div>

            {[
              { q: "What types of software projects do you work on?", a: "I work on web applications, backend systems, REST APIs, and other software solutions. My focus is on building functional, scalable, and maintainable applications that solve real-world problems." },
              { q: "Do you provide test automation services?", a: "Yes. I develop automated test scripts for APIs and application workflows to reduce repetitive testing, improve efficiency, and ensure consistent software behavior." },
              { q: "Why is software testing important?", a: "Software testing helps identify defects, prevent unexpected failures, and ensure applications work as intended. It improves reliability, usability, and overall software quality." },
              { q: "What types of testing do you perform?", a: "I work with functional testing, API testing, integration testing, and automation testing to validate application functionality and identify potential issues." },
              { q: "Which technologies and tools do you work with?", a: "I work with JavaScript, Node.js, Express.js, REST APIs, Postman, Mocha, Chai, Git, GitHub, and other tools used in software development and test automation." },
              { q: "How often will we communicate during a project?", a: "I maintain clear and consistent communication throughout the project. I'll provide progress updates, discuss important decisions, and keep you informed about development, testing, and delivery." },
            ].map((item) => (
              <details
                key={item.q}
                className="group w-full rounded-md bg-[#f6f7f9] px-12 py-6 text-gray-900 transition-colors hover:bg-[#eef0f3]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-gray-500 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BOTTOM CTA
          ═══════════════════════════════════════ */}
      <section className="pb-16 sm:pb-20">
        <div className="container-page">
          <Reveal>
            <div className="rounded-3xl bg-[#1a3c40] px-6 py-14 text-center shadow-xl sm:px-12">
              <h2 className="mx-auto font-heading text-3xl font-bold text-white sm:text-4xl whitespace-nowrap">
                Let&apos;s build something impactful together
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/75">
                Have a project in mind or an engineering opportunity?
                <br />
                I&apos;d love to hear from you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2ee89e] px-7 py-3.5 text-sm font-semibold text-gray-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Get Started today
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
