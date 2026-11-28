import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { iconGradAt } from "@/data/palette";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Articles and notes by Aononto Jahan on software engineering, test automation, and AI-driven workflows.",
};

interface Post {
  title: string;
  excerpt: string;
  tag: string;
  date: string;
}

const posts: Post[] = [
  {
    title: "Getting Started with Playwright E2E Testing",
    excerpt:
      "A practical guide to building reliable end-to-end tests with the Page Object Model in TypeScript.",
    tag: "Test Automation",
    date: "Coming soon",
  },
  {
    title: "Building Secure APIs with FastAPI & JWT",
    excerpt:
      "Patterns for authentication, role-based access control, and clean project structure in FastAPI.",
    tag: "Backend",
    date: "Coming soon",
  },
  {
    title: "AI Coding Agents in a Real Workflow",
    excerpt:
      "How I use AI coding agents like Claude Code to speed up development and research without losing control.",
    tag: "AI & LLMs",
    date: "Coming soon",
  },
  {
    title: "From Monolith to Scalable Structure",
    excerpt:
      "Notes on structuring full stack applications for maintainability and long-term growth.",
    tag: "Architecture",
    date: "Coming soon",
  },
];

export default function BlogsPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Blogs"
          title="Writing & notes"
          description="Thoughts on software engineering, test automation, backend design, and AI-driven workflows. New posts are on the way."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {posts.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.08}>
              <article className="card card-hover group flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${iconGradAt(
                      i,
                    )}`}
                  >
                    {post.tag}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-muted">
                    {post.date}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-fg">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors group-hover:text-accent-4">
                  Read more
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 text-center text-sm text-muted">
            Want me to write about something specific?{" "}
            <Link href="/contact" className="link-underline">
              Let me know
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}