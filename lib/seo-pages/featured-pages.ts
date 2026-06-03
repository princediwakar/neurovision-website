import { enToHiSlug, getSeoPage, resolveSlug } from "./registry";

interface FeaturedPage {
  slug: string;
  title: string;
  shortName: string;
  label: string;
  department: "neurology" | "ophthalmology";
}

function resolve(slugs: string[], lang: string = "en"): FeaturedPage[] {
  return slugs
    .map((slug) => {
      const lookupSlug = lang === "hi" ? enToHiSlug.get(slug) ?? slug : slug;
      const page = getSeoPage(lookupSlug, lang);
      if (!page) return null;
      const resolvedSlug = resolveSlug(slug, lang);
      const department =
        page.category === "condition" && "parentDepartment" in page
          ? (page as { parentDepartment: string }).parentDepartment as "neurology" | "ophthalmology"
          : "neurology";
      return {
        slug: resolvedSlug,
        title: page.title,
        shortName: "conditionName" in page ? (page as { conditionName: string }).conditionName : page.title,
        label: page.hero.label,
        department,
      };
    })
    .filter((p): p is FeaturedPage => p !== null);
}

const homepageSlugs = [
  "migraine-treatment-in-ranchi",
  "epilepsy-treatment-in-ranchi",
  "stroke-rehabilitation-in-ranchi",
  "parkinsons-disease-treatment-in-ranchi",
  "spine-treatment-in-ranchi",
  "cataract-surgery-in-ranchi",
  "glaucoma-treatment-in-ranchi",
  "diabetic-retinopathy-treatment-in-ranchi",
  "retinal-detachment-surgery-in-ranchi",
  "macular-degeneration-treatment-in-ranchi",
];

const footerSpecialistSlugs = [
  "neurologist-in-ranchi",
  "best-neurologist-in-ranchi",
  "brain-doctor-in-ranchi",
  "ophthalmologist-in-ranchi",
  "eye-doctor-in-ranchi",
  "retina-specialist-in-ranchi",
];

const footerNeuroSlugs = [
  "migraine-treatment-in-ranchi",
  "epilepsy-treatment-in-ranchi",
  "stroke-rehabilitation-in-ranchi",
  "spine-treatment-in-ranchi",
  "parkinsons-disease-treatment-in-ranchi",
  "neuropathy-treatment-in-ranchi",
];

const footerEyeSlugs = [
  "cataract-surgery-in-ranchi",
  "glaucoma-treatment-in-ranchi",
  "diabetic-retinopathy-treatment-in-ranchi",
  "retinal-detachment-surgery-in-ranchi",
  "macular-degeneration-treatment-in-ranchi",
];

export function getFeaturedHomepageConditions(lang: string = "en"): FeaturedPage[] {
  return resolve(homepageSlugs, lang);
}

export function getFeaturedFooterSpecialists(lang: string = "en"): FeaturedPage[] {
  return resolve(footerSpecialistSlugs, lang);
}

export function getFeaturedFooterNeuroConditions(lang: string = "en"): FeaturedPage[] {
  return resolve(footerNeuroSlugs, lang);
}

export function getFeaturedFooterEyeConditions(lang: string = "en"): FeaturedPage[] {
  return resolve(footerEyeSlugs, lang);
}
