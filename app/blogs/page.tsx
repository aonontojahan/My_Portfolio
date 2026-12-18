import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Notes from my journey as a developer and SDET — project lessons, testing ideas, internship experiences, and practical things I learn while building software.",
};

interface Post {
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
  body: string;
}

function readTime(post: Post) {
  const words = `${post.excerpt} ${post.body}`.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

const posts: Post[] = [
  {
    title: "My OIB-SIP Internship Experience at Oasis Infobyte",
    excerpt:
      "From a calculator and tribute page to a to-do app and login system, here's how small projects strengthened my web development foundation.",
    body: "As a Computer Science and Engineering graduate, I am continuously looking for opportunities to strengthen my technical foundation and gain practical experience. I had the opportunity to participate in the Oasis Infobyte Summer Internship Program (OIB-SIP) in the Web Development and Designing track. As part of Level 2, I worked on four projects: a Calculator, a Tribute Page, a To-Do Web App, and a Login Authentication System.",
    tags: ["Web Development", "Internship", "JavaScript", "Projects"],
    date: "July 2025",
  },
];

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
          <Reveal>
            <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted">
              Notes from my journey as a developer and SDET — project lessons,
              testing ideas, internship experiences, and practical things I
              learn while building software.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {posts.map((post, i) => (
              <Reveal key={post.title} delay={i * 0.08}>
                <article className="card card-hover group flex h-full flex-col text-left">
                  <h3 className="mt-4 font-heading text-xl font-semibold text-fg">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted">
                    {post.date} · {readTime(post)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-black"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                                    <div className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    <p className="mb-2">{post.excerpt}</p>
                    <p className="mb-2">{post.body}</p>
                  </div>
                  <a
                    href="https://medium.com/@aonontojahan/my-oib-sip-internship-experience-at-oasis-infobyte-37bd4006a6ae"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center rounded-full bg-[#1e293b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:text-[#2ee89e] shadow-sm"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </a>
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#2ee89e] px-7 py-3.5 text-sm font-semibold text-gray-900 shadow-md transition-all hover:bg-[#2ee89e] hover:text-white sm:inline-flex"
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
