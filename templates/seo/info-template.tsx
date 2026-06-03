import { InfoSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS } from "@/lib/seo-pages/constants";
import { resolveLocale } from "@/i18n/utils";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import { Icons } from "@/components/shared/icons";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain: Icons.brain,
  Eye: Icons.eye,
  Heart: Icons.heart,
  Activity: Icons.chartBar,
  Shield: Icons.shieldCheck,
  Scan: Icons.microscope,
  Pill: Icons.pill,
  Hand: Icons.handshake,
  Zap: Icons.zap,
  Camera: Icons.camera,
  Target: Icons.target,
  Syringe: Icons.syringe,
  Scalpel: Icons.stethoscope,
  Clock: Icons.clock,
  Stethoscope: Icons.stethoscope,
  Clipboard: Icons.clipboardList,
};

export default function InfoTemplate({ page, lang }: { page: InfoSeoPage; lang: string }) {
  const t = useTranslations("templates.info");
  const doctorName = page.clinician === "dr-lahre" ? DOCTORS.lahre.name : page.clinician === "dr-prabha" ? DOCTORS.prabha.name : `Dr. Yuvraj Lahre & Dr. Dibya Prabha`;
  return (
    <main>
      <section className="bg-card text-foreground py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold tracking-wider uppercase text-primary/80">{resolveLocale(page.hero.label, lang)}</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6">{resolveLocale(page.hero.title, lang)}</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{resolveLocale(page.hero.subtitle, lang)}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        {page.sections.map((section, i) => (
          <section key={i} className={i % 2 === 0 ? "" : "bg-muted -mx-4 px-4 py-8 rounded-lg"}>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              {section.icon && iconMap[section.icon] && (() => { const Icon = iconMap[section.icon]; return <Icon className="size-6 text-primary" />; })()}
              {resolveLocale(section.heading, lang)}
            </h2>
            <p className="text-foreground leading-relaxed text-lg">{resolveLocale(section.content, lang)}</p>
          </section>
        ))}
      </div>

      <section className="bg-primary text-primary-foreground py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">{resolveLocale(page.callToAction, lang)}</h2>
          <p className="text-primary-foreground/90 mb-6">{t("consultAt", { doctor: doctorName })}</p>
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
