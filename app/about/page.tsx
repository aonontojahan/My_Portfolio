import type { Metadata } from "next";
import { Download } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ExperienceItem from "@/components/ExperienceItem";
import { profile, experience, education } from "@/data/content";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name} — ${profile.title} based in ${profile.location}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="About"
            title="A little about me"
            description={profile.tagline}
          />

          <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div className="space-y-4">
                {profile.summary.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
                <a href={profile.cv} download className="btn-primary mt-2">
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card h-full">
                <h3 className="font-heading text-lg font-semibold text-fg">
                  Quick Facts
                </h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">Name</dt>
                    <dd className="font-medium text-fg">{profile.name}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">Role</dt>
                    <dd className="text-right font-medium text-fg">
                      {profile.title}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">Location</dt>
                    <dd className="font-medium text-fg">
                      {profile.location}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">Focus</dt>
                    <dd className="text-right font-medium text-fg">
                      SDET &amp; Full Stack
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section border-t border-border bg-surface/30">
        <div className="container-page">
          <SectionHeading
            eyebrow="Experience"
            title="Where I've worked"
          />
          <div className="mt-12 space-y-10">
            {experience.map((item, i) => (
              <ExperienceItem key={item.company} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Education" title="Academic background" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.08}>
                <div className="card card-hover h-full">
                  <span className="chip">{e.result}</span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-fg">
                    {e.degree}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{e.institution}</p>
                  <p className="mt-3 text-xs uppercase tracking-widest text-muted">
                    {e.group}
                    {e.board && e.board !== "—" ? ` · ${e.board} Board` : ""}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}