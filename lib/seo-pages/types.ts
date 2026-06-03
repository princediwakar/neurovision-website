export type SeoPageCategory =
  | "specialist"
  | "condition"
  | "diagnostic"
  | "symptom"
  | "location"
  | "info"
  | "doctor";

export type Clinician = "dr-lahre" | "dr-prabha" | "both";

export type JsonLdType =
  | "MedicalClinic"
  | "Physician"
  | "MedicalProcedure"
  | "MedicalCondition";

export type LocalizedString = { en: string; hi: string };
export type LocalizedStringArray = { en: string[]; hi: string[] };

interface SeoPageBase {
  slug: { en: string; hi: string };
  category: SeoPageCategory;
  title: LocalizedString;
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
  keywords: { en: string[]; hi: string[] };
  canonical?: string;
  hero: {
    label: LocalizedString;
    title: LocalizedString;
    subtitle: LocalizedString;
  };
  faqs: { question: LocalizedString; answer: LocalizedString }[];
  relatedPages: string[];
  clinician: Clinician;
  jsonLdType: JsonLdType;
}

export interface SpecialistSeoPage extends SeoPageBase {
  category: "specialist";
  specialistType: LocalizedString;
  doctorName: string;
  doctorImage: string;
  doctorQualifications: string[];
  conditionsTreated: {
    name: LocalizedString;
    description: LocalizedString;
    slug: string;
  }[];
  servicesOffered: {
    name: LocalizedString;
    description: LocalizedString;
    icon: string;
  }[];
  specialistIntro: LocalizedString;
  whyChooseUs: LocalizedStringArray;
}

export interface ConditionSeoPage extends SeoPageBase {
  category: "condition";
  conditionName: LocalizedString;
  parentDepartment: "neurology" | "ophthalmology";
  whatIsIt: LocalizedString;
  symptoms: LocalizedStringArray;
  causes: LocalizedStringArray;
  diagnosticTests: {
    name: LocalizedString;
    description: LocalizedString;
    slug: string;
  }[];
  treatmentApproach: {
    intro: LocalizedString;
    methods: { name: LocalizedString; description: LocalizedString }[];
  };
  whenToSeeDoctor: LocalizedStringArray;
  testimonials?: { quote: LocalizedString; name: string; location: string }[];
}

export interface DiagnosticSeoPage extends SeoPageBase {
  category: "diagnostic";
  testName: LocalizedString;
  parentDepartment: "neurology" | "ophthalmology" | "both";
  whatIsIt: LocalizedString;
  whyItIsDone: LocalizedStringArray;
  procedureSteps: { step: number; title: LocalizedString; description: LocalizedString }[];
  preparation: LocalizedStringArray;
  relatedConditions: string[];
}

export interface SymptomSeoPage extends SeoPageBase {
  category: "symptom";
  symptomName: LocalizedString;
  whenToWorry: LocalizedStringArray;
  possibleCauses: { cause: LocalizedString; description: LocalizedString }[];
  whichSpecialistToSee: LocalizedString;
  diagnosticApproach: LocalizedString;
  relatedConditions: string[];
}

export interface LocationSeoPage extends SeoPageBase {
  category: "location";
  targetCity: LocalizedString;
  targetState: LocalizedString;
  distanceFromRanchi: LocalizedString;
  travelInfo: LocalizedString;
  servicesOffered: LocalizedStringArray;
  servingRegions: LocalizedStringArray;
}

export interface InfoSeoPage extends SeoPageBase {
  category: "info";
  sections: { heading: LocalizedString; content: LocalizedString; icon?: string }[];
  callToAction: LocalizedString;
}

export interface DoctorSeoPage extends SeoPageBase {
  category: "doctor";
  doctorName: string;
  doctorImage: string;
  qualifications: string;
  education: { degree: string; institution: string }[];
  specializations: string[];
  bio: LocalizedString;
  achievements: { title: LocalizedString; description: LocalizedString }[];
}

export type SeoPage =
  | SpecialistSeoPage
  | ConditionSeoPage
  | DiagnosticSeoPage
  | SymptomSeoPage
  | LocationSeoPage
  | InfoSeoPage
  | DoctorSeoPage;
