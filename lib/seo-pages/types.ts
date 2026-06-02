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

interface SeoPageBase {
  slug: string;
  category: SeoPageCategory;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonical?: string;
  hero: {
    label: string;
    title: string;
    subtitle: string;
  };
  faqs: { question: string; answer: string }[];
  relatedPages: string[];
  clinician: Clinician;
  jsonLdType: JsonLdType;
}

export interface SpecialistSeoPage extends SeoPageBase {
  category: "specialist";
  specialistType: string;
  doctorName: string;
  doctorImage: string;
  doctorQualifications: string[];
  conditionsTreated: {
    name: string;
    description: string;
    slug: string;
  }[];
  servicesOffered: {
    name: string;
    description: string;
    icon: string;
  }[];
  specialistIntro: string;
  whyChooseUs: string[];
}

export interface ConditionSeoPage extends SeoPageBase {
  category: "condition";
  conditionName: string;
  parentDepartment: "neurology" | "ophthalmology";
  whatIsIt: string;
  symptoms: string[];
  causes: string[];
  diagnosticTests: {
    name: string;
    description: string;
    slug: string;
  }[];
  treatmentApproach: {
    intro: string;
    methods: { name: string; description: string }[];
  };
  whenToSeeDoctor: string[];
  testimonials?: { quote: string; name: string; location: string }[];
}

export interface DiagnosticSeoPage extends SeoPageBase {
  category: "diagnostic";
  testName: string;
  parentDepartment: "neurology" | "ophthalmology" | "both";
  whatIsIt: string;
  whyItIsDone: string[];
  procedureSteps: { step: number; title: string; description: string }[];
  preparation: string[];
  relatedConditions: string[];
}

export interface SymptomSeoPage extends SeoPageBase {
  category: "symptom";
  symptomName: string;
  whenToWorry: string[];
  possibleCauses: { cause: string; description: string }[];
  whichSpecialistToSee: string;
  diagnosticApproach: string;
  relatedConditions: string[];
}

export interface LocationSeoPage extends SeoPageBase {
  category: "location";
  targetCity: string;
  targetState: string;
  distanceFromRanchi: string;
  travelInfo: string;
  servicesOffered: string[];
  servingRegions: string[];
}

export interface InfoSeoPage extends SeoPageBase {
  category: "info";
  sections: { heading: string; content: string; icon?: string }[];
  callToAction: string;
}

export interface DoctorSeoPage extends SeoPageBase {
  category: "doctor";
  doctorName: string;
  doctorImage: string;
  qualifications: string;
  education: { degree: string; institution: string }[];
  specializations: string[];
  bio: string;
  achievements: { title: string; description: string }[];
}

export type SeoPage =
  | SpecialistSeoPage
  | ConditionSeoPage
  | DiagnosticSeoPage
  | SymptomSeoPage
  | LocationSeoPage
  | InfoSeoPage
  | DoctorSeoPage;
