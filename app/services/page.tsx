import type { Metadata } from "next";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { services } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Analytics, tracking & performance marketing services — reliable measurement to paid media tracking and optimization.",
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
    </>
  );
}