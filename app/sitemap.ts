import { MetadataRoute } from 'next'
import { allEnPages, allHiPages } from '@/lib/seo-pages/registry'
import { CLINIC } from '@/lib/seo-pages/constants'
import { getContentDates } from '@/lib/seo-pages/content-dates'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CLINIC.url

  const staticRoutes = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1 },
    { url: `${baseUrl}/hi`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1 },
    { url: `${baseUrl}/doctors`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/hi/doctors`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/gallery`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/hi/gallery`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/videos`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/hi/videos`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/neurology`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/hi/neurology`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/ophthalmology`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/hi/ophthalmology`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${baseUrl}/hi/privacy`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.3 },
    { url: `${baseUrl}/hi/terms`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  const seoRouteDate = (slug: string) => {
    const dates = getContentDates(slug);
    return dates.dateModified ? new Date(dates.dateModified) : new Date();
  };

  const enSeoRoutes: MetadataRoute.Sitemap = allEnPages.map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: seoRouteDate(page.slug),
    changeFrequency: 'monthly' as const,
    priority: page.category === 'specialist' ? 0.9 : page.category === 'doctor' ? 0.8 : 0.7,
  }))

  const hiSeoRoutes: MetadataRoute.Sitemap = allHiPages.map((page) => ({
    url: `${baseUrl}/hi/${page.slug}`,
    lastModified: seoRouteDate(page.slug),
    changeFrequency: 'monthly' as const,
    priority: page.category === 'specialist' ? 0.9 : page.category === 'doctor' ? 0.8 : 0.7,
  }))

  return [...staticRoutes, ...enSeoRoutes, ...hiSeoRoutes]
}
