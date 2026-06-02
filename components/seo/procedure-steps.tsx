export default function ProcedureSteps({
  steps,
  title,
}: {
  steps: { step: number; title: string; description: string }[];
  title: string;
}) {
  return (
    <section className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-8 text-center">{title}</h2>
      <div className="space-y-6">
        {steps.map((s) => (
          <div key={s.step} className="flex gap-4">
            <div className="shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
              {s.step}
            </div>
            <div className="pt-1.5">
              <h3 className="font-semibold text-foreground mb-1">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
