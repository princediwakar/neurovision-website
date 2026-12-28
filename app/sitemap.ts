import { MetadataRoute } from 'next'
import { allEnPages, allHiPages, enToHiSlug, hiToEnSlug } from '@/lib/seo-pages/registry'
import { CLINIC } from '@/lib/seo-pages/constants'
import { getContentDates } from '@/lib/seo-pages/content-dates'
import contentDates from '@/lib/seo-pages/content-dates.json'

function getLatestContentDate(): Date {
  let latestMs = 0;
  for (const entry of Object.values(contentDates as Record<string, { dateModified?: string }>)) {
    if (!entry?.dateModified) continue;
    const ms = Date.parse(entry.dateModified);
    if (!Number.isNaN(ms) && ms > latestMs) latestMs = ms;
  }
  return latestMs > 0 ? new Date(latestMs) : new Date();
}

const STATIC_PATHS = [
  { path: '', changeFrequency: 'weekly' as const, priority: 1 },
  { path: '/doctors', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/gallery', changeFrequency: 'monthly' as const, priority: 0.7 },
  { path: '/videos', changeFrequency: 'monthly' as const, priority: 0.7 },
  { path: '/neurology', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/ophthalmology', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/privacy', changeFrequency: 'yearly' as const, priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly' as const, priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CLINIC.url;
  const latestDate = getLatestContentDate();

  const staticRoutes: MetadataRoute.Sitemap = STATIC_PATHS.flatMap(({ path, changeFrequency, priority }) => {
    const enUrl = path ? `${baseUrl}${path}` : baseUrl;
    const hiUrl = path ? `${baseUrl}/hi${path}` : `${baseUrl}/hi`;
    const alternates = {
      languages: {
        en: enUrl,
        hi: hiUrl,
        'x-default': enUrl,
      },
    };
    return [
      { url: enUrl, lastModified: latestDate, changeFrequency, priority, alternates },
      { url: hiUrl, lastModified: latestDate, changeFrequency, priority, alternates },
    ];
  });

  const seoRouteDate = (slug: string) => {
    const dates = getContentDates(slug);
    return dates.dateModified ? new Date(dates.dateModified) : latestDate;
  };

  const enSeoRoutes: MetadataRoute.Sitemap = allEnPages.map((page) => {
    const enUrl = `${baseUrl}/${page.slug}`;
    const hiSlug = enToHiSlug.get(page.slug);
    const languages = hiSlug
      ? { en: enUrl, hi: `${baseUrl}/hi/${hiSlug}`, 'x-default': enUrl }
      : { en: enUrl, 'x-default': enUrl };

    return {
      url: enUrl,
      lastModified: seoRouteDate(page.slug),
      changeFrequency: 'monthly' as const,
      priority: page.category === 'specialist' ? 0.9 : page.category === 'doctor' ? 0.8 : 0.7,
      alternates: { languages },
    };
  });

  const hiSeoRoutes: MetadataRoute.Sitemap = allHiPages.map((page) => {
    const hiUrl = `${baseUrl}/hi/${page.slug}`;
    const enSlug = hiToEnSlug.get(page.slug);
    const languages = enSlug
      ? { en: `${baseUrl}/${enSlug}`, hi: hiUrl, 'x-default': `${baseUrl}/${enSlug}` }
      : { hi: hiUrl };

    return {
      url: hiUrl,
      lastModified: seoRouteDate(page.slug),
      changeFrequency: 'monthly' as const,
      priority: page.category === 'specialist' ? 0.9 : page.category === 'doctor' ? 0.8 : 0.7,
      alternates: { languages },
    };
  });

  return [...staticRoutes, ...enSeoRoutes, ...hiSeoRoutes];
}
