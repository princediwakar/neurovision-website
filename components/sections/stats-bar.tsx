import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { getTranslations } from "next-intl/server";

export default async function StatsBar({ lang }: { lang?: string }) {
  const t = await getTranslations("sections.stats");

  const stats = [
    { value: t("patients"), label: t("patientsLabel") },
    { value: t("experience"), label: t("experienceLabel") },
    { value: t("specialists"), label: t("specialistsLabel") },
    { value: t("states"), label: t("statesLabel") },
  ];

  return (
    <section className="py-8 border-y border-border bg-muted/30">
      <MaxWidthWrapper>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
