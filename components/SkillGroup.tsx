import type { SkillGroup as SkillGroupType } from "@/data/content";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { iconGradAt } from "@/data/palette";

export default function SkillGroup({
  group,
  index = 0,
}: {
  group: SkillGroupType;
  index?: number;
}) {
  return (
    <Reveal delay={index * 0.06}>
      <div className="card card-hover h-full">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${iconGradAt(
              index,
            )}`}
          >
            <Icon name={group.icon} className="h-5 w-5" />
          </span>
          <h3 className="font-heading text-lg font-semibold text-fg">
            {group.title}
          </h3>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {group.items.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}