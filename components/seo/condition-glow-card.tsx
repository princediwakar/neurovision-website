import Link from "next/link";
import { Brain, Eye } from "lucide-react";

interface ConditionGlowCardProps {
  slug: string;
  shortName: string;
  label: string;
  department: "neurology" | "ophthalmology";
  lang: string;
}

const deptConfig = {
  neurology: { icon: Brain, dot: "bg-blue-500" },
  ophthalmology: { icon: Eye, dot: "bg-emerald-500" },
};

export default function ConditionGlowCard({ slug, shortName, label, department, lang }: ConditionGlowCardProps) {
  const href = lang === "hi" ? `/hi/${slug}` : `/${slug}`;
  const config = deptConfig[department];
  const Icon = config.icon;

  return (
    <Link
      href={href}
      className="block p-5 bg-card border border-border rounded-lg hover:border-primary/40 hover:shadow-md transition-all group"
    >
      <div className="flex items-start gap-3 mb-2">
        <Icon className="h-5 w-5 shrink-0 mt-0.5 text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
          {shortName}
        </h3>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">{label}</p>
    </Link>
  );
}
