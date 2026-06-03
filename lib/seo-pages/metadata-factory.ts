import { Metadata } from "next";
import { SeoPage, SpecialistSeoPage, DoctorSeoPage } from "./types";
import { CLINIC, DOCTORS } from "./constants";
import { enToHiSlug, hiToEnSlug } from "./registry";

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
    medicalSpecialty:
      page.category === "doctor"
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
  const slug = page.slug;
  const title = page.title;
  const blocks: object[] = [getClinicLd(), getBreadcrumbLd(slug, title)];

  if (page.faqs.length > 0) {
    blocks.push(getFaqLd(page.faqs));
  }

  switch (page.jsonLdType) {
    case "Physician":
      blocks.push(getPhysicianLd(page as SpecialistSeoPage | DoctorSeoPage));
      break;
    case "MedicalCondition": {
      const name =
        "conditionName" in page
          ? (page as { conditionName: string }).conditionName
          : title;
      blocks.push(getMedicalConditionLd(name, lang));
      break;
    }
    case "MedicalProcedure": {
      const name =
        "testName" in page
          ? (page as { testName: string }).testName
          : title;
      blocks.push(getMedicalProcedureLd(name, lang));
      break;
    }
  }

  return blocks;
}

export function generateMetadata(page: SeoPage, lang: string = "en"): Metadata {
  const slug = page.slug;
  const metaTitle = page.metaTitle;
  const metaDescription = page.metaDescription;
  const keywords = page.keywords;

  const isHi = lang === "hi";
  const enSlug = isHi ? (hiToEnSlug.get(slug) ?? slug) : slug;
  const hiSlug = isHi ? slug : (enToHiSlug.get(slug) ?? slug);

  const enUrl = `${CLINIC.url}/${enSlug}`;
  const hiUrl = `${CLINIC.url}/hi/${hiSlug}`;

  return {
    title: {
      absolute: metaTitle,
    },
    description: metaDescription,
    keywords,
    alternates: {
      canonical: isHi ? hiUrl : enUrl,
      languages: {
        en: enUrl,
        hi: hiUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: isHi ? hiUrl : enUrl,
      siteName: CLINIC.name,
      type: "website",
      locale: isHi ? "hi_IN" : "en_IN",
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
