import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Clock, MapPin, Phone } from "lucide-react";
import { CLINIC, getClinicianName } from "@/lib/seo-pages/constants";
import type { Clinician } from "@/lib/seo-pages/types";
import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";

export interface SeoTocItem {
  id: string;
  label: string;
}

interface SeoArticleShellProps {
  hero: ReactNode;
  children: ReactNode;
  afterMain?: ReactNode;
  lang: string;
  clinician?: Clinician;
  tocItems?: SeoTocItem[];
  itemScope?: boolean;
  itemType?: string;
}

export default function SeoArticleShell({
  hero,
  children,
  afterMain,
  lang,
  clinician,
  tocItems,
  itemScope,
  itemType,
}: SeoArticleShellProps) {
  const tc = useTranslations("clinic");
  const cta = useTranslations("cta");
  const common = useTranslations("common");

  const mapsUrl =
    clinician === "dr-lahre"
      ? CLINIC.maps.lahre
      : clinician === "dr-prabha"
        ? CLINIC.maps.prabha
        : CLINIC.mapsUrl;

  const waMessage = clinician
    ? lang === "hi"
      ? `नमस्ते, मुझे ${getClinicianName(clinician, lang)} से अपॉइंटमेंट बुक करना है।`
      : `Hi, I want to book an appointment with ${getClinicianName(clinician, lang)} at Neurovision Clinic, Ranchi.`
    : lang === "hi"
      ? "नमस्ते, मुझे रांची स्थित न्यूरोविज़न क्लिनिक में अपॉइंटमेंट बुक करना है।"
      : "Hi, I want to book an appointment at Neurovision Clinic, Ranchi.";

  const tocHeading = lang === "hi" ? "इस पृष्ठ पर" : "On this page";

  return (
    <article itemScope={itemScope} itemType={itemType}>
      <section className="bg-muted/40 border-b border-border/60 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">{hero}</div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="lg:flex lg:items-start lg:gap-10 xl:gap-12">
          <div className="min-w-0 flex-1 space-y-10 sm:space-y-12">{children}</div>

          <aside
            className="hidden lg:block lg:w-[300px] xl:w-[320px] shrink-0"
            aria-label={tc("name")}
          >
            <div className="sticky top-[92px] space-y-4">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
                <div>
                  <p className="text-base font-bold text-foreground">{tc("name")}</p>
                  {clinician && clinician !== "both" && (
                    <p className="text-sm font-medium text-primary mt-0.5">
                      {getClinicianName(clinician, lang)}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5 text-xs text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <Clock className="size-4 text-primary shrink-0 mt-0.5" />
                    <span>{CLINIC.hours.full}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="size-4 text-primary shrink-0 mt-0.5" />
                    <span>{tc("fullAddress")}</span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <OnlineBookingBtn
                    buttonText={cta("bookOnline")}
                    clinician={clinician}
                    className="w-full"
                  />
                  <BookAppointmentBtn
                    buttonText={cta("whatsappUs")}
                    message={waMessage}
                    className="w-full"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60 text-xs font-medium text-muted-foreground">
                  <a
                    href={CLINIC.telHref}
                    className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <Phone className="size-3.5 shrink-0" />
                    <span>{CLINIC.phoneDisplay}</span>
                  </a>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <MapPin className="size-3.5 shrink-0" />
                    <span>{common("viewOnGoogleMaps")}</span>
                  </a>
                </div>
              </div>

              {tocItems && tocItems.length > 0 && (
                <nav
                  aria-label={tocHeading}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    {tocHeading}
                  </p>
                  <ol className="space-y-2 text-sm list-none p-0">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-muted-foreground hover:text-primary transition-colors leading-snug block"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>
          </aside>
        </div>
      </div>

      {afterMain}
    </article>
  );
}
