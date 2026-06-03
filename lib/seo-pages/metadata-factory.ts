import { Metadata } from "next";
import { SeoPage, SpecialistSeoPage, DoctorSeoPage } from "./types";
import { CLINIC, DOCTORS } from "./constants";

// Types for JSON-LD
interface JsonLdBase {
  "@context": "https://schema.org";
  "@type": string;
}

interface MedicalClinicLd extends JsonLdBase {
  "@type": "MedicalClinic";
  name: string;
  url: string;
  logo: string;
  telephone: string;
  email: string;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    "@type": "GeoCoordinates";
    latitude: number;
    longitude: number;
  };
  openingHours: string;
}

function getBreadcrumbLd(slug: string, title: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: CLINIC.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: `${CLINIC.url}/${slug}`,
      },
    ],
  };
}

function getFaqLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function getPhysicianLd(page: SpecialistSeoPage | DoctorSeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: page.doctorName,
    image: `${CLINIC.url}${page.doctorImage}`,
    medicalSpecialty: page.category === "doctor"
      ? (page as DoctorSeoPage).specializations[0]
      : (page as SpecialistSeoPage).specialistType,
    affiliation: {
      "@type": "MedicalClinic",
      name: CLINIC.name,
      url: CLINIC.url,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address.street,
      addressLocality: CLINIC.address.city,
      addressRegion: CLINIC.address.state,
      postalCode: CLINIC.address.postalCode,
      addressCountry: CLINIC.address.country,
    },
    telephone: CLINIC.phone,
  };
}

function getMedicalConditionLd(name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalCondition",
    name,
    epidemiology: `Commonly treated at ${CLINIC.name}, ${CLINIC.address.city}, ${CLINIC.address.state}.`,
  };
}

function getMedicalProcedureLd(name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name,
    howPerformed: `Performed at ${CLINIC.name}, ${CLINIC.address.city}, ${CLINIC.address.state}.`,
  };
}

function getClinicLd(): MedicalClinicLd {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: CLINIC.name,
    url: CLINIC.url,
    logo: CLINIC.logo,
    telephone: CLINIC.phone,
    email: CLINIC.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.address.street,
      addressLocality: CLINIC.address.city,
      addressRegion: CLINIC.address.state,
      postalCode: CLINIC.address.postalCode,
      addressCountry: CLINIC.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC.geo.latitude,
      longitude: CLINIC.geo.longitude,
    },
    openingHours: CLINIC.hours.full,
  };
}

// Generate all JSON-LD blocks for a page
export function generateJsonLd(page: SeoPage): object[] {
  const blocks: object[] = [getClinicLd(), getBreadcrumbLd(page.slug, page.title)];

  if (page.faqs.length > 0) {
    blocks.push(getFaqLd(page.faqs));
  }

  switch (page.jsonLdType) {
    case "Physician":
      blocks.push(getPhysicianLd(page as SpecialistSeoPage | DoctorSeoPage));
      break;
    case "MedicalCondition":
      blocks.push(getMedicalConditionLd(
        "conditionName" in page ? (page as any).conditionName || page.title : page.title
      ));
      break;
    case "MedicalProcedure":
      blocks.push(getMedicalProcedureLd(
        "testName" in page ? (page as any).testName || page.title : page.title
      ));
      break;
  }

  return blocks;
}

// Generate Next.js Metadata from a page
export function generateMetadata(page: SeoPage): Metadata {
  return {
    title: {
      absolute: page.metaTitle,
    },
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: {
      canonical: page.canonical || `${CLINIC.url}/${page.slug}`,
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${CLINIC.url}/${page.slug}`,
      siteName: CLINIC.name,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
