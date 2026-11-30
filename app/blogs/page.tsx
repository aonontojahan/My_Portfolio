import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

const posts: Post[] = [];

export default function BlogsPage() {
  return (
    <>
      {/* Hero — dark band */}
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-16 bg-[#1e293b] text-white">
        <div className="container-page">
          <div className="mx-auto max-w-5xl text-center">
            <Reveal>
              <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Writing & notes
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-3 text-xl font-semibold text-[#2ee89e] sm:text-2xl">
                Blogs
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pt-4 pb-12 sm:pt-6 sm:pb-16">
        <div className="container-page">
          <div className="mt-2 grid gap-6 md:grid-cols-2">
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
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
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
