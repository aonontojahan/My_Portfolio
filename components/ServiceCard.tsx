import type { Service } from "@/data/content";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { iconGradAt } from "@/data/palette";

export default function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  return (
    <Reveal delay={index * 0.08}>
      <div className="card card-hover group h-full">
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${iconGradAt(
            index,
          )}`}
        >
          <Icon name={service.icon} className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-heading text-lg font-semibold text-fg">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {service.description}
        </p>
      </div>
    </Reveal>
  );
}