import Link from "next/link";
import { LocationSeoPage } from "@/lib/seo-pages/types";
import { CLINIC } from "@/lib/seo-pages/constants";
import { getPagesByCategory } from "@/lib/seo-pages/registry";
import { useTranslations } from "next-intl";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import RelatedPages from "@/components/seo/related-pages";
import FaqSection from "@/components/seo/faq-section";
import SeoArticleShell, { type SeoTocItem } from "@/components/seo/seo-article-shell";
import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";

export default function LocationTemplate({ page, lang }: { page: LocationSeoPage; lang: string }) {
  const t = useTranslations("templates.location");
  const td = useTranslations("doctors");
  const tc = useTranslations("common");
  const ta = useTranslations("cta");
  const doctorName = page.clinician === "dr-lahre" ? td("lahreName") : td("prabhaName");
  const doctorTitle = page.clinician === "dr-lahre" ? td("lahreTitle") : td("prabhaTitle");
  const department = page.clinician === "dr-lahre" ? t("neurological") : t("ophthalmologyRetinal");
  const city = page.targetCity;
  const isHi = lang === "hi";
  const prefix = isHi ? "/hi" : "";
  const isNeuro = page.clinician === "dr-lahre";
  const hubHref = `${prefix}/${isNeuro ? "neurology" : "ophthalmology"}`;
  const hubLabel = isNeuro
    ? (isHi ? "सभी न्यूरोलॉजी सेवाएं" : "All Neurology Services")
    : (isHi ? "सभी नेत्र और रेटिना सेवाएं" : "All Eye & Retina Services");

  const sameClinicianLocations = (getPagesByCategory("location", lang) as LocationSeoPage[]).filter(
    (p) => p.clinician === page.clinician
  );
  const currentIdx = sameClinicianLocations.findIndex((p) => p.slug === page.slug);
  const siblingCount = Math.min(8, Math.max(0, sameClinicianLocations.length - 1));
  const siblingLocations: LocationSeoPage[] = [];
  if (currentIdx >= 0) {
    for (let offset = 1; offset <= siblingCount; offset++) {
      siblingLocations.push(
        sameClinicianLocations[(currentIdx + offset) % sameClinicianLocations.length]
      );
    }
  } else {
    siblingLocations.push(
      ...sameClinicianLocations.filter((p) => p.slug !== page.slug).slice(0, siblingCount)
    );
  }

  const tocItems: SeoTocItem[] = [
    { id: "about", label: t("doctorServing", { doctorTitle, city }) },
    { id: "travel", label: t("travelInfo", { city }) },
    { id: "services", label: t("servicesAvailableFor", { city }) },
    { id: "areas", label: t("areasWeServe", { city }) },
  ];

  return (
    <SeoArticleShell
      lang={lang}
      clinician={page.clinician}
      tocItems={tocItems}
      itemScope
      itemType="https://schema.org/MedicalClinic"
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
          <section className="bg-primary text-primary-foreground py-12 px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="text-2xl font-bold">{t("visitingFrom", { city })}</h2>
              <p className="text-primary-foreground/90">{t("visitingDesc")}</p>
              <div className="flex flex-wrap gap-3 justify-center items-center pt-1">
                <OnlineBookingBtn buttonText={ta("bookOnline")} clinician={page.clinician} variant="inverted" />
                <BookAppointmentBtn buttonText={t("whatsappUs")} />
              </div>
              <a
                href={CLINIC.telHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-foreground/90 hover:text-white hover:underline transition-colors"
              >
                <Phone className="size-4 shrink-0" />
                <span>{t("callToBook", { phone: CLINIC.phoneDisplay })}</span>
              </a>
            </div>
          </section>
          <RelatedPages slugs={page.relatedPages} lang={lang} />
          {siblingLocations.length > 0 && (
            <section className="bg-muted/40 border-t border-border/60 py-10 px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <h2 className="text-xl font-bold text-foreground">
                    {isHi ? "आस-पास के अन्य जिले जहाँ से मरीज आते हैं" : "Other Nearby Districts We Serve"}
                  </h2>
                  <Link
                    href={hubHref}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    <span>{hubLabel}</span>
                    <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {siblingLocations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`${prefix}/${loc.slug}`}
                      className="flex items-center gap-2 p-3 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-sm transition-all group"
                    >
                      <MapPin className="size-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                        {loc.targetCity}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
          <FaqSection faqs={page.faqs} />
        </>
      }
    >
      {page.cityHighlight && (
        <div className="bg-card border border-border rounded-xl p-6 max-w-[68ch]">
          <p className="text-foreground leading-relaxed">{page.cityHighlight}</p>
        </div>
      )}

      <section id="about" className="scroll-mt-24 max-w-[68ch]">
        <h2 className="text-2xl font-bold mb-4">{t("doctorServing", { doctorTitle, city })}</h2>
        <p className="text-foreground text-lg">
          {t("clinicDescription", {
            doctorName,
            doctorTitle,
            department,
            city,
            state: page.targetState,
            distance: page.distanceFromRanchi,
          })}
        </p>
      </section>

      <section id="travel" className="scroll-mt-24 rounded-2xl bg-muted/50 p-6 sm:p-8">
        <div className="max-w-[68ch]">
          <h2 className="text-2xl font-bold mb-4">{t("travelInfo", { city })}</h2>
          <p className="text-foreground text-lg">{page.travelInfo}</p>
          <a
            href={page.clinician === "dr-lahre" ? CLINIC.maps.lahre : CLINIC.maps.prabha}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline mt-3 font-medium"
          >
            {tc("getDirections")} &rarr;
          </a>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 max-w-[68ch]">
        <h2 className="text-2xl font-bold mb-4">{t("servicesAvailableFor", { city })}</h2>
        <ul className="space-y-2.5">
          {page.servicesOffered.map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5 shrink-0">&#10003;</span>
              <span className="text-foreground">{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="areas" className="scroll-mt-24 rounded-2xl bg-muted/50 p-6 sm:p-8">
        <h2 className="text-2xl font-bold mb-4">{t("areasWeServe", { city })}</h2>
        <div className="flex flex-wrap gap-2">
          {page.servingRegions.map((region) => (
            <span
              key={region}
              className="px-3 py-1.5 bg-card text-foreground rounded-full text-sm border border-border"
            >
              {region}
            </span>
          ))}
        </div>
      </section>
    </SeoArticleShell>
  );
}
