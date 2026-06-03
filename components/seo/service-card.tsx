import { Icons } from "@/components/shared/icons";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain: Icons.brain,
  Eye: Icons.eye,
  Heart: Icons.heart,
  Activity: Icons.chartBar,
  Shield: Icons.shieldCheck,
  Scan: Icons.microscope,
  Pill: Icons.pill,
  Hand: Icons.handshake,
  Zap: Icons.zap,
  Camera: Icons.camera,
  Target: Icons.target,
  Syringe: Icons.syringe,
  Scalpel: Icons.stethoscope,
  Clock: Icons.clock,
  Stethoscope: Icons.stethoscope,
  Clipboard: Icons.clipboardList,
};

export default function ServiceCard({
  service,
  lang,
}: {
  service: { name: string; description: string; icon: string };
  lang: string;
}) {
  const Icon = iconMap[service.icon] || Icons.star;

  return (
    <div className="p-5 bg-card border border-border rounded-lg hover:shadow-md transition-all">
      <div className="flex items-center gap-3 mb-3">
        <Icon className="size-6 text-primary" />
        <h3 className="font-semibold text-foreground">{service.name}</h3>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
    </div>
  );
}
