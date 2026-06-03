import { DiagnosticSeoPage } from "@/lib/seo-pages/types";
import { DOCTORS } from "@/lib/seo-pages/constants";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { resolveLocale } from "@/i18n/utils";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import ProcedureSteps from "@/components/seo/procedure-steps";
import WarningSigns from "@/components/seo/warning-signs";

export default function DiagnosticTemplate({ page, lang }: { page: DiagnosticSeoPage; lang: string }) {
  const t = useTranslations("templates.diagnostic");
  const doctorQual = page.parentDepartment === "neurology" ? DOCTORS.lahre.name : page.parentDepartment === "ophthalmology" ? DOCTORS.prabha.name : `Dr. Yuvraj Lahre & Dr. Dibya Prabha`;
  const testName = resolveLocale(page.testName, lang);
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
        <h2 className="text-2xl font-bold mb-4">{t("whatIs", { test: testName })}</h2>
        <p className="text-foreground leading-relaxed text-lg">{resolveLocale(page.whatIsIt, lang)}</p>
      </section>

      <section className="bg-muted py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{t("whyItIsDone", { test: testName })}</h2>
          <ul className="space-y-2">
            {resolveLocale(page.whyItIsDone, lang).map((reason, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
                <span className="text-foreground">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcedureSteps
        steps={page.procedureSteps.map((s) => ({ ...s, title: resolveLocale(s.title, lang), description: resolveLocale(s.description, lang) }))}
        title={t("howItIsPerformed", { test: testName })}
      />

      <section className="bg-muted py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">{t("howToPrepare")}</h2>
          <ul className="space-y-2">
            {resolveLocale(page.preparation, lang).map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5 shrink-0">&bull;</span>
                <span className="text-foreground">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.relatedConditions.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-bold mb-4">{t("relatedConditions")}</h2>
          <p className="text-foreground mb-4">{resolveLocale(page.testName, lang)} helps diagnose and monitor these conditions. Explore our condition pages for more detailed information about each.</p>
          <div className="flex flex-wrap gap-2">
            {page.relatedConditions.map((slug) => {
              const resolved = resolveSlug(slug, lang);
              const href = lang === "hi" ? `/hi/${resolved}` : `/${resolved}`;
              return (
                <a key={slug} href={href} className="px-3 py-1.5 bg-primary/5 text-primary rounded-full text-sm hover:bg-primary/10 transition-colors border border-primary/20">
                  {slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).replace(" In Ranchi", " in Ranchi")}
                </a>
              );
            })}
          </div>
        </section>
      )}

      <RelatedPages slugs={page.relatedPages} lang={lang} />
    </main>
  );
}
