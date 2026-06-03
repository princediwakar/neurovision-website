import { SymptomSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS } from "@/lib/seo-pages/constants";
import { resolveLocale } from "@/i18n/utils";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import WarningSigns from "@/components/seo/warning-signs";

export default function SymptomTemplate({ page, lang }: { page: SymptomSeoPage; lang: string }) {
  const t = useTranslations("templates.symptom");
  const doctorName = page.clinician === "dr-lahre" ? DOCTORS.lahre.name : DOCTORS.prabha.name;
  const symptomName = resolveLocale(page.symptomName, lang);
  return (
    <main>
      <section className="bg-card text-foreground py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-primary/80">{resolveLocale(page.hero.label, lang)}</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">{resolveLocale(page.hero.title, lang)}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{resolveLocale(page.hero.subtitle, lang)}</p>
        </div>
      </section>

      <WarningSigns items={resolveLocale(page.whenToWorry, lang)} title={t("whenToWorry")} />

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">{t("possibleCauses")}</h2>
        <div className="space-y-4">
          {page.possibleCauses.map((c, i) => (
            <div key={i} className="border border-border rounded-lg p-5">
              <h3 className="text-lg font-semibold mb-2 text-primary">{resolveLocale(c.cause, lang)}</h3>
              <p className="text-muted-foreground">{resolveLocale(c.description, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary/5 py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{t("whichSpecialistToSee")}</h2>
          <p className="text-foreground text-lg">{resolveLocale(page.whichSpecialistToSee, lang)}</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">{t("diagnosticApproach")}</h2>
        <p className="text-foreground leading-relaxed text-lg">{resolveLocale(page.diagnosticApproach, lang)}</p>
      </section>

      <section className="bg-primary text-primary-foreground py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">{t("experiencing", { symptom: symptomName })}</h2>
          <p className="text-primary-foreground/90 mb-6">Don&apos;t ignore your symptoms. Get expert evaluation from {doctorName} at Neurovision Clinic, Ranchi.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919955707207" className="bg-primary-foreground text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors">Call +91 99557 07207</a>
            <a href="https://wa.me/919955707207" className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-500 transition-colors">WhatsApp Us</a>
          </div>
        </div>
      </section>

      <RelatedPages slugs={page.relatedPages} lang={lang} />
    </main>
  );
}
