import {
  Bus,
  Car,
  CircleParking,
  Construction,
  Gauge,
  TrafficCone,
  Volume2,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Bus,
  Car,
  CircleParking,
  Construction,
  Gauge,
  TrafficCone,
  Volume2,
};

export function CategoryIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Car;
  return <Icon className={className} />;
}
