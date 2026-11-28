import Icon from "@/components/Icon";
import type { IconName } from "@/data/content";
import { iconGradAt } from "@/data/palette";

export default function ContactLink({
  icon,
  label,
  value,
  href,
  external = false,
  index = 0,
}: {
  icon: IconName;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  index?: number;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="card card-hover flex items-center gap-4"
    >
      <span
        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconGradAt(
          index,
        )}`}
      >
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs uppercase tracking-widest text-muted">
          {label}
        </span>
        <span className="block truncate text-sm font-medium text-fg">
          {value}
        </span>
      </span>
    </a>
  );
}