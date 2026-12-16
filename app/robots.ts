import type { MetadataRoute } from "next";

// Block aggressive scrapers and training crawlers while allowing search, social previews, and AI discovery
const BLOCKED_BOTS = [
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "cohere-ai",
  "Diffbot",
  "ImagesiftBot",
  "Omgilibot",
  // Aggressive SEO & Scraping Crawlers
  "PetalBot",
  "AhrefsBot",
  "SemrushBot",
  "DotBot",
  "MJ12bot",
  "DataForSeoBot",
  "BLEXBot",
  "SeekportBot",
  "Barkrowler",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_next/"],
      },
      {
        userAgent: BLOCKED_BOTS,
        disallow: ["/"],
      },
    ],
    sitemap: "https://www.neurovisionhospital.com/sitemap.xml",
  };
}
