import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects and experience by Aononto Jahan — test automation, full stack web apps, and secure systems.",
};

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projects & Experience"
          title="Things I've built"
          description="A selection of work spanning test automation, full stack development, and secure, role-based systems. Click any card for details."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}