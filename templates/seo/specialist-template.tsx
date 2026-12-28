import { SpecialistSeoPage } from "@/lib/seo-pages/types";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { getClinicianName } from "@/lib/seo-pages/constants";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import DoctorHighlightCard from "@/components/seo/doctor-highlight-card";
import ConditionCard from "@/components/seo/condition-card";
import ServiceCard from "@/components/seo/service-card";
import FaqSection from "@/components/seo/faq-section";
import SeoArticleShell, { type SeoTocItem } from "@/components/seo/seo-article-shell";
import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";

export default function SpecialistTemplate({ page, lang }: { page: SpecialistSeoPage; lang: string }) {
  const t = useTranslations("templates.specialist");
  const td = useTranslations("doctors");
  const tcl = useTranslations("clinic");
  const ta = useTranslations("cta");
  const doctorName = page.clinician === "dr-lahre" ? td("lahreName") : td("prabhaName");

  const tocItems: SeoTocItem[] = [
    { id: "about", label: t("whatIsA", { specialist: page.specialistType }) },
    { id: "conditions", label: t("conditionsTreated") },
    { id: "services", label: t("servicesOffered") },
    { id: "why-choose", label: t("whyChoose", { doctor: doctorName, clinic: tcl("name") }) },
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
      itemType="https://schema.org/Physician"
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
          <RelatedPages slugs={page.relatedPages} lang={lang} />
          <FaqSection faqs={page.faqs} />
        </>
      }
    >
      <DoctorHighlightCard page={page} lang={lang} />

      <section id="about" className="scroll-mt-24 max-w-[68ch]">
        <h2 className="text-2xl font-bold mb-4">{t("whatIsA", { specialist: page.specialistType })}</h2>
        <p className="text-foreground leading-relaxed text-lg">{page.specialistIntro}</p>
      </section>

      <section id="conditions" className="scroll-mt-24">
        <h2 className="text-2xl font-bold mb-6">{t("conditionsTreated")}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0">
          {page.conditionsTreated.map((c) => (
            <li key={c.slug}>
              <ConditionCard condition={c} lang={lang} resolvedSlug={resolveSlug(c.slug, lang)} />
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className="scroll-mt-24 rounded-2xl bg-muted/50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold mb-6">{t("servicesOffered")}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0">
          {page.servicesOffered.map((s) => (
            <li key={s.name}>
              <ServiceCard service={s} lang={lang} />
            </li>
          ))}
        </ul>
      </section>

      <section id="why-choose" className="scroll-mt-24 max-w-[68ch]">
        <h2 className="text-2xl font-bold mb-4">
          {t("whyChoose", { doctor: doctorName, clinic: tcl("name") })}
        </h2>
        <ul className="space-y-3 list-none p-0">
          {page.whyChooseUs.map((reason, i) => (
            <li key={i} className="flex items-start gap-3 p-4 bg-primary/5 rounded-xl border border-primary/20">
              <span className="text-primary font-bold mt-0.5 shrink-0">&#10003;</span>
              <span className="text-foreground">{reason}</span>
            </li>
          ))}
        </ul>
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
