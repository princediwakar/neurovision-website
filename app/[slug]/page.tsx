import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoPage, getAllSlugs } from "@/lib/seo-pages/registry";
import { generateMetadata as seoMetadata } from "@/lib/seo-pages/metadata-factory";

import Breadcrumbs from "@/components/seo/breadcrumbs";
import JsonLdScripts from "@/components/seo/json-ld";
import ClinicInfoBar from "@/components/seo/clinic-info-bar";

// Dynamically import the appropriate template
import SpecialistTemplate from "@/templates/seo/specialist-template";
import ConditionTemplate from "@/templates/seo/condition-template";
import DiagnosticTemplate from "@/templates/seo/diagnostic-template";
import SymptomTemplate from "@/templates/seo/symptom-template";
import LocationTemplate from "@/templates/seo/location-template";
import InfoTemplate from "@/templates/seo/info-template";
import DoctorTemplate from "@/templates/seo/doctor-template";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate all static paths at build time
export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Dynamic params = false means any slug not in generateStaticParams returns 404
export const dynamicParams = false;

// Generate metadata for each page
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) return {};
  return seoMetadata(page);
}

function renderTemplate(page: ReturnType<typeof getSeoPage>) {
  if (!page) return null;
  switch (page.category) {
    case "specialist":
      return <SpecialistTemplate page={page} />;
    case "condition":
      return <ConditionTemplate page={page} />;
    case "diagnostic":
      return <DiagnosticTemplate page={page} />;
    case "symptom":
      return <SymptomTemplate page={page} />;
    case "location":
      return <LocationTemplate page={page} />;
    case "info":
      return <InfoTemplate page={page} />;
    case "doctor":
      return <DoctorTemplate page={page} />;
  }
}

// Page component
export default async function SeoPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getSeoPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <JsonLdScripts page={page} />
      <Breadcrumbs slug={page.slug} title={page.title} />
      {renderTemplate(page)}
      <ClinicInfoBar />
    </>
  );
}
