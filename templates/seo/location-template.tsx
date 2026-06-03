import { LocationSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS, CLINIC } from "@/lib/seo-pages/constants";
import { resolveLocale } from "@/i18n/utils";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";

export default function LocationTemplate({ page, lang }: { page: LocationSeoPage; lang: string }) {
  const t = useTranslations("templates.location");
  const doctorName = page.clinician === "dr-lahre" ? DOCTORS.lahre.name : DOCTORS.prabha.name;
  const doctorTitle = page.clinician === "dr-lahre" ? "Neurologist" : "Ophthalmologist & Retina Specialist";
  const city = resolveLocale(page.targetCity, lang);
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
        <h2 className="text-2xl font-bold mb-4">{t("doctorServing", { doctorTitle, city })}</h2>
        <p className="text-foreground text-lg mb-4">
          Neurovision Clinic in Ranchi, led by {doctorName} ({doctorTitle}), provides specialized
          {" "}{page.clinician === "dr-lahre" ? "neurological" : "ophthalmology and retinal"} care to patients from{" "}
          {city}, {resolveLocale(page.targetState, lang)}, and the surrounding region. Located just{" "}
          {resolveLocale(page.distanceFromRanchi, lang)} from {city}, our clinic offers accessible, high-quality care
          that may not be readily available in your city.
        </p>
      </section>

      <section className="bg-muted py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{t("travelInfo", { city })}</h2>
          <p className="text-foreground text-lg">{resolveLocale(page.travelInfo, lang)}</p>
          <a href={page.clinician === "dr-lahre" ? CLINIC.maps.lahre : CLINIC.maps.prabha}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline mt-3 font-medium">
            Get directions on Google Maps &rarr;
          </a>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-4">{t("servicesAvailableFor", { city })}</h2>
        <ul className="space-y-2">
          {resolveLocale(page.servicesOffered, lang).map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5 shrink-0">&#10003;</span>
              <span className="text-foreground">{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{t("areasWeServe", { city })}</h2>
          <div className="flex flex-wrap gap-2">
            {resolveLocale(page.servingRegions, lang).map((region) => (
              <span key={region} className="px-3 py-1.5 bg-card text-foreground rounded-full text-sm border border-border">
                {region}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">{t("visitingFrom", { city })}</h2>
          <p className="text-primary-foreground/90 mb-6">
            {t("visitingDesc")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919955707207" className="bg-primary-foreground text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors">
              {t("callToBook", { phone: "+91 99557 07207" })}
            </a>
            <a href="https://wa.me/919955707207" className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-500 transition-colors">
              {t("whatsappUs")}
            </a>
          </div>
        </div>
      </section>

      <RelatedPages slugs={page.relatedPages} lang={lang} />
    </main>
  );
}
