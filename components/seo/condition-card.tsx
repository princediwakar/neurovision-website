import { resolveLocale } from "@/i18n/utils";

interface ConditionCardProps {
  condition: { name: { en: string; hi: string }; description: { en: string; hi: string }; slug: string | { en: string; hi: string } };
  lang: string;
  resolvedSlug?: string;
}

function getEnSlug(slug: string | { en: string; hi: string }): string {
  return typeof slug === "string" ? slug : slug.en;
}

export default function ConditionCard({ condition, lang, resolvedSlug }: ConditionCardProps) {
  const enSlug = getEnSlug(condition.slug);
  const slug = resolvedSlug ?? enSlug;
  const href = lang === "hi" ? `/hi/${slug}` : `/${slug}`;
  return (
    <a
      href={href}
      className="block p-5 bg-card border border-border rounded-lg hover:border-primary/40 hover:shadow-md transition-all group"
    >
      <h3 className="font-semibold text-primary group-hover:text-primary transition-colors mb-2">
        {resolveLocale(condition.name, lang)}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{resolveLocale(condition.description, lang)}</p>
    </a>
  );
}
