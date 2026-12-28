import { DiagnosticSeoPage } from "@/lib/seo-pages/types";
import { getSeoPage, resolveSlug } from "@/lib/seo-pages/registry";
import { getClinicianName } from "@/lib/seo-pages/constants";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import ProcedureSteps from "@/components/seo/procedure-steps";
import FaqSection from "@/components/seo/faq-section";
import SectionContent from "@/components/seo/section-content";
import PageCitations from "@/components/seo/page-citations";
import SeoArticleShell, { type SeoTocItem } from "@/components/seo/seo-article-shell";
import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";

export default function DiagnosticTemplate({ page, lang }: { page: DiagnosticSeoPage; lang: string }) {
  const t = useTranslations("templates.diagnostic");
  const ta = useTranslations("cta");
  const testName = page.testName;

  const tocItems: SeoTocItem[] = [
    { id: "overview", label: t("whatIs", { test: testName }) },
    { id: "why-done", label: t("whyItIsDone", { test: testName }) },
    { id: "procedure", label: t("howItIsPerformed", { test: testName }) },
    { id: "preparation", label: t("howToPrepare") },
    ...(page.clinicalObservations && page.clinicalObservations.length > 0
      ? [{ id: "observations", label: t("clinicalObservations") }]
      : []),
    ...(page.relatedConditions.length > 0
      ? [{ id: "related-conditions", label: t("relatedConditions") }]
      : []),
  ];

  return (
    <SeoArticleShell
      lang={lang}
      clinician={page.clinician}
      tocItems={tocItems}
      itemScope
      itemType="https://schema.org/MedicalProcedure"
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
          <FaqSection faqs={page.faqs} />
          <RelatedPages slugs={page.relatedPages} lang={lang} />
        </>
      }
    >
      <section id="overview" className="scroll-mt-24 max-w-[68ch]">
        <h2 className="text-2xl font-bold mb-4">{t("whatIs", { test: testName })}</h2>
        <SectionContent content={page.whatIsIt} />
      </section>

      <section id="why-done" className="scroll-mt-24 rounded-2xl bg-muted/50 p-6 sm:p-8">
        <div className="max-w-[68ch]">
          <h2 className="text-2xl font-bold mb-4">{t("whyItIsDone", { test: testName })}</h2>
          <ul className="space-y-2.5">
            {page.whyItIsDone.map((reason, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
                <span className="text-foreground">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcedureSteps
        steps={page.procedureSteps}
        title={t("howItIsPerformed", { test: testName })}
      />

      <section id="preparation" className="scroll-mt-24 rounded-2xl bg-muted/50 p-6 sm:p-8">
        <div className="max-w-[68ch]">
          <h2 className="text-2xl font-bold mb-4">{t("howToPrepare")}</h2>
          <ul className="space-y-2.5">
            {page.preparation.map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
                <span className="text-foreground">{p}</span>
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

      <PageCitations slug={page.slug} lang={lang} />

      {page.relatedConditions.length > 0 && (
        <section id="related-conditions" className="scroll-mt-24">
          <h2 className="text-2xl font-bold mb-4">{t("relatedConditions")}</h2>
          <p className="text-foreground mb-4 max-w-[68ch]">
            {t("relatedConditionsIntro", { testName: page.testName })}
          </p>
          <ul className="flex flex-wrap gap-2 list-none p-0">
            {page.relatedConditions.map((slug) => {
              const resolved = resolveSlug(slug, lang);
              const resolvedPage = getSeoPage(resolved, lang);
              const displayName =
                resolvedPage?.title ??
                slug
                  .replace(/-/g, " ")
                  .replace(/\b\w/g, (c) => c.toUpperCase())
                  .replace(" In Ranchi", " in Ranchi");
              const href = lang === "hi" ? `/hi/${resolved}` : `/${resolved}`;
              return (
                <li key={slug}>
                  <a
                    href={href}
                    className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    {displayName}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </SeoArticleShell>
  );
}
