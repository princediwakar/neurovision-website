import { InfoSeoPage } from "@/lib/seo-pages/types";
import { CLINIC } from "@/lib/seo-pages/constants";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import FaqSection from "@/components/seo/faq-section";
import SectionContent from "@/components/seo/section-content";
import SeoArticleShell, { type SeoTocItem } from "@/components/seo/seo-article-shell";
import {
  BarChart,
  Brain,
  Camera,
  ClipboardList,
  Clock,
  Eye,
  Handshake,
  Heart,
  Microscope,
  Phone,
  Pill,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Target,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Eye,
  Heart,
  Activity: BarChart,
  Shield: ShieldCheck,
  Scan: Microscope,
  Pill,
  Hand: Handshake,
  Zap,
  Camera,
  Target,
  Syringe,
  Scalpel: Stethoscope,
  Clock,
  Stethoscope,
  Clipboard: ClipboardList,
};

export default function InfoTemplate({ page, lang }: { page: InfoSeoPage; lang: string }) {
  const t = useTranslations("templates.info");
  const td = useTranslations("doctors");
  const ta = useTranslations("cta");
  const doctorName =
    page.clinician === "dr-lahre"
      ? td("lahreName")
      : page.clinician === "dr-prabha"
        ? td("prabhaName")
        : "Dr. Yuvraj Lahre & Dr. Dibya Prabha";

  const tocItems: SeoTocItem[] =
    page.sections.length >= 2
      ? page.sections.map((section, i) => ({
          id: `section-${i}`,
          label: section.heading,
        }))
      : [];

  return (
    <SeoArticleShell
      lang={lang}
      clinician={page.clinician}
      tocItems={tocItems}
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
              <h2 className="text-2xl font-bold">{page.callToAction}</h2>
              <p className="text-primary-foreground/90">{t("consultAt", { doctor: doctorName })}</p>
              <div className="flex flex-wrap gap-3 justify-center items-center pt-1">
                <OnlineBookingBtn buttonText={ta("bookOnline")} clinician={page.clinician} variant="inverted" />
                <BookAppointmentBtn buttonText={ta("whatsappUs")} />
              </div>
              <a
                href={CLINIC.telHref}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-foreground/90 hover:text-white hover:underline transition-colors"
              >
                <Phone className="size-4 shrink-0" />
                <span>{ta("callToBook", { phone: CLINIC.phoneDisplay })}</span>
              </a>
            </div>
          </section>
          <RelatedPages slugs={page.relatedPages} lang={lang} />
          <FaqSection faqs={page.faqs} />
        </>
      }
    >
      {page.sections.length >= 4 && (
        <nav
          aria-label={lang === "hi" ? "इस पृष्ठ पर" : "On this page"}
          className="lg:hidden bg-muted/50 border border-border rounded-xl p-5"
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {lang === "hi" ? "इस पृष्ठ पर" : "On this page"}
          </p>
          <ol className="space-y-1.5 list-decimal list-inside">
            {page.sections.map((section, i) => (
              <li key={i}>
                <a href={`#section-${i}`} className="text-sm text-primary hover:underline">
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {page.sections.map((section, i) => {
        const SectionIcon = section.icon ? iconMap[section.icon] : null;
        return (
          <section
            key={i}
            id={`section-${i}`}
            className={
              i % 2 === 0
                ? "scroll-mt-24 max-w-[68ch]"
                : "scroll-mt-24 rounded-2xl bg-muted/50 p-6 sm:p-8"
            }
          >
            <div className={i % 2 === 0 ? undefined : "max-w-[68ch]"}>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                {SectionIcon && <SectionIcon className="size-6 text-primary shrink-0" />}
                <span>{section.heading}</span>
              </h2>
              <SectionContent content={section.content} />
            </div>
          </section>
        );
      })}
    </SeoArticleShell>
  );
}
