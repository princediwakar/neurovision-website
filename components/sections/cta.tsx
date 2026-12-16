import BookAppointmentBtn from "../BookAppointmentBtn";
import OnlineBookingBtn from "../OnlineBookingBtn";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { getTranslations } from "next-intl/server";
import { CLINIC } from "@/lib/seo-pages/constants";
import { MapPin, Phone } from "lucide-react";

export default async function CTA({ lang }: { lang?: string }) {
  const t = await getTranslations("sections.cta");
  const cta = await getTranslations("cta");
  const waMessage =
    lang === "hi"
      ? "नमस्ते, मुझे रांची स्थित न्यूरोविज़न क्लिनिक में अपॉइंटमेंट बुक करना है।"
      : "Hi, I want to book an appointment at Neurovision Clinic, Ranchi.";

  return (
    <section className="py-16 w-full relative mt-12 overflow-hidden">
      <div className="absolute inset-0 w-screen left-1/2 -translate-x-1/2 bg-gradient-to-br from-blue-600 to-teal-500 dark:from-blue-800 dark:to-teal-600" />
      <div className="relative z-10">
        <MaxWidthWrapper>
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {t("heading")}
            </h2>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
              {t("description")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <OnlineBookingBtn buttonText={cta("bookOnline")} variant="inverted" />
              <a
                href={CLINIC.telHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 bg-white/15 backdrop-blur-sm text-white px-5 py-3 text-sm sm:text-base font-semibold hover:bg-white/25 transition-colors"
              >
                <Phone className="size-4 shrink-0" />
                <span>{cta("callToBook", { phone: CLINIC.phoneDisplay })}</span>
              </a>
              <BookAppointmentBtn buttonText={t("buttonText")} message={waMessage} />
              <a
                href={CLINIC.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 bg-white/10 backdrop-blur-sm text-white px-5 py-3 text-sm sm:text-base font-semibold hover:bg-white/20 transition-colors"
              >
                <MapPin className="size-4 shrink-0" />
                <span>{cta("getDirections")}</span>
              </a>
            </div>
          </div>
        </MaxWidthWrapper>
      </div>
    </section>
  );
}
