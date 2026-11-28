import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects } from "@/data/content";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
        </div>
        <div className="container-page flex min-h-[80vh] flex-col justify-center py-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Available for opportunities
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-3xl font-heading text-4xl font-bold leading-tight tracking-tight text-fg sm:text-6xl">
              Hi, I&apos;m{" "}
              <span className="text-accent">{profile.name}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 font-heading text-lg text-fg/90 sm:text-xl">
              {profile.title}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/projects" className="btn-primary">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={profile.cv} download className="btn-outline">
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 text-accent" />
              {profile.location}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="border-y border-border bg-surface/40">
        <div className="container-page grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {profile.highlights.map((h, i) => (
            <Reveal key={h} delay={i * 0.08}>
              <div className="flex items-center justify-center gap-3 py-6 sm:py-8">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-heading text-sm font-medium text-fg sm:text-base">
                  {h}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured Projects"
              description="A selection of projects spanning test automation, full stack development, and secure systems."
            />
            <Link
              href="/projects"
              className="link-underline shrink-0 text-sm font-medium"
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

      {/* CTA */}
      <section className="section">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-14 text-center sm:px-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
              >
                <div className="absolute left-1/2 top-1/2 h-72 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[100px]" />
              </div>
              <h2 className="mx-auto max-w-2xl font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                Let&apos;s build something impactful together
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">
                Have a project in mind or an opportunity? I&apos;d love to hear
                from you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btn-primary">
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={profile.cv} download className="btn-outline">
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