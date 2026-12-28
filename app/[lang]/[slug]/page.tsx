import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ShieldCheck } from "lucide-react";
import { getSeoPage, getAllSlugs, resolveSlug } from "@/lib/seo-pages/registry";
import { generateMetadata as seoMetadata } from "@/lib/seo-pages/metadata-factory";
import { getContentDates } from "@/lib/seo-pages/content-dates";
import { DOCTORS } from "@/lib/seo-pages/constants";

import Breadcrumbs from "@/components/seo/breadcrumbs";
import JsonLdScripts from "@/components/seo/json-ld";
import ClinicInfoBar from "@/components/seo/clinic-info-bar";
import CTA from "@/components/sections/cta";

import SpecialistTemplate from "@/templates/seo/specialist-template";
import ConditionTemplate from "@/templates/seo/condition-template";
import DiagnosticTemplate from "@/templates/seo/diagnostic-template";
import SymptomTemplate from "@/templates/seo/symptom-template";
import LocationTemplate from "@/templates/seo/location-template";
import InfoTemplate from "@/templates/seo/info-template";
import DoctorTemplate from "@/templates/seo/doctor-template";

interface PageProps {
  params: Promise<{ slug: string; lang: string }>;
}

export async function generateStaticParams() {
  const allEn = getAllSlugs("en").map((slug) => ({ slug, lang: "en" }));
  const allHi = getAllSlugs("hi").map((slug) => ({ slug, lang: "hi" }));
  return [...allEn, ...allHi];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, lang } = await params;
  setRequestLocale(lang);
  const page = getSeoPage(slug, lang);
  if (!page) return {};
  return seoMetadata(page, lang);
}

function renderTemplate(page: ReturnType<typeof getSeoPage>, lang: string) {
  if (!page) return null;
  switch (page.category) {
    case "specialist":
      return <SpecialistTemplate page={page} lang={lang} />;
    case "condition":
      return <ConditionTemplate page={page} lang={lang} />;
    case "diagnostic":
      return <DiagnosticTemplate page={page} lang={lang} />;
    case "symptom":
      return <SymptomTemplate page={page} lang={lang} />;
    case "location":
      return <LocationTemplate page={page} lang={lang} />;
    case "info":
      return <InfoTemplate page={page} lang={lang} />;
    case "doctor":
      return <DoctorTemplate page={page} lang={lang} />;
  }
}

const REVIEWERS = {
  "dr-lahre": {
    slug: DOCTORS.lahre.slug,
    nameEn: "Dr. Yuvraj Lahre",
    credEn: "DM Neurology (AIIMS)",
    nameHi: "डॉ. युवराज लाहरे",
    credHi: "DM न्यूरोलॉजी (AIIMS)",
  },
  "dr-prabha": {
    slug: DOCTORS.prabha.slug,
    nameEn: "Dr. Dibya Prabha",
    credEn: "MS Ophthalmology, LV Prasad Retina Fellow",
    nameHi: "डॉ. दिब्या प्रभा",
    credHi: "MS नेत्र रोग, LV प्रसाद रेटिना फेलो",
  },
} as const;

function formatDate(iso: string, lang: string) {
  return new Date(iso).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function SeoPage({ params }: PageProps) {
  const { slug, lang } = await params;
  setRequestLocale(lang);
  const page = getSeoPage(slug, lang);

  if (!page) {
    notFound();
  }

  const isHi = lang === "hi";
  const dates = getContentDates(page.slug);
  const reviewer =
    page.category !== "doctor" &&
    page.category !== "location" &&
    page.clinician !== "both"
      ? REVIEWERS[page.clinician]
      : null;
  const hasSeparateUpdate = Boolean(
    dates.datePublished &&
      dates.dateModified &&
      dates.dateModified !== dates.datePublished
  );
  const reviewDate = dates.dateModified || dates.datePublished;

  return (
    <>
      <JsonLdScripts page={page} lang={lang} />
      <Breadcrumbs slug={page.slug} title={page.title} lang={lang} category={page.category} />

      {reviewer && (
        <div className="border-y border-border/60 bg-muted/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary shrink-0" aria-hidden="true" />
            <span>
              {isHi ? "चिकित्सीय समीक्षा: " : "Medically reviewed by "}
              <Link
                href={`${isHi ? "/hi" : ""}/${resolveSlug(reviewer.slug, lang)}`}
                className="font-medium text-foreground hover:text-primary hover:underline transition-colors"
              >
                {isHi ? reviewer.nameHi : reviewer.nameEn}
              </Link>
              {" · "}
              {isHi ? reviewer.credHi : reviewer.credEn}
            </span>
            {reviewDate && (
              <span>
                {" · "}
                {hasSeparateUpdate
                  ? (isHi ? "अद्यतन " : "Updated ")
                  : (isHi ? "समीक्षित " : "Reviewed ")}
                {formatDate(reviewDate, lang)}
              </span>
            )}
          </div>
        </div>
      )}

      {renderTemplate(page, lang)}

      {dates.datePublished && (!reviewer || hasSeparateUpdate) && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-2 text-xs text-muted-foreground">
          {isHi ? "प्रकाशित" : "Published"}: {formatDate(dates.datePublished, lang)}
          {!reviewer && hasSeparateUpdate && dates.dateModified && (
            <> &middot; {isHi ? "अद्यतन" : "Updated"}: {formatDate(dates.dateModified, lang)}</>
          )}
        </div>
      )}

      <ClinicInfoBar lang={lang} />
      <CTA lang={lang} />
    </>
  );
}
