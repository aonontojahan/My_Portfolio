import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { services } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services offered by Aononto Jahan — frontend development, FastAPI backends, full stack web apps, consulting, and social media management.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Services"
            title="How I can help"
            description="From pixel-perfect frontends to robust backends and beyond — tailored solutions to bring your ideas to life."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.title} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-border bg-surface/30">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:p-12">
              <div>
                <h2 className="font-heading text-2xl font-bold text-fg sm:text-3xl">
                  Have a project in mind?
                </h2>
                <p className="mt-2 max-w-xl text-muted">
                  Let&apos;s discuss how I can help turn your idea into a
                  reliable, well-crafted product.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0">
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}