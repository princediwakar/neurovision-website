import BookAppointmentBtn from "../BookAppointmentBtn";
import OnlineBookingBtn from "../OnlineBookingBtn";
import HeroCarousel from "./hero-carousel";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { getTranslations } from "next-intl/server";
import { CLINIC } from "@/lib/seo-pages/constants";
import { MapPin, Phone } from "lucide-react";
import hero1 from "@/public/_static/illustrations/hero1.jpg";
import hero2 from "@/public/_static/illustrations/hero2.jpg";
import hero3 from "@/public/_static/illustrations/hero3.jpg";

export default async function HeroLanding({ lang }: { lang?: string }) {
  const t = await getTranslations("sections.hero");
  const cta = await getTranslations("cta");
  const images = [hero1, hero2, hero3];

  const heading = t.rich("heading", {
    highlight: (chunks) => <span className="text-primary">{chunks}</span>
  });

  const slideLabels = [t("slideLabels.0"), t("slideLabels.1"), t("slideLabels.2")];

  const waMessage =
    lang === "hi"
      ? "नमस्ते, मुझे रांची स्थित न्यूरोविज़न क्लिनिक में अपॉइंटमेंट बुक करना है।"
      : "Hi, I want to book an appointment at Neurovision Clinic, Ranchi.";

  return (
    <section className="relative py-10 sm:py-14 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
      >
        <div className="blur-[106px] h-56 bg-gradient-to-br from-blue-500 to-green-400 dark:from-blue-800"></div>
        <div className="blur-[106px] h-32 bg-gradient-to-r from-yellow-400 to-orange-500 dark:to-yellow-600"></div>
      </div>
      <MaxWidthWrapper className="flex flex-col items-center gap-8 lg:flex-row lg:gap-10 lg:items-center">
        <div className="space-y-6 lg:w-1/2">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-muted-foreground shadow-sm">
            <MapPin className="size-3.5 text-primary shrink-0" />
            <span>{t("locationHours")}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl break-words">
            {heading}
          </h1>

          <p className="max-w-xl text-base text-muted-foreground sm:text-lg leading-relaxed">
            {t("description")}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <OnlineBookingBtn buttonText={cta("bookOnline")} />
            <BookAppointmentBtn buttonText={t("bookButton")} message={waMessage} />
            <a
              href={CLINIC.telHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-full border border-primary/40 bg-primary/10 text-primary font-semibold text-sm sm:text-base hover:bg-primary/20 transition-colors"
            >
              <Phone className="size-4 shrink-0" />
              <span>{CLINIC.phoneDisplay}</span>
            </a>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 rounded-full border border-border bg-card text-foreground font-medium text-sm sm:text-base hover:border-primary hover:text-primary transition-colors"
            >
              <MapPin className="size-4 shrink-0 text-primary" />
              <span>{cta("getDirections")}</span>
            </a>
          </div>

          <p className="max-w-lg text-xs sm:text-sm text-muted-foreground">
            {t("trustBadge")}
          </p>
        </div>
        <div className="w-full max-w-md lg:w-1/2 lg:max-w-none">
          <HeroCarousel images={images} slideLabels={slideLabels} />
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
