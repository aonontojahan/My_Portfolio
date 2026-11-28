import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SkillGroup from "@/components/SkillGroup";
import { skillGroups } from "@/data/content";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Technical expertise and skills of Aononto Jahan — languages, frameworks, databases, testing, and DevOps.",
};

export default function ExpertisePage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Expertise"
          title="Skills & tools"
          description="A snapshot of the technologies and practices I work with, from frontend and backend to test automation and DevOps."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.title} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}