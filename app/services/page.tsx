import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { services } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, FastAPI backend, full-stack application, and test automation services by Aononto Jahan — reliable software, tested with confidence.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero — dark band */}
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-16 bg-[#1e293b] text-white">
        <div className="container-page">
          <div className="mx-auto max-w-5xl text-center">
            <Reveal>
              <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Development & Quality Engineering Services
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-3 text-xl font-semibold text-[#2ee89e] sm:text-2xl">
                Reliable software, tested with confidence.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Service cards */}
      <section className="pt-4 pb-12 sm:pt-6 sm:pb-16">
        <div className="container-page">
          <div className="mt-2 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.title} service={s} index={i} />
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