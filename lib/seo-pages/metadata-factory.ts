import { Metadata } from "next";
import { SeoPage, SpecialistSeoPage, DoctorSeoPage, LocalizedString } from "./types";
import { CLINIC, DOCTORS } from "./constants";
import { resolveLocale } from "@/i18n/utils";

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

function getFaqLd(faqs: { question: LocalizedString; answer: LocalizedString }[], lang: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: resolveLocale(faq.question, lang),
      acceptedAnswer: {
        "@type": "Answer",
        text: resolveLocale(faq.answer, lang),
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
    medicalSpecialty:
      page.category === "doctor"
        ? (page as DoctorSeoPage).specializations[0]
        : (page as SpecialistSeoPage).specialistType.en,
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

function getMedicalConditionLd(name: string, lang: string) {
  const loc = lang === "hi" ? "में आमतौर पर इलाज किया जाता है" : "Commonly treated at";
  return {
    "@context": "https://schema.org",
    "@type": "MedicalCondition",
    name,
    epidemiology: `${loc} ${CLINIC.name}, ${CLINIC.address.city}, ${CLINIC.address.state}.`,
  };
}

function getMedicalProcedureLd(name: string, lang: string) {
  const loc = lang === "hi" ? "पर किया जाता है" : "Performed at";
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name,
    howPerformed: `${loc} ${CLINIC.name}, ${CLINIC.address.city}, ${CLINIC.address.state}.`,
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

export function generateJsonLd(page: SeoPage, lang: string = "en"): object[] {
  const slug = resolveLocale(page.slug, lang);
  const title = resolveLocale(page.title, lang);
  const blocks: object[] = [getClinicLd(), getBreadcrumbLd(slug, title)];

  if (page.faqs.length > 0) {
    blocks.push(getFaqLd(page.faqs, lang));
  }

  switch (page.jsonLdType) {
    case "Physician":
      blocks.push(getPhysicianLd(page as SpecialistSeoPage | DoctorSeoPage));
      break;
    case "MedicalCondition": {
      const name =
        "conditionName" in page
          ? resolveLocale((page as any).conditionName, lang)
          : title;
      blocks.push(getMedicalConditionLd(name, lang));
      break;
    }
    case "MedicalProcedure": {
      const name =
        "testName" in page
          ? resolveLocale((page as any).testName, lang)
          : title;
      blocks.push(getMedicalProcedureLd(name, lang));
      break;
    }
  }

  return blocks;
}

export function generateMetadata(page: SeoPage, lang: string = "en"): Metadata {
  const slug = resolveLocale(page.slug, lang);
  const metaTitle = resolveLocale(page.metaTitle, lang);
  const metaDescription = resolveLocale(page.metaDescription, lang);
  const keywords = resolveLocale(page.keywords, lang);
  const enSlug = page.slug.en;
  const hiSlug = page.slug.hi;
  const enUrl = `${CLINIC.url}/${enSlug}`;
  const hiUrl = `${CLINIC.url}/hi/${hiSlug}`;

  return {
    title: {
      absolute: metaTitle,
    },
    description: metaDescription,
    keywords,
    alternates: {
      canonical: lang === "hi" ? hiUrl : enUrl,
      languages: {
        en: enUrl,
        hi: hiUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: lang === "hi" ? hiUrl : enUrl,
      siteName: CLINIC.name,
      type: "website",
      locale: lang === "hi" ? "hi_IN" : "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
