import Link from "next/link";

interface ConditionGlowCardProps {
  slug: string;
  title: string;
  description: string;
}

export default function ConditionGlowCard({ slug, title, description }: ConditionGlowCardProps) {
  return (
    <Link
      href={`/${slug}`}
      className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/70"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-y-1/2 rounded-full border bg-gradient-to-b from-primary/20 to-card/10 opacity-20 blur-2xl transition-all duration-300 group-hover:-translate-y-1/4 group-hover:opacity-30 dark:from-primary/10 dark:to-card/5 dark:opacity-15 dark:group-hover:opacity-20"
      />
      <div className="relative">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
    </Link>
  );
}
