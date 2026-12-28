import { CLINIC, DOCTORS } from "./constants";
import {
  DOCTOR_ACADEMIC_PROFILES,
  type DoctorKey,
  getDoctorPublications,
  getDoctorSameAsUrls,
} from "./publications";
import { resolveSlug } from "./registry";
import { buildScholarlyArticleLd } from "./schema-doctor";

const SITE_ID = `${CLINIC.url}/#website`;
const CLINIC_ID = `${CLINIC.url}/#clinic`;
const doctorId = (key: DoctorKey) => `${CLINIC.url}/${DOCTORS[key].slug}`;

const AVAILABLE_SERVICES = [
  ["MedicalTherapy", "Migraine and Headache Disorders"], ["MedicalTherapy", "Epilepsy Management"],
  ["MedicalTherapy", "Stroke Care and Rehabilitation"], ["MedicalTherapy", "Parkinson's Disease and Movement Disorders"],
  ["MedicalTherapy", "Neuropathy and Nerve Disorders"], ["MedicalTherapy", "Spine and Back Pain Management"],
  ["MedicalTest", "EEG Test"], ["MedicalTest", "Nerve Conduction Study (NCS)"],
  ["MedicalTest", "VEP Test (Visual Evoked Potential)"], ["MedicalTherapy", "Diabetic Retinopathy Management"],
  ["MedicalProcedure", "Retinal Detachment Surgery"], ["MedicalProcedure", "Cataract Surgery"],
  ["MedicalTherapy", "Macular Degeneration Treatment"], ["MedicalTherapy", "Glaucoma Management"],
  ["MedicalTherapy", "Ocular Oncology"], ["MedicalTest", "OCT Scan"], ["MedicalTest", "OCTA Scan"],
  ["MedicalProcedure", "Retinal Laser Treatment"], ["MedicalProcedure", "Vitrectomy Surgery"],
].map(([type, name]) => ({ "@type": type, name }));

const clinicRef = () => ({ "@type": "MedicalClinic", "@id": CLINIC_ID, name: CLINIC.name, url: CLINIC.url });

const postalAddress = () => ({
  "@type": "PostalAddress",
  streetAddress: CLINIC.address.street,
  addressLocality: CLINIC.address.city,
  addressRegion: CLINIC.address.state,
  postalCode: CLINIC.address.postalCode,
  addressCountry: CLINIC.address.country,
});

function buildPhysicianNode(key: DoctorKey, lang: string) {
  const doc = DOCTORS[key];
  const profile = DOCTOR_ACADEMIC_PROFILES[key];
  const canonicalId = doctorId(key);
  const url = lang === "hi" ? `${CLINIC.url}/hi/${resolveSlug(doc.slug, lang)}` : canonicalId;
  const mapsLink = key === "lahre" ? CLINIC.maps.lahre : CLINIC.maps.prabha;

  const credentials: string[] = [doc.qualifications];
  for (const extra of profile.additionalCredentials) {
    if (!credentials.some((c) => c.includes(extra.split(" ")[0]))) credentials.push(extra);
  }

  const identifiers = [
    profile.orcid && { "@type": "PropertyValue", propertyID: "ORCID", value: profile.orcid, url: `https://orcid.org/${profile.orcid}` },
    profile.openAlexId && { "@type": "PropertyValue", propertyID: "OpenAlex", value: profile.openAlexId, url: `https://openalex.org/${profile.openAlexId}` },
    profile.aiosNumber && { "@type": "PropertyValue", propertyID: "AIOS Membership", value: profile.aiosNumber },
  ].filter(Boolean);

  return {
    "@type": "Physician",
    "@id": canonicalId,
    name: doc.name,
    url,
    image: `${CLINIC.url}${doc.image}`,
    description: doc.shortBio,
    jobTitle: doc.title,
    medicalSpecialty: key === "lahre" ? "Neurology" : "Ophthalmology",
    telephone: CLINIC.phone,
    address: postalAddress(),
    alumniOf: doc.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
    hasCredential: credentials.map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
    knowsAbout: [...doc.specializations],
    sameAs: getDoctorSameAsUrls(key, mapsLink),
    identifier: identifiers.length > 0 ? identifiers : undefined,
    memberOf: profile.memberships.map((name) => ({ "@type": "MedicalOrganization", name })),
    award: profile.awards,
    subjectOf: getDoctorPublications(key).pubmed.map((pub) =>
      buildScholarlyArticleLd(pub, canonicalId, doc.name),
    ),
    worksFor: { "@id": CLINIC_ID },
  };
}

