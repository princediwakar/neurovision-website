import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  Award,
  BookOpen,
  ChevronDown,
  ExternalLink,
  FileText,
  FlaskConical,
  Globe,
} from "lucide-react";
import {
  DOCTOR_ACADEMIC_PROFILES,
  DOCTOR_CONFERENCE_ABSTRACTS,
  type DoctorKey,
  getDoctorPublications,
} from "@/lib/seo-pages/publications";

function highlightAuthor(authors: string, doctorKey: DoctorKey) {
  const token = doctorKey === "lahre" ? "Lahre Y" : "Prabha D";
  const parts = authors.split(token);
  if (parts.length < 2) return authors;
  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <strong className="font-semibold text-foreground">{token}</strong>
      )}
    </span>
  ));
}

export default function DoctorPublications({
  doctorKey,
  lang,
}: {
  doctorKey: DoctorKey;
  lang: string;
}) {
  const t = useTranslations("templates.doctor.publications");
  const isHi = lang === "hi";
  const profile = DOCTOR_ACADEMIC_PROFILES[doctorKey];
  const { pubmed, additional } = getDoctorPublications(doctorKey);
  const abstracts = DOCTOR_CONFERENCE_ABSTRACTS[doctorKey];
  const totalPapers = pubmed.length + additional.length;
  const firstAuthorCount = pubmed.filter((p) => p.authorRole === "First Author").length;

  return (
    <section className="max-w-5xl mx-auto px-4 py-10" id="publications">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            <FlaskConical className="size-3.5" />
            {t("eyebrow")}
          </span>
          <h2 className="text-2xl font-bold text-foreground">{t("heading")}</h2>
          <p className="text-sm text-muted-foreground mt-1">{t("subtitle")}</p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t("statPubmed", { count: pubmed.length })}
          </span>
          <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-foreground">
            {t("statTotal", { count: totalPapers })}
          </span>
          {firstAuthorCount > 0 && (
            <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-foreground">
              {t("statFirstAuthor", { count: firstAuthorCount })}
            </span>
          )}
        </div>
      </div>

      {/* Academic profiles & identifiers */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs font-medium text-muted-foreground mr-1 flex items-center gap-1">
          <Globe className="size-3.5" />
          {t("profilesLabel")}:
        </span>
        {profile.profileLinks.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              link.kind === "orcid"
                ? "border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
                : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
            }`}
          >
            <span>{link.label}</span>
            <ExternalLink className="size-3 opacity-75" />
          </a>
        ))}
        {profile.orcid && (
          <span className="text-xs text-muted-foreground ml-1 font-mono">
            ORCID: {profile.orcid}
          </span>
        )}
      </div>

      {/* Speaking photo (when available) + memberships */}
      <div
        className={`grid gap-4 mb-8 ${
          profile.speakingPhoto ? "md:grid-cols-[1.2fr_1fr]" : "grid-cols-1"
        }`}
      >
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Award className="size-4 text-primary" />
            {t("membershipsHeading")}
          </h3>
          <div className="flex flex-wrap gap-2">
            {profile.memberships.map((m) => (
              <span
                key={m}
                className="rounded-lg border border-border bg-muted/60 px-2.5 py-1 text-xs text-foreground"
              >
                {m}
              </span>
            ))}
          </div>
          {profile.awards.length > 0 && (
            <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
              {profile.awards.map((award) => (
                <li key={award} className="flex items-start gap-2">
                  <span className="text-primary font-bold">&bull;</span>
                  <span>{award}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {profile.speakingPhoto && (
          <figure className="rounded-xl border border-border bg-card overflow-hidden flex flex-col">
            <div className="relative h-44 w-full">
              <Image
                src={profile.speakingPhoto.src}
                alt={isHi ? profile.speakingPhoto.alt.hi : profile.speakingPhoto.alt.en}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
            <figcaption className="px-3.5 py-2 text-xs text-muted-foreground">
              {isHi ? profile.speakingPhoto.caption.hi : profile.speakingPhoto.caption.en}
            </figcaption>
          </figure>
        )}
      </div>

      {/* PubMed-indexed peer-reviewed papers */}
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <BookOpen className="size-4 text-primary" />
        {t("pubmedHeading")}
      </h3>
      <ol className="space-y-4 list-none p-0">
        {pubmed.map((pub) => (
          <li
            key={pub.id}
            className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                {pub.year}
              </span>
              {pub.authorRole && (
                <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
                  {pub.authorRole}
                </span>
              )}
              {pub.studyType && (
                <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">
                  {pub.studyType}
                </span>
              )}
              <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                PubMed Indexed
              </span>
            </div>

            <h4 className="text-base font-semibold text-foreground leading-snug">
              {pub.title}
            </h4>
            <p className="text-xs text-muted-foreground mt-1.5">
              {highlightAuthor(pub.authors, doctorKey)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              <em className="text-foreground/90">{pub.journal}</em>
              {pub.volumeIssuePages ? `, ${pub.volumeIssuePages}` : ""}
              {pub.note ? ` · ${pub.note}` : ""}
            </p>
            <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">
              {isHi ? pub.summary.hi : pub.summary.en}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mt-3.5 text-xs font-medium">
              {pub.pmid && (
                <a
                  href={`https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <span>PubMed: {pub.pmid}</span>
                  <ExternalLink className="size-3" />
                </a>
              )}
              {pub.pmcid && (
                <a
                  href={`https://pmc.ncbi.nlm.nih.gov/articles/${pub.pmcid}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary hover:bg-primary/20 transition-colors"
                >
                  <FileText className="size-3" />
                  <span>{t("pmcFullText")}</span>
                </a>
              )}
              {pub.doi && (
                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                >
                  <span>DOI: {pub.doi}</span>
                  <ExternalLink className="size-3" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      {/* Secondary collapsible section for additional DOI papers + conference abstracts */}
      <details className="mt-6 group rounded-xl border border-border bg-muted/40 p-4">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-foreground">
          <span>
            {t("moreHeading", {
              papers: additional.length,
              abstracts: abstracts.length,
            })}
          </span>
          <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
        </summary>

        <div className="mt-4 space-y-6">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              {t("additionalPapersLabel")}
            </h4>
            <ul className="space-y-2.5 text-sm list-none p-0">
              {additional.map((pub) => (
                <li
                  key={pub.id}
                  className="border-b border-border/60 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <div className="font-medium text-foreground">
                    {pub.title} <span className="text-muted-foreground font-normal">({pub.year})</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {highlightAuthor(pub.authors, doctorKey)} &middot; <em>{pub.journal}</em>
                    {pub.volumeIssuePages ? `, ${pub.volumeIssuePages}` : ""}
                    {pub.doi && (
                      <>
                        {" "}&middot;{" "}
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          DOI
                        </a>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              {t("conferencesLabel")}
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground list-none p-0">
              {abstracts.map((ab, idx) => (
                <li key={idx} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-semibold text-foreground">{ab.event}:</span>
                  <span>
                    {ab.title} &middot; <em>{ab.venue}</em>
                    {ab.refId ? ` (${ab.refId})` : ""}
                  </span>
                  {ab.url && (
                    <a
                      href={ab.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-primary hover:underline"
                    >
                      Link <ExternalLink className="size-2.5" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </section>
  );
}
