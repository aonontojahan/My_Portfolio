import type { Service } from "@/data/content";
import { Check, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <div className="group relative flex h-full flex-col rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-24px_rgba(16,185,129,0.45)]">
        {/* Tag pill */}
        <div className="flex justify-center">
          <span className="rounded-md bg-[#2ee89e] px-4 py-1.5 font-heading text-xs font-bold tracking-wide text-[#06121a]">
            {service.tag}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-5 text-center font-heading text-lg font-bold text-fg">
          {service.title}
        </h3>

        {/* What I Do */}
        <div className="mt-4 flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-[#2ee89e]" />
          <h4 className="font-heading text-sm font-bold text-fg">What I Do:</h4>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {service.description}
        </p>

        {/* What is included */}
        <div className="mt-4 flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-[#2ee89e]" />
          <h4 className="font-heading text-sm font-bold text-fg">What is included:</h4>
        </div>
        <ul className="mt-1.5 space-y-1">
          {service.includes.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2ee89e]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Price + Best for */}
        <div className="mt-4 flex-1 space-y-1.5">
          {service.price && (
            <p className="flex items-center gap-1.5 text-sm">
              <CheckCircle2 className="h-4 w-4 text-[#2ee89e]" />
              <span className="font-semibold text-fg">
                Starting from: {service.price}
              </span>
            </p>
          )}
          {service.bestFor && (
            <>
              <p className="flex items-center gap-1.5 text-sm">
                <CheckCircle2 className="h-4 w-4 text-[#2ee89e]" />
                <span className="font-semibold text-fg">Best for:</span>
              </p>
              <p className="text-sm leading-relaxed text-muted">
                {service.bestFor}
              </p>
            </>
          )}
        </div>

        {/* CTA */}
        <a
          href="/contact"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#2ee89e] px-5 py-2.5 text-sm font-semibold text-[#06121a] shadow-sm transition-all hover:brightness-105"
        >
          {service.cta}
        </a>
      </div>
    </Reveal>
  );
}
