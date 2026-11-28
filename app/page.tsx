import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckSquare,
  Download,
  MessageCircle,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects } from "@/data/content";

/* ── Stats ── */
const stats = [
  { value: "130+", label: "AUTOMATED", sub: "ASSERTIONS" },
  { value: "3", label: "PRODUCTION", sub: "SYSTEMS" },
  { value: "2+", label: "YEARS OF", sub: "EXPERIENCE" },
];

/* ── Approach bullets ── */
const approach = [
  {
    text: "Quality-First Engineering: Automated API, integration, and E2E test suites ensuring zero regressions reach production.",
  },
  {
    text: "Scalable Architecture: React + Next.js frontends with FastAPI backends, JWT auth, and PostgreSQL — built for growth.",
  },
  {
    text: "AI-Augmented Delivery: Leveraging LLM workflows and AI coding agents to ship cleaner software faster.",
  },
];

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

        <div className="container-page relative grid min-h-[440px] items-center gap-6 pb-16 pt-14 sm:min-h-[480px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:pb-20 lg:pt-16">
          {/* ── Left: Hero text + buttons ── */}
          <div className="relative z-10">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#2ee89e]/30 bg-[#2ee89e]/10 px-4 py-1.5 text-sm font-medium text-[#2ee89e]">
                <span className="h-2 w-2 rounded-full bg-[#2ee89e] shadow-[0_0_8px_#2ee89e]" />
                Available for opportunities
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 font-heading text-[1.6rem] font-bold leading-[1.2] text-white sm:text-3xl lg:text-4xl">
                Hi, I&apos;m{" "}
                <span className="text-white">{profile.name}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-1 font-heading text-2xl font-bold leading-tight text-[#2ee89e] sm:text-3xl lg:text-[2.25rem]">
                a {profile.title}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-[17px]">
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
            className="relative flex items-end justify-center self-end lg:justify-end"
          >
            <div className="relative w-[280px] sm:w-[320px] lg:w-[400px]">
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
                className="relative z-10 mx-auto block h-auto w-full select-none object-contain drop-shadow-[0_12px_35px_rgba(0,0,0,0.5)]"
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
          STATS STRIP
          ═══════════════════════════════════════ */}
      <section className="py-12 sm:py-14">
        <div className="container-page">
          <Reveal>
            <div className="rounded-sm border-2 border-gray-200 bg-white px-6 py-8 sm:px-10 sm:py-10">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:divide-x sm:divide-gray-200">
                {stats.map((s) => (
                  <div
                    key={s.sub}
                    className="flex items-center justify-center gap-4"
                  >
                    <span className="font-heading text-4xl font-semibold text-gray-900 sm:text-5xl">
                      {s.value}
                    </span>
                    <span className="text-xs font-semibold uppercase leading-tight tracking-widest text-gray-500">
                      {s.label}
                      <br />
                      {s.sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SMARTER APPROACH
          ═══════════════════════════════════════ */}
      <section className="pb-16 sm:pb-20">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Left text */}
          <Reveal>
            <div>
              <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl">
                A smarter approach to software engineering.
              </h2>
              <ul className="mt-7 space-y-4">
                {approach.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#2ee89e]" />
                    <p className="text-[15px] leading-relaxed text-gray-600">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2ee89e] px-7 py-3 text-sm font-semibold text-gray-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-[#2ee89e] hover:text-[#2ee89e]"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right photo */}
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={profile.photo}
                alt={`${profile.name}`}
                width={600}
                height={600}
                className="h-auto w-full bg-gradient-to-br from-[#1a3c40] to-[#0f2b2e] object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURED PROJECTS
          ═══════════════════════════════════════ */}
      <section className="border-t border-gray-100 bg-gray-50/60 py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured Projects"
              description="A selection of projects spanning test automation, full stack development, and secure systems."
            />
            <Link
              href="/projects"
              className="shrink-0 text-sm font-semibold text-[#2ee89e] transition hover:underline"
            >
              All projects →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BOTTOM CTA
          ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <Reveal>
            <div className="rounded-3xl bg-[#1a3c40] px-6 py-14 text-center shadow-xl sm:px-12">
              <h2 className="mx-auto max-w-2xl font-heading text-3xl font-bold text-white sm:text-4xl">
                Let&apos;s build something impactful together
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/75">
                Have a project in mind or an engineering opportunity? I&apos;d
                love to hear from you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2ee89e] px-7 py-3.5 text-sm font-semibold text-gray-900 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
