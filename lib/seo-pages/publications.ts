import { CLINIC } from "./constants";
import publicationsData from "./data/publications.json";

export type DoctorKey = "lahre" | "prabha";

export interface Publication {
  id: string;
  year: number;
  datePublished: string;
  authors: string;
  title: string;
  journal: string;
  volumeIssuePages?: string;
  doi?: string;
  pmid?: string;
  pmcid?: string;
  indexedInPubMed: boolean;
  studyType?: string;
  authorRole?: string;
  summary: { en: string; hi: string };
  relatedSlugs: string[];
  doctorKeys: DoctorKey[];
  note?: string;
}

export interface ConferenceAbstract {
  event: string;
  year: number;
  title: string;
  venue: string;
  refId?: string;
  url?: string;
}

export interface AcademicProfileLink {
  label: string;
  url: string;
  kind: "orcid" | "researchgate" | "openalex" | "youtube" | "hospital" | "booking";
}

export interface DoctorAcademicProfile {
  doctorKey: DoctorKey;
  orcid?: string;
  openAlexId: string;
  aiosNumber?: string;
  additionalCredentials: string[];
  memberships: string[];
  awards: string[];
  profileLinks: AcademicProfileLink[];
  speakingPhoto?: {
    src: string;
    alt: { en: string; hi: string };
    caption: { en: string; hi: string };
  };
}

const ALL_PUBLICATIONS = publicationsData.publications as Publication[];

export const DOCTOR_CONFERENCE_ABSTRACTS =
  publicationsData.conferenceAbstracts as Record<DoctorKey, ConferenceAbstract[]>;

export const DOCTOR_ACADEMIC_PROFILES: Record<DoctorKey, DoctorAcademicProfile> = {
  lahre: {
    doctorKey: "lahre",
    openAlexId: "A5061011430",
    additionalCredentials: ["CC (Neuroradiology)"],
    memberships: [
      "Indian Academy of Neurology (IAN)",
      "World Stroke Organisation (WSO)",
      "World Congress of Neurophysiology",
      "Indian Epilepsy Association (IEA)",
    ],
    awards: [
      "Gold Medalist — MD Medicine, RIMS Ranchi",
      "Best Paper Awards (2×)",
    ],
    profileLinks: [
      { label: "ResearchGate", url: "https://www.researchgate.net/profile/Yuvraj-Lahre", kind: "researchgate" },
      { label: "OpenAlex", url: "https://openalex.org/A5061011430", kind: "openalex" },
      { label: "YouTube @dr.yuvrajneuro", url: "https://www.youtube.com/@dr.yuvrajneuro", kind: "youtube" },
      { label: "Samford Hospital", url: "https://samfordhospital.com/doctors/dr-yuvraj-lahre", kind: "hospital" },
      { label: "Palamu Neuro Care", url: "https://www.palamuneurocare.com/dr-yuvraj-lahre-neurologist-palamu", kind: "hospital" },
      { label: "Doxxy", url: CLINIC.booking.lahre, kind: "booking" },
    ],
    speakingPhoto: {
      src: "/_static/gallery/dr-yuvraj-lahre-speaking-at-indian-national-stroke-conference-2023.jpeg",
      alt: {
        en: "Dr. Yuvraj Lahre speaking at the Indian National Stroke Conference 2023",
        hi: "इंडियन नेशनल स्ट्रोक कॉन्फ्रेंस 2023 में व्याख्यान देते डॉ. युवराज लाहरे",
      },
      caption: {
        en: "Dr. Yuvraj Lahre presenting at the Indian National Stroke Conference (2023)",
        hi: "इंडियन नेशनल स्ट्रोक कॉन्फ्रेंस (2023) में प्रस्तुति देते डॉ. युवराज लाहरे",
      },
    },
  },
  prabha: {
    doctorKey: "prabha",
    orcid: "0000-0002-6347-3038",
    openAlexId: "A5018142595",
    aiosNumber: "D21447",
    additionalCredentials: ["FICO (UK)"],
    memberships: [
      "All India Ophthalmological Society (AIOS — D21447)",
      "Vitreoretinal Society of India (VRSI)",
      "International Council of Ophthalmology (FICO)",
    ],
    awards: [
      "Fellow of the International Council of Ophthalmology (FICO, UK)",
    ],
    profileLinks: [
      { label: "ORCID", url: "https://orcid.org/0000-0002-6347-3038", kind: "orcid" },
      { label: "ResearchGate", url: "https://www.researchgate.net/profile/Dibya-Prabha", kind: "researchgate" },
      { label: "OpenAlex", url: "https://openalex.org/A5018142595", kind: "openalex" },
      { label: "Doxxy", url: CLINIC.booking.prabha, kind: "booking" },
    ],
  },
};

export function getDoctorKey(clinician: string): DoctorKey | null {
  if (clinician === "dr-lahre" || clinician.includes("Lahre")) return "lahre";
  if (clinician === "dr-prabha" || clinician.includes("Prabha")) return "prabha";
  return null;
}

export function getDoctorPublications(key: DoctorKey): {
  pubmed: Publication[];
  additional: Publication[];
} {
  const mine = ALL_PUBLICATIONS.filter((p) => p.doctorKeys.includes(key));
  return {
    pubmed: mine.filter((p) => p.indexedInPubMed),
    additional: mine.filter((p) => !p.indexedInPubMed),
  };
}

export function getPublicationsForEnglishSlug(enSlug: string): Publication[] {
  return ALL_PUBLICATIONS.filter(
    (p) => p.indexedInPubMed && p.relatedSlugs.includes(enSlug),
  );
}

export function getPublicationPrimaryUrl(pub: Publication): string {
  if (pub.pmcid) return `https://pmc.ncbi.nlm.nih.gov/articles/${pub.pmcid}/`;
  if (pub.pmid) return `https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/`;
  return `https://doi.org/${pub.doi}`;
}

export function getDoctorSameAsUrls(key: DoctorKey, mapsLink: string): string[] {
  const profile = DOCTOR_ACADEMIC_PROFILES[key];
  return Array.from(
    new Set([
      CLINIC.social.facebook,
      CLINIC.social.instagram,
      mapsLink,
      ...profile.profileLinks.map((l) => l.url),
    ]),
  );
}
