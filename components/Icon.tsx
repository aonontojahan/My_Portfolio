import {
  Code2,
  Server,
  Layers,
  Briefcase,
  Sparkles,
  LayoutTemplate,
  Wrench,
  Cloud,
  Cpu,
  FlaskConical,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Download,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/content";

const map: Record<IconName, LucideIcon> = {
  code: Code2,
  server: Server,
  layers: Layers,
  briefcase: Briefcase,
  sparkles: Sparkles,
  layout: LayoutTemplate,
  wrench: Wrench,
  cloud: Cloud,
  cpu: Cpu,
  flask: FlaskConical,
  graduation: GraduationCap,
  mail: Mail,
  phone: Phone,
  "map-pin": MapPin,
  download: Download,
};

export default function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Cmp = map[name];
  return <Cmp className={className} aria-hidden="true" />;
}