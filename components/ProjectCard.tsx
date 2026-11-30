"use client";

import { useState } from "react";
import { Check, Github } from "lucide-react";
import type { Project } from "@/data/content";
import Modal from "@/components/Modal";
import Reveal from "@/components/Reveal";

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Reveal delay={index * 0.08} className="h-full">
        <div className="group relative flex h-full flex-col rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-24px_rgba(16,185,129,0.45)]">
          {/* Title */}
          <h3 className="min-h-[4rem] font-heading text-xl font-bold leading-snug text-fg">
            {project.name}
          </h3>

          {/* What I Do */}
          <div className="mt-4 min-h-[7rem]">
            <div className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-[#2ee89e]" />
              <h4 className="font-heading text-sm font-bold text-fg">What I Do:</h4>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>
          </div>

          {/* Tech stack */}
          <div className="mt-4 flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#2ee89e]" />
            <h4 className="font-heading text-sm font-bold text-fg">Tech stack:</h4>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-black transition-colors duration-300 hover:bg-gray-100"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Spacer so the CTA button sits at the same spot on every card */}
          <div className="flex-1" />

          {/* CTA */}
          <div className="mt-6 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center rounded-lg bg-[#2ee89e] px-5 py-2.5 text-sm font-semibold text-[#06121a] shadow-sm transition-all hover:brightness-105"
            >
              View Project
            </button>
          </div>
        </div>
      </Reveal>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={project.name}
      >
        <p className="text-sm leading-relaxed text-muted">{project.detail}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline mt-6"
        >
          <Github className="h-4 w-4" />
          View on GitHub
        </a>
      </Modal>
    </>
  );
}