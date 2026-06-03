import { seoPageMap } from "./registry";

interface FeaturedPage {
  slug: string;
  title: string;
  description: string;
}

function resolve(slugs: string[]): FeaturedPage[] {
  return slugs
    .map((slug) => {
      const page = seoPageMap.get(slug);
      if (!page) return null;
      return {
        slug: page.slug,
        title: page.title,
        description: page.hero.subtitle,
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

export function getFeaturedHomepageConditions(): FeaturedPage[] {
  return resolve(homepageSlugs);
}

export function getFeaturedFooterSpecialists(): FeaturedPage[] {
  return resolve(footerSpecialistSlugs);
}

export function getFeaturedFooterNeuroConditions(): FeaturedPage[] {
  return resolve(footerNeuroSlugs);
}

export function getFeaturedFooterEyeConditions(): FeaturedPage[] {
  return resolve(footerEyeSlugs);
}
