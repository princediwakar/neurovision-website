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
import { resolveLocale } from "@/i18n/utils";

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

// Dual maps: slug lookup by English slug AND by Hindi slug
const seoPageMapByEn = new Map<string, SeoPage>(
  allSeoPages.map((page) => [page.slug.en, page])
);

const seoPageMapByHi = new Map<string, SeoPage>(
  allSeoPages.map((page) => [page.slug.hi, page])
);

// Get a page by slug and language
export function getSeoPage(slug: string, lang: string = "en"): SeoPage | undefined {
  if (lang === "hi") return seoPageMapByHi.get(slug) ?? seoPageMapByEn.get(slug);
  return seoPageMapByEn.get(slug) ?? seoPageMapByHi.get(slug);
}

export function resolveSlug(englishSlug: string, lang: string): string {
  if (lang === "en") return englishSlug;
  const page = seoPageMapByEn.get(englishSlug);
  return page?.slug.hi ?? englishSlug;
}

// Get all slugs for a given language (for generateStaticParams)
export function getAllSlugs(lang?: string): string[] {
  if (lang === "hi") return allSeoPages.map((p) => p.slug.hi);
  return allSeoPages.map((p) => p.slug.en);
}

// Get pages by category
export function getPagesByCategory(category: SeoPageCategory): SeoPage[] {
  return allSeoPages.filter((p) => p.category === category);
}

// Get related pages (resolves slugs to { slug, title } objects, language-aware)
export function getRelatedPages(
  slugs: string[],
  lang: string = "en"
): { slug: string; title: string }[] {
  const map = lang === "hi" ? seoPageMapByHi : seoPageMapByEn;
  return slugs
    .map((slug) => {
      const page = map.get(slug) ?? seoPageMapByEn.get(slug);
      if (!page) return null;
      const resolvedSlug = lang === "hi" ? page.slug.hi : page.slug.en;
      const resolvedTitle = resolveLocale(page.title, lang);
      return { slug: resolvedSlug, title: resolvedTitle };
    })
    .filter((p): p is { slug: string; title: string } => p !== null);
}

// Get all unique keywords across all pages (for keyword research)
export function getAllKeywords(): string[] {
  return [...new Set(allSeoPages.flatMap((p) => p.keywords.en))];
}

// Get page count by category
export function getPageCounts(): Record<SeoPageCategory, number> {
  return {
    specialist: specialistPages.length,
    condition: conditionPages.length,
    diagnostic: diagnosticPages.length,
    symptom: symptomPages.length,
    location:
      locationPages.length + districtLocationPages.length + ranchiLocationPages.length,
    info: infoPages.length,
    doctor: doctorPages.length,
  };
}

export { resolveLocale };
