import { ConditionSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS, CLINIC } from "@/lib/seo-pages/constants";
import { resolveLocale } from "@/i18n/utils";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import ConditionCard from "@/components/seo/condition-card";
import ProcedureSteps from "@/components/seo/procedure-steps";
import WarningSigns from "@/components/seo/warning-signs";

export default function ConditionTemplate({ page, lang }: { page: ConditionSeoPage; lang: string }) {
  const t = useTranslations("templates.condition");
  const doctorName = page.parentDepartment === "neurology" ? DOCTORS.lahre.name : DOCTORS.prabha.name;
  const conditionName = resolveLocale(page.conditionName, lang);
  return (
    <main>
      <section className="bg-card text-foreground py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-primary/80">{resolveLocale(page.hero.label, lang)}</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">{resolveLocale(page.hero.title, lang)}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{resolveLocale(page.hero.subtitle, lang)}</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">{t("whatIs", { condition: conditionName })}</h2>
        <p className="text-foreground leading-relaxed text-lg">{resolveLocale(page.whatIsIt, lang)}</p>
      </section>

      <section className="bg-muted py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{t("symptomsOf", { condition: conditionName })}</h2>
          <ul className="space-y-2">
            {resolveLocale(page.symptoms, lang).map((s, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
                <span className="text-foreground">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">{t("causesAndRiskFactors")}</h2>
        <ul className="space-y-2">
          {resolveLocale(page.causes, lang).map((c, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
              <span className="text-foreground">{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{t("diagnosticTests")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {page.diagnosticTests.map((test) => (
              <ConditionCard key={test.slug} condition={test} lang={lang} resolvedSlug={resolveSlug(test.slug, lang)} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">{t("treatmentApproach")}</h2>
        <p className="text-foreground mb-6">{resolveLocale(page.treatmentApproach.intro, lang)}</p>
        <div className="space-y-4">
          {page.treatmentApproach.methods.map((m, i) => (
            <div key={i} className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-2 text-primary">{resolveLocale(m.name, lang)}</h3>
              <p className="text-muted-foreground">{resolveLocale(m.description, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      <WarningSigns items={resolveLocale(page.whenToSeeDoctor, lang)} title={t("whenToSeeDoctor")} />

      <RelatedPages slugs={page.relatedPages} lang={lang} />
    </main>
  );
}
