import {
  Building2,
  Scale,
  ShieldCheck,
  HeartHandshake,
  Landmark,
  BriefcaseBusiness,
  Lightbulb,
  Handshake,
  FileText,
} from "lucide-react";
const icons = {
  building: Building2,
  scale: Scale,
  shield: ShieldCheck,
  heart: HeartHandshake,
  landmark: Landmark,
  briefcase: BriefcaseBusiness,
  bulb: Lightbulb,
  handshake: Handshake,
  file: FileText,
};
export function ServiceIcon({
  name,
  size = 27,
}: {
  name: string;
  size?: number;
}) {
  const Icon = icons[name as keyof typeof icons] || Scale;
  return <Icon size={size} strokeWidth={1.35} aria-hidden="true" />;
}
