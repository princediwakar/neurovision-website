import { ConditionSeoPage } from "@/lib/seo-pages/types";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { getClinicianName } from "@/lib/seo-pages/constants";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import ConditionCard from "@/components/seo/condition-card";
import WarningSigns from "@/components/seo/warning-signs";
import FaqSection from "@/components/seo/faq-section";
import SectionContent from "@/components/seo/section-content";
import PageCitations from "@/components/seo/page-citations";
import SeoArticleShell, { type SeoTocItem } from "@/components/seo/seo-article-shell";
import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";

export default function ConditionTemplate({ page, lang }: { page: ConditionSeoPage; lang: string }) {
  const t = useTranslations("templates.condition");
  const ta = useTranslations("cta");
  const conditionName = page.conditionName;

  const tocItems: SeoTocItem[] = [
    { id: "overview", label: t("whatIs", { condition: conditionName }) },
    { id: "symptoms", label: t("symptomsOf", { condition: conditionName }) },
    ...(page.clinicalObservations && page.clinicalObservations.length > 0
      ? [{ id: "observations", label: t("clinicalObservations") }]
      : []),
    ...(page.clinicStats && page.clinicStats.length > 0
      ? [{ id: "outcomes", label: t("treatmentOutcomes") }]
      : []),
    { id: "causes", label: t("causesAndRiskFactors") },
    { id: "diagnosis", label: t("diagnosticTests") },
    { id: "treatment", label: t("treatmentApproach") },
  ];

  return (
    <SeoArticleShell
      lang={lang}
      clinician={page.clinician}
      tocItems={tocItems}
      itemScope
      itemType="https://schema.org/MedicalCondition"
      hero={
        <>
          <span className="text-sm font-semibold tracking-wider uppercase text-primary/80">
            {page.hero.label}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-5 break-words max-w-4xl mx-auto">
            {page.hero.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {page.hero.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <OnlineBookingBtn buttonText={ta("bookOnline")} clinician={page.clinician} />
            <BookAppointmentBtn buttonText={ta("whatsappUs")} />
          </div>
        </>
      }
      afterMain={
        <>
          <WarningSigns items={page.whenToSeeDoctor} title={t("whenToSeeDoctor")} />
          <FaqSection faqs={page.faqs} />
          <RelatedPages slugs={page.relatedPages} lang={lang} />
        </>
      }
    >
      <section id="overview" className="scroll-mt-24 max-w-[68ch]">
        <h2 className="text-2xl font-bold mb-4">{t("whatIs", { condition: conditionName })}</h2>
        <SectionContent content={page.whatIsIt} />
      </section>

      <section id="symptoms" className="scroll-mt-24 rounded-2xl bg-muted/50 p-6 sm:p-8">
        <div className="max-w-[68ch]">
          <h2 className="text-2xl font-bold mb-4">{t("symptomsOf", { condition: conditionName })}</h2>
          <ul className="space-y-2.5">
            {page.symptoms.map((s, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
                <span className="text-foreground">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.clinicalObservations && page.clinicalObservations.length > 0 && (
        <section id="observations" className="scroll-mt-24">
          <h2 className="text-2xl font-bold mb-6">{t("clinicalObservations")}</h2>
          <div className="space-y-5">
            {page.clinicalObservations.map((obs, i) => (
              <div key={i} className="border border-border rounded-xl p-6 bg-card">
                <div className="max-w-[68ch]">
                  <h3 className="font-semibold text-foreground mb-3">{obs.neurovisionObservation}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{t("standardMedicalLiterature")}</p>
                  <p className="text-muted-foreground mb-4">{obs.standardView}</p>
                  <p className="text-foreground">{obs.treatmentModification}</p>
                  <p className="text-sm text-muted-foreground mt-4">
                    &mdash; <strong>{getClinicianName(obs.clinician, lang)}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {page.clinicStats && page.clinicStats.length > 0 && (
        <section id="outcomes" className="scroll-mt-24 rounded-2xl bg-primary/5 p-6 sm:p-8">
          <h2 className="text-2xl font-bold mb-6">{t("treatmentOutcomes")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {page.clinicStats.map((stat, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6 text-center">
                <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-foreground font-medium">{stat.metric}</p>
                {stat.timeframe && (
                  <p className="text-sm text-muted-foreground mt-1">{stat.timeframe}</p>
                )}
                {stat.sampleSize && (
                  <p className="text-sm text-muted-foreground mt-2">{stat.sampleSize}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="causes" className="scroll-mt-24 max-w-[68ch]">
        <h2 className="text-2xl font-bold mb-4">{t("causesAndRiskFactors")}</h2>
        <ul className="space-y-2.5">
          {page.causes.map((c, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
              <span className="text-foreground">{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="diagnosis" className="scroll-mt-24">
        <h2 className="text-2xl font-bold mb-4">{t("diagnosticTests")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {page.diagnosticTests.map((test) => (
            <ConditionCard
              key={test.slug}
              condition={test}
              lang={lang}
              resolvedSlug={resolveSlug(test.slug, lang)}
            />
          ))}
        </div>
      </section>

      <section id="treatment" className="scroll-mt-24">
        <div className="max-w-[68ch]">
          <h2 className="text-2xl font-bold mb-4">{t("treatmentApproach")}</h2>
          <p className="text-foreground mb-6">{page.treatmentApproach.intro}</p>
        </div>
        <dl className="space-y-4">
          {page.treatmentApproach.methods.map((m, i) => (
            <div key={i} className="border border-border rounded-xl p-5 bg-card">
              <dt className="text-lg font-semibold mb-2 text-primary">{m.name}</dt>
              <dd className="text-muted-foreground max-w-[68ch]">{m.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <PageCitations slug={page.slug} lang={lang} />
    </SeoArticleShell>
  );
}