function buildClinicNode() {
  return {
    "@type": "MedicalClinic",
    "@id": CLINIC_ID,
    url: CLINIC.url,
    name: CLINIC.name,
    alternateName: CLINIC.alternateName,
    logo: CLINIC.logo,
    image: {
      "@type": "ImageObject",
      url: `${CLINIC.url}/_static/illustrations/hero1.jpg`,
      caption: CLINIC.name,
    },
    telephone: CLINIC.phone,
    email: CLINIC.email,
    address: postalAddress(),
    geo: { "@type": "GeoCoordinates", latitude: CLINIC.geo.latitude, longitude: CLINIC.geo.longitude },
    openingHours: CLINIC.hours.full,
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    }],
    medicalSpecialty: ["Neurology", "Ophthalmology"],
    areaServed: CLINIC.serviceRegions.map((name) => ({ "@type": "Place", name })),
    hasMap: { "@type": "Map", url: `https://www.google.com/maps/place/?q=place_id:${CLINIC.placeId}` },
    identifier: { "@type": "PropertyValue", propertyID: "Google Place ID", value: CLINIC.placeId },
    sameAs: [CLINIC.social.facebook, CLINIC.social.instagram, CLINIC.mapsUrl],
    availableService: AVAILABLE_SERVICES,
    employee: [{ "@id": doctorId("lahre") }, { "@id": doctorId("prabha") }],
  };
}

function buildBreadcrumbNode(lang: string, path: string, label: string) {
  const isHi = lang === "hi";
  const prefix = isHi ? "/hi" : "";
  return {
    "@type": "BreadcrumbList",
    "@id": `${CLINIC.url}${prefix}${path}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isHi ? "होम" : "Home", item: isHi ? `${CLINIC.url}/hi` : CLINIC.url },
      { "@type": "ListItem", position: 2, name: label, item: `${CLINIC.url}${prefix}${path}` },
    ],
  };
}

export function buildHomepageJsonLd(lang: string, faqs: Array<{ question: string; answer: string }>) {
  const isHi = lang === "hi";
  const pageUrl = isHi ? `${CLINIC.url}/hi` : CLINIC.url;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: CLINIC.url,
        name: CLINIC.name,
        alternateName: CLINIC.alternateName,
        inLanguage: ["en-IN", "hi-IN"],
        publisher: { "@id": CLINIC_ID },
      },
      buildClinicNode(),
      buildPhysicianNode("lahre", lang),
      buildPhysicianNode("prabha", lang),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: isHi ? "hi-IN" : "en-IN",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

export function buildDoctorsPageJsonLd(lang: string) {
  const isHi = lang === "hi";
  const pageUrl = `${CLINIC.url}${isHi ? "/hi" : ""}/doctors`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(lang, "/doctors", isHi ? "डॉक्टर्स" : "Doctors"),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: isHi ? "डॉक्टर्स से मिलें | न्यूरोविज़न क्लिनिक" : "Our Doctors | Neurovision Clinic",
        inLanguage: isHi ? "hi-IN" : "en-IN",
        isPartOf: { "@id": SITE_ID, "@type": "WebSite", name: CLINIC.name, url: CLINIC.url },
        about: clinicRef(),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            { "@type": "ListItem", position: 1, item: { "@id": doctorId("lahre") } },
            { "@type": "ListItem", position: 2, item: { "@id": doctorId("prabha") } },
          ],
        },
      },
      buildPhysicianNode("lahre", lang),
      buildPhysicianNode("prabha", lang),
    ],
  };
}

export function buildVideosPageJsonLd(lang: string, videos: Array<{ id: string; title: string; description: string }>) {
  const isHi = lang === "hi";
  const pageUrl = `${CLINIC.url}${isHi ? "/hi" : ""}/videos`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(lang, "/videos", isHi ? "वीडियोज़" : "Videos"),
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: isHi ? "न्यूरोलॉजी व नेत्र देखभाल वीडियो" : "Neurology & Eye Care Videos",
        inLanguage: isHi ? "hi-IN" : "en-IN",
        isPartOf: { "@id": SITE_ID, "@type": "WebSite", name: CLINIC.name, url: CLINIC.url },
        about: clinicRef(),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: videos.map((v, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "VideoObject",
              name: v.title,
              description: v.description,
              embedUrl: `https://www.youtube.com/embed/${v.id}`,
              contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
              thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
              publisher: clinicRef(),
            },
          })),
        },
      },
    ],
  };
}

export function buildGalleryPageJsonLd(lang: string, images: string[]) {
  const isHi = lang === "hi";
  const pageUrl = `${CLINIC.url}${isHi ? "/hi" : ""}/gallery`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(lang, "/gallery", isHi ? "गैलरी" : "Gallery"),
      {
        "@type": "ImageGallery",
        "@id": `${pageUrl}#gallery`,
        url: pageUrl,
        name: isHi ? "न्यूरोविज़न क्लिनिक गैलरी" : "Neurovision Clinic Gallery",
        inLanguage: isHi ? "hi-IN" : "en-IN",
        about: clinicRef(),
        image: images.slice(0, 12).map((src) => (src.startsWith("http") ? src : `${CLINIC.url}${src}`)),
      },
    ],
  };
}

export const serializeJsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
