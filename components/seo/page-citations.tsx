import Link from "next/link";
import { useTranslations } from "next-intl";
import { BookOpen, ExternalLink, FileText } from "lucide-react";
import { DOCTORS } from "@/lib/seo-pages/constants";
import { hiToEnSlug, resolveSlug } from "@/lib/seo-pages/registry";
import {
  getPublicationPrimaryUrl,
  getPublicationsForEnglishSlug,
} from "@/lib/seo-pages/publications";

export default function PageCitations({ slug, lang }: { slug: string; lang: string }) {
  const t = useTranslations("templates.citations");
  const isHi = lang === "hi";
  const enSlug = isHi ? (hiToEnSlug.get(slug) ?? slug) : slug;
  const pubs = getPublicationsForEnglishSlug(enSlug);
  if (pubs.length === 0) return null;

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <div className="rounded-xl border border-primary/25 bg-primary/5 p-6">
        <div className="flex items-center gap-2 text-primary mb-2">
          <BookOpen className="size-4 shrink-0" />
          <span className="text-xs font-semibold uppercase tracking-wider">{t("eyebrow")}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-1">{t("heading")}</h2>
        <p className="text-sm text-muted-foreground mb-5">{t("subtitle")}</p>

        <ul className="space-y-4 list-none p-0">
          {pubs.map((pub) => {
            const doctorKey = pub.doctorKeys[0];
            const doctor = doctorKey === "lahre" ? DOCTORS.lahre : DOCTORS.prabha;
            const doctorSlug = resolveSlug(doctor.slug, lang);
            const doctorHref = isHi ? `/hi/${doctorSlug}` : `/${doctorSlug}`;
            const primaryUrl = getPublicationPrimaryUrl(pub);

            return (
              <li key={pub.id} className="rounded-lg border border-border bg-card p-4">
                <div className="flex flex-wrap items-center gap-2 mb-1.5 text-xs">
                  <span className="font-semibold text-primary">{pub.year}</span>
                  <span className="text-muted-foreground">&middot;</span>
                  <em className="text-muted-foreground">{pub.journal}</em>
                  {pub.authorRole && (
                    <span className="rounded bg-muted px-1.5 py-0.5 font-medium text-foreground">
                      {pub.authorRole}
                    </span>
                  )}
                  <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-medium text-emerald-700 dark:text-emerald-300">
                    PubMed
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                  {pub.title}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
                  {isHi ? pub.summary.hi : pub.summary.en}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-3 text-xs font-medium">
                  <Link href={doctorHref} className="text-primary hover:underline">
                    {isHi
                      ? doctorKey === "lahre" ? "डॉ. युवराज लाहरे" : "डॉ. दिब्या प्रभा"
                      : doctor.name}
                    {" "}&rarr;
                  </Link>
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <FileText className="size-3" />
                    <span>{pub.pmcid ? t("readFullText") : `PubMed ${pub.pmid}`}</span>
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
