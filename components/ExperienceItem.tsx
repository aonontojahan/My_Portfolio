import type { Experience } from "@/data/content";
import Reveal from "@/components/Reveal";

export default function ExperienceItem({
  item,
  index = 0,
}: {
  item: Experience;
  index?: number;
}) {
  return (
    <Reveal delay={index * 0.08}>
      <div className="relative border-l border-border pl-6 sm:pl-8">
        <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-accent to-accent-2 ring-2 ring-bg" />
        <p className="text-gradient font-heading text-xs font-semibold uppercase tracking-widest">
          {item.period}
        </p>
        <h3 className="mt-1 font-heading text-lg font-semibold text-fg">
          {item.role}
        </h3>
        <p className="text-sm font-medium text-muted">{item.company}</p>
        <ul className="mt-3 space-y-2">
          {item.bullets.map((b, i) => (
            <li
              key={i}
              className="flex gap-2 text-sm leading-relaxed text-muted"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}