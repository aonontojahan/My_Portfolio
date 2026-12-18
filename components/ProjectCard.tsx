"use client";

import { Check, Github } from "lucide-react";
import type { Project } from "@/data/content";
import Reveal from "@/components/Reveal";

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <div className="group relative flex h-full flex-col rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-24px_rgba(16,185,129,0.45)]">
        {/* Title */}
        <h3 className="min-h-[4rem] font-heading text-xl font-bold leading-snug text-fg">
          {project.name}
        </h3>

        {/* Problem */}
        <div className="mt-4">
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#2ee89e]" />
            <h4 className="font-heading text-sm font-bold text-fg">Problem:</h4>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {project.problem}
          </p>
        </div>

        {/* Built */}
        <div className="mt-4">
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#2ee89e]" />
            <h4 className="font-heading text-sm font-bold text-fg">Built:</h4>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {project.detail}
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

        {/* Quality angle */}
        <div className="mt-4">
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#2ee89e]" />
            <h4 className="font-heading text-sm font-bold text-fg">Quality angle:</h4>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {project.quality}
          </p>
        </div>

        {/* Spacer so the CTA button sits at the same spot on every card */}
        <div className="flex-1" />

        {/* CTA */}
        <div className="mt-6 flex items-center justify-center">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#1e293b] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:text-[#2ee89e]"
          >
            View Project
          </a>
        </div>
      </div>
    </Reveal>
  );
}