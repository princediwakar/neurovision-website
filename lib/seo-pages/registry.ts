import { specialistPages } from "./data/specialists";
import { conditionPages } from "./data/conditions";
import { diagnosticPages } from "./data/diagnostics";
import { symptomPages } from "./data/symptoms";
import { locationPages } from "./data/locations";
import { locationPages as districtLocationPages } from "./data/locations-districts";
import { locationPages as ranchiLocationPages } from "./data/locations-ranchi";
import { infoPages } from "./data/info";
import { doctorPages } from "./data/doctors";
import { SeoPage, SeoPageCategory } from "./types";

// Merge all page arrays into one
export const allSeoPages: SeoPage[] = [
  ...specialistPages,
  ...conditionPages,
  ...diagnosticPages,
  ...symptomPages,
  ...locationPages,
  ...districtLocationPages,
  ...ranchiLocationPages,
  ...infoPages,
  ...doctorPages,
];

// Map from slug to page for O(1) lookup
export const seoPageMap = new Map<string, SeoPage>(
  allSeoPages.map((page) => [page.slug, page])
);

// Get a page by slug
export function getSeoPage(slug: string): SeoPage | undefined {
  return seoPageMap.get(slug);
}

// Get all slugs (for generateStaticParams)
export function getAllSlugs(): string[] {
  return allSeoPages.map((p) => p.slug);
}

// Get pages by category
export function getPagesByCategory(category: SeoPageCategory): SeoPage[] {
  return allSeoPages.filter((p) => p.category === category);
}

// Get related pages (resolves slugs to { slug, title } objects)
export function getRelatedPages(slugs: string[]): { slug: string; title: string }[] {
  return slugs
    .map((slug) => {
      const page = seoPageMap.get(slug);
      return page ? { slug: page.slug, title: page.title } : null;
    })
    .filter((p): p is { slug: string; title: string } => p !== null);
}

// Get all unique keywords across all pages (for keyword research)
export function getAllKeywords(): string[] {
  return [...new Set(allSeoPages.flatMap((p) => p.keywords))];
}

// Get page count by category
export function getPageCounts(): Record<SeoPageCategory, number> {
  return {
    specialist: specialistPages.length,
    condition: conditionPages.length,
    diagnostic: diagnosticPages.length,
    symptom: symptomPages.length,
    location: locationPages.length + districtLocationPages.length + ranchiLocationPages.length,
    info: infoPages.length,
    doctor: doctorPages.length,
  };
}
