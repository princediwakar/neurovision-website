import { SymptomSeoPage } from "@/lib/seo-pages/types";
import { CLINIC, getClinicianName } from "@/lib/seo-pages/constants";
import { useTranslations } from "next-intl";
import { AlertTriangle, Phone } from "lucide-react";
import RelatedPages from "@/components/seo/related-pages";
import FaqSection from "@/components/seo/faq-section";
import SeoArticleShell, { type SeoTocItem } from "@/components/seo/seo-article-shell";
import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";

export default function SymptomTemplate({ page, lang }: { page: SymptomSeoPage; lang: string }) {
  const t = useTranslations("templates.symptom");
  const td = useTranslations("doctors");
  const tc = useTranslations("cta");
  const doctorName = page.clinician === "dr-lahre" ? td("lahreName") : td("prabhaName");
  const symptomName = page.symptomName;

  const tocItems: SeoTocItem[] = [
    ...(page.whenToWorry.length > 0
      ? [{ id: "when-to-worry", label: t("whenToWorry") }]
      : []),
    { id: "causes", label: t("possibleCauses") },
    { id: "specialist", label: t("whichSpecialistToSee") },
    { id: "diagnosis", label: t("diagnosticApproach") },
    ...(page.clinicalObservations && page.clinicalObservations.length > 0
      ? [{ id: "observations", label: t("clinicalObservations") }]
      : []),
  ];

  return (
    <SeoArticleShell
      lang={lang}
      clinician={page.clinician}
      tocItems={tocItems}
      itemScope
      itemType="https://schema.org/MedicalSymptom"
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
            <OnlineBookingBtn buttonText={tc("bookOnline")} clinician={page.clinician} />
            <BookAppointmentBtn buttonText={tc("whatsappUs")} />
          </div>
        </>
      }
      afterMain={
        <>
          <section className="bg-primary text-primary-foreground py-12 px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="text-2xl font-bold">{t("experiencing", { symptom: symptomName })}</h2>
              <p className="text-primary-foreground/90">{t("ctaDescription", { doctorName })}</p>
              <div className="flex flex-wrap gap-3 justify-center items-center pt-1">
                <OnlineBookingBtn buttonText={tc("bookOnline")} clinician={page.clinician} variant="inverted" />
                <BookAppointmentBtn buttonText={tc("whatsappUs")} />
              </div>
              <a
                href={CLINIC.telHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-foreground/90 hover:text-white hover:underline transition-colors"
              >
                <Phone className="size-4 shrink-0" />
                <span>{tc("callToBook", { phone: CLINIC.phoneDisplay })}</span>
              </a>
            </div>
          </section>
          <FaqSection faqs={page.faqs} />
          <RelatedPages slugs={page.relatedPages} lang={lang} />
        </>
      }
    >
      {page.whenToWorry.length > 0 && (
        <section
          id="when-to-worry"
          className="scroll-mt-24 rounded-2xl bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 p-6 sm:p-8"
        >
          <div className="max-w-[68ch]">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="size-6 text-amber-600 dark:text-amber-400 shrink-0" />
              {t("whenToWorry")}
            </h2>
            <ul className="space-y-2">
              {page.whenToWorry.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-amber-600 dark:text-amber-400 font-bold mt-0.5 shrink-0">!</span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="causes" className="scroll-mt-24">
        <h2 className="text-2xl font-bold mb-4">{t("possibleCauses")}</h2>
        <div className="space-y-4">
          {page.possibleCauses.map((c, i) => (
            <div key={i} className="border border-border rounded-xl p-5 bg-card">
              <h3 className="text-lg font-semibold mb-2 text-primary">{c.cause}</h3>
              <p className="text-muted-foreground max-w-[68ch]">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="specialist" className="scroll-mt-24 rounded-2xl bg-primary/5 p-6 sm:p-8">
        <div className="max-w-[68ch]">
          <h2 className="text-2xl font-bold mb-4">{t("whichSpecialistToSee")}</h2>
          <p className="text-foreground text-lg">{page.whichSpecialistToSee}</p>
        </div>
      </section>

      <section id="diagnosis" className="scroll-mt-24 max-w-[68ch]">
        <h2 className="text-2xl font-bold mb-4">{t("diagnosticApproach")}</h2>
        <p className="text-foreground leading-relaxed text-lg">{page.diagnosticApproach}</p>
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
    </SeoArticleShell>
  );
}
