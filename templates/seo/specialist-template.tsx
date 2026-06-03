import { SpecialistSeoPage } from "@/lib/seo-pages/types";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import DoctorHighlightCard from "@/components/seo/doctor-highlight-card";
import ConditionCard from "@/components/seo/condition-card";
import ServiceCard from "@/components/seo/service-card";
import FaqSection from "@/components/seo/faq-section";

export default function SpecialistTemplate({ page, lang }: { page: SpecialistSeoPage; lang: string }) {
  const t = useTranslations("templates.specialist");
  const td = useTranslations("doctors");
  const tcl = useTranslations("clinic");
  const doctorName = page.clinician === "dr-lahre" ? td("lahreName") : td("prabhaName");
  return (
    <main>
      <section className="bg-card text-foreground py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-primary/80">{page.hero.label}</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">{page.hero.title}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{page.hero.subtitle}</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-12">
        <DoctorHighlightCard page={page} lang={lang} />
      </section>

      <section className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">{t("whatIsA", { specialist: page.specialistType })}</h2>
        <p className="text-foreground leading-relaxed text-lg">{page.specialistIntro}</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">{t("conditionsTreated")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {page.conditionsTreated.map((c) => (
            <ConditionCard key={c.slug} condition={c} lang={lang} resolvedSlug={resolveSlug(c.slug, lang)} />
          ))}
        </div>
      </section>

      <section className="bg-muted py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">{t("servicesOffered")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {page.servicesOffered.map((s) => (
              <ServiceCard key={s.name} service={s} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">{t("whyChoose", { doctor: doctorName, clinic: tcl("name") })}</h2>
        <div className="space-y-3">
          {page.whyChooseUs.map((reason, i) => (
            <div key={i} className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/20">
              <span className="text-primary font-bold mt-0.5 shrink-0">&#10003;</span>
              <span className="text-foreground">{reason}</span>
            </div>
          ))}
        </div>
      </section>

      <RelatedPages slugs={page.relatedPages} lang={lang} />

      <FaqSection faqs={page.faqs} />
    </main>
  );
}
