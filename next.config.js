const createNextIntlPlugin = require("next-intl/plugin");
const withSerwist = require("@serwist/next").default;

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 768, 1024, 1280, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/_static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Shield origin & runtime cache by caching public HTML/RSC at Vercel Edge CDN (0 Read Units on edge hit)
        source: "/((?!api|_next|_static|offline|favicon\\.ico|robots\\.txt|sitemap\\.xml).*)",
        headers: [
          {
            key: "Vercel-CDN-Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=604800",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=604800",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/",
        destination: "/en",
      },
      {
        source: "/:path((?!hi|_next|_static|offline|favicon\\.ico|robots\\.txt|sitemap\\.xml).*)",
        destination: "/en/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/dr-yuvraj-lahre",
        destination: "/dr-yuvraj-lahre-neurologist-ranchi",
        permanent: true,
      },
      {
        source: "/dr-dibya-prabha",
        destination: "/dr-dibya-prabha-ophthalmologist-ranchi",
        permanent: true,
      },
      {
        source: "/en",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/:path*",
        destination: "/:path*",
        permanent: true,
      },
      // Stale /hi/en/* URLs previously emitted by LanguageSwitcher
      {
        source: "/hi/en",
        destination: "/",
        permanent: true,
      },
      {
        source: "/hi/en/:path*",
        destination: "/:path*",
        permanent: true,
      },
      // Stale *ilmaj typo URLs -> *ilaaj
      {
        source: "/hi/seraikela-mein-nuroloji-ilmaj",
        destination: "/hi/seraikela-mein-nuroloji-ilaaj",
        permanent: true,
      },
      {
        source: "/hi/ramgarh-mein-aankh-ka-ilmaj",
        destination: "/hi/ramgarh-mein-aankh-ka-ilaaj",
        permanent: true,
      },
      {
        source: "/hi/hazaribagh-mein-aankh-ka-ilmaj",
        destination: "/hi/hazaribagh-mein-aankh-ka-ilaaj",
        permanent: true,
      },
      {
        source: "/hi/chaibasa-mein-nuroloji-ilmaj",
        destination: "/hi/chaibasa-mein-nuroloji-ilaaj",
        permanent: true,
      },
      {
        source: "/hi/lohardaga-mein-aankh-ka-ilmaj",
        destination: "/hi/lohardaga-mein-aankh-ka-ilaaj",
        permanent: true,
      },
      {
        source: "/hi/koderma-mein-aankh-ka-ilmaj",
        destination: "/hi/koderma-mein-aankh-ka-ilaaj",
        permanent: true,
      },
      {
        source: "/hi/chatra-mein-nuroloji-ilmaj",
        destination: "/hi/chatra-mein-nuroloji-ilaaj",
        permanent: true,
      },
      {
        source: "/hi/gumla-mein-aankh-ka-ilmaj",
        destination: "/hi/gumla-mein-aankh-ka-ilaaj",
        permanent: true,
      },
      {
        source: "/hi/palamu-mein-aankh-ka-ilmaj",
        destination: "/hi/palamu-mein-aankh-ka-ilaaj",
        permanent: true,
      },
      // Root-level Hindi slugs crawled without /hi prefix
      {
        source: "/dementia-ka-ilaj-ranchi-mein",
        destination: "/hi/dementia-ka-ilaj-ranchi-mein",
        permanent: true,
      },
      {
        source: "/neurologist-ranchi-mein",
        destination: "/hi/neurologist-ranchi-mein",
        permanent: true,
      },
      {
        source: "/ramgarh-mein-nuroloji-ilaaj",
        destination: "/hi/ramgarh-mein-nuroloji-ilaaj",
        permanent: true,
      },
      {
        source: "/hazaribagh-mein-nuroloji-ilaaj",
        destination: "/hi/hazaribagh-mein-nuroloji-ilaaj",
        permanent: true,
      },
    ];
  },
};

const serwistConfig = {
  swSrc: "sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV !== "production",
  scope: "/",
  reloadOnOnline: true,
  additionalPrecacheEntries: [
    { url: "/offline", revision: null },
    { url: "/logo.svg", revision: "2" },
    { url: "/logo-dark.svg", revision: "2" },
  ],
};

module.exports = withSerwist(serwistConfig)(withNextIntl(nextConfig)); 