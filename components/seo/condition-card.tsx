export default function ConditionCard({
  condition,
}: {
  condition: { name: string; description: string; slug: string };
}) {
  return (
    <a
      href={`/${condition.slug}`}
      className="block p-5 bg-card border border-border rounded-lg hover:border-primary/40 hover:shadow-md transition-all group"
    >
      <h3 className="font-semibold text-primary group-hover:text-primary transition-colors mb-2">
        {condition.name}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{condition.description}</p>
    </a>
  );
}
