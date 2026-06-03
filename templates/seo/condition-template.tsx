import { ConditionSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS } from "@/lib/seo-pages/constants";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import ConditionCard from "@/components/seo/condition-card";
import WarningSigns from "@/components/seo/warning-signs";
import FaqSection from "@/components/seo/faq-section";

export default function ConditionTemplate({ page, lang }: { page: ConditionSeoPage; lang: string }) {
  const t = useTranslations("templates.condition");
  const doctorName = page.parentDepartment === "neurology" ? DOCTORS.lahre.name : DOCTORS.prabha.name;
  const conditionName = page.conditionName;
  return (
    <main>
      <section className="bg-card text-foreground py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-primary/80">{page.hero.label}</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">{page.hero.title}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{page.hero.subtitle}</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">{t("whatIs", { condition: conditionName })}</h2>
        <p className="text-foreground leading-relaxed text-lg">{page.whatIsIt}</p>
      </section>

      <section className="bg-muted py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{t("symptomsOf", { condition: conditionName })}</h2>
          <ul className="space-y-2">
            {page.symptoms.map((s, i) => (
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
          {page.causes.map((c, i) => (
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
        <p className="text-foreground mb-6">{page.treatmentApproach.intro}</p>
        <div className="space-y-4">
          {page.treatmentApproach.methods.map((m, i) => (
            <div key={i} className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-2 text-primary">{m.name}</h3>
              <p className="text-muted-foreground">{m.description}</p>
            </div>
          ))}
        </div>
      </section>

      <WarningSigns items={page.whenToSeeDoctor} title={t("whenToSeeDoctor")} />

      <FaqSection faqs={page.faqs} />

      <RelatedPages slugs={page.relatedPages} lang={lang} />
    </main>
  );
}
