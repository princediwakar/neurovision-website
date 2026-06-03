import { getSeoPage } from "./registry";
import { resolveLocale } from "@/i18n/utils";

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
      const page = getSeoPage(slug, "en");
      if (!page) return null;
      const resolvedSlug = lang === "hi" ? page.slug.hi : page.slug.en;
      const department =
        page.category === "condition" && "parentDepartment" in page
          ? (page as { parentDepartment: string }).parentDepartment as "neurology" | "ophthalmology"
          : "neurology";
      return {
        slug: resolvedSlug,
        title: resolveLocale(page.title, lang),
        shortName: resolveLocale(
          "conditionName" in page ? (page as { conditionName: { en: string; hi: string } }).conditionName : page.title,
          lang
        ),
        label: resolveLocale(page.hero.label, lang),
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
