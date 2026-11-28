"use client";

import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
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
      <Reveal delay={index * 0.08}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="card card-hover group flex h-full w-full flex-col text-left"
        >
          <div className="flex items-start justify-between">
            <span className="text-gradient font-heading text-xs font-semibold uppercase tracking-widest">
              Project
            </span>
            <ArrowUpRight className="h-5 w-5 text-muted transition-colors group-hover:text-accent" />
          </div>
          <h3 className="mt-4 font-heading text-lg font-semibold text-fg">
            {project.name}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="chip">+{project.tech.length - 4}</span>
            )}
          </div>
        </button>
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