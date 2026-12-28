import { DoctorSeoPage, SpecialistSeoPage } from "./types";
import { CLINIC, DOCTORS } from "./constants";
import {
  DOCTOR_ACADEMIC_PROFILES,
  type Publication,
  getDoctorKey,
  getDoctorPublications,
  getDoctorSameAsUrls,
  getPublicationPrimaryUrl,
} from "./publications";

function getDoctorFromPage(page: SpecialistSeoPage | DoctorSeoPage) {
  if (page.doctorName.includes("Lahre")) return DOCTORS.lahre;
  if (page.doctorName.includes("Prabha")) return DOCTORS.prabha;
  return null;
}

export function buildScholarlyArticleLd(pub: Publication, authorId?: string, authorName?: string) {
  const primaryUrl = getPublicationPrimaryUrl(pub);
  const sameAs: string[] = [];
  if (pub.doi) sameAs.push(`https://doi.org/${pub.doi}`);
  if (pub.pmid) sameAs.push(`https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/`);
  if (pub.pmcid) sameAs.push(`https://pmc.ncbi.nlm.nih.gov/articles/${pub.pmcid}/`);

  const identifiers = [];
  if (pub.doi) identifiers.push({ "@type": "PropertyValue", propertyID: "DOI", value: pub.doi });
  if (pub.pmid) identifiers.push({ "@type": "PropertyValue", propertyID: "PMID", value: pub.pmid });
  if (pub.pmcid) identifiers.push({ "@type": "PropertyValue", propertyID: "PMCID", value: pub.pmcid });

  return {
    "@type": "ScholarlyArticle",
    headline: pub.title,
    name: pub.title,
    url: primaryUrl,
    datePublished: pub.datePublished,
    isPartOf: { "@type": "Periodical", name: pub.journal },
    description: pub.summary.en,
    sameAs,
    identifier: identifiers.length > 0 ? identifiers : undefined,
    author: authorId
      ? { "@type": "Person", "@id": authorId, name: authorName }
      : { "@type": "Person", name: pub.authors },
  };
}

export function buildCitationListLd(pubs: Publication[]) {
  if (pubs.length === 0) return undefined;
  return pubs.map((pub) => {
    const primaryKey = pub.doctorKeys[0];
    const doctor = primaryKey === "lahre" ? DOCTORS.lahre : DOCTORS.prabha;
    return buildScholarlyArticleLd(pub, `${CLINIC.url}/${doctor.slug}`, doctor.name);
  });
}

export function buildPhysicianLd(
  page: SpecialistSeoPage | DoctorSeoPage,
  schemaDates: Record<string, string>,
  authorPerson: { "@type": "Person"; name: string; url: string },
) {
  const doctor = getDoctorFromPage(page);
  const doctorKey = getDoctorKey(page.clinician) ?? getDoctorKey(page.doctorName);
  const academicProfile = doctorKey ? DOCTOR_ACADEMIC_PROFILES[doctorKey] : null;
  const profileUrl = doctor ? `${CLINIC.url}/${doctor.slug}` : undefined;

  const description =
    page.category === "doctor"
      ? (page as DoctorSeoPage).bio
      : (page as SpecialistSeoPage).specialistIntro;

  const education = page.category === "doctor" ? (page as DoctorSeoPage).education : [];
  const rawQualifications =
    page.category === "doctor"
      ? (page as DoctorSeoPage).qualifications
      : (page as SpecialistSeoPage).doctorQualifications;

  const qualificationsList = Array.isArray(rawQualifications)
    ? [...rawQualifications]
    : [rawQualifications];
  if (academicProfile) {
    for (const extra of academicProfile.additionalCredentials) {
      if (!qualificationsList.some((q) => q.includes(extra.split(" ")[0]))) {
        qualificationsList.push(extra);
      }
    }
  }

  const specializations =
    page.category === "doctor"
      ? (page as DoctorSeoPage).specializations
      : [(page as SpecialistSeoPage).specialistType];

  const mapsLink =
    doctor === DOCTORS.lahre ? CLINIC.maps.lahre
    : doctor === DOCTORS.prabha ? CLINIC.maps.prabha
    : CLINIC.mapsUrl;

  const sameAs = doctorKey
    ? getDoctorSameAsUrls(doctorKey, mapsLink)
    : [CLINIC.social.facebook, CLINIC.social.instagram, mapsLink];

  const identifiers = [];
  if (academicProfile?.orcid) {
    identifiers.push({
      "@type": "PropertyValue",
      propertyID: "ORCID",
      value: academicProfile.orcid,
      url: `https://orcid.org/${academicProfile.orcid}`,
    });
  }
  if (academicProfile?.openAlexId) {
    identifiers.push({
      "@type": "PropertyValue",
      propertyID: "OpenAlex",
      value: academicProfile.openAlexId,
      url: `https://openalex.org/${academicProfile.openAlexId}`,
    });
  }
  if (academicProfile?.aiosNumber) {
    identifiers.push({
      "@type": "PropertyValue",
      propertyID: "AIOS Membership",
      value: academicProfile.aiosNumber,
    });
  }

  const subjectOf =
    page.category === "doctor" && doctorKey
      ? getDoctorPublications(doctorKey).pubmed.map((pub) =>
          buildScholarlyArticleLd(pub, profileUrl, doctor?.name ?? page.doctorName),
        )
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": profileUrl,
    ...schemaDates,
    name: page.doctorName,
    url: profileUrl,
    image: `${CLINIC.url}${page.doctorImage}`,
    description,
    medicalSpecialty: specializations[0],
    sameAs,
    identifier: identifiers.length > 0 ? identifiers : undefined,
    memberOf: academicProfile?.memberships.map((name) => ({
      "@type": "MedicalOrganization",
      name,
    })),
    award: academicProfile?.awards,
    subjectOf,
    alumniOf: education.map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.institution,
    })),
    hasCredential: qualificationsList.map((q) => ({
      "@type": "EducationalOccupationalCredential",
      name: q,
    })),
    knowsAbout: specializations.map((s) => ({
      "@type": "MedicalCondition",
      name: s,
    })),
    parentOrganization: {
      "@type": "MedicalClinic",
      "@id": `${CLINIC.url}/#clinic`,
      name: CLINIC.name,
      url: CLINIC.url,
    },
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
    author: authorPerson,
  };
}
