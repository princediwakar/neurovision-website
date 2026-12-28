import HeroSection from '@/components/sections/hero-section'
import StatsBar from '@/components/sections/stats-bar'
import { getGalleryImages } from '@/utils/getGalleryImages'
import { getFeaturedHomepageConditions } from '@/lib/seo-pages/featured-pages'
import { resolveSlug } from '@/lib/seo-pages/registry'
import { buildHomepageJsonLd, serializeJsonLd } from '@/lib/seo-pages/schema-site'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

import Doctors from '@/components/sections/doctors';
import ConditionsSwitcher from '@/components/sections/conditions-switcher';
import Testimonials from '@/components/sections/testimonials';
import FAQSection from '@/components/sections/faq';
import CTA from '@/components/sections/cta';

import GalleryCarousel from '@/components/sections/gallery-lazy';
import MapAddress from '@/components/sections/map-lazy';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.neurovisionhospital.com";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  setRequestLocale(lang);
  const t = await getTranslations({ locale: lang, namespace: "homepage" });
  const isHi = lang === "hi";
  const enUrl = BASE_URL;
  const hiUrl = `${BASE_URL}/hi`;

  return {
    metadataBase: new URL(BASE_URL),
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    keywords: t("metaKeywords").split(",").map((k: string) => k.trim()),
    alternates: {
      canonical: isHi ? hiUrl : enUrl,
      languages: {
        en: enUrl,
        hi: hiUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      url: isHi ? hiUrl : enUrl,
      siteName: "Neurovision Clinic",
      images: [{ url: `${BASE_URL}/_static/illustrations/hero1.jpg`, width: 1200, height: 630 }],
      locale: isHi ? "hi_IN" : "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("metaTitle"),
      description: t("metaDescription"),
      images: [`${BASE_URL}/_static/illustrations/hero1.jpg`],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ lang: locale }));
}

const HomePage = async ({ params }: { params: Promise<{ lang: string }> }) => {
  const { lang } = await params;
  setRequestLocale(lang);
  const [images, faqT] = await Promise.all([
    getGalleryImages(),
    getTranslations({ locale: lang, namespace: "sections.faq" }),
  ]);
  const faqs = faqT.raw("questions") as Array<{ question: string; answer: string }>;
  const homepageJsonLd = buildHomepageJsonLd(lang, faqs);
  const featuredConditions = getFeaturedHomepageConditions(lang).map((c) => ({
    slug: c.slug,
    shortName: c.shortName,
    department: c.department,
  }));

  const isHi = lang === "hi";
  const diagnostics = [
    {
      slug: resolveSlug("eeg-test-in-ranchi", lang),
      label: isHi ? "EEG जांच (मिर्गी व ब्रेन)" : "EEG Test (Seizures & Brain)",
      department: "neurology" as const,
    },
    {
      slug: resolveSlug("nerve-conduction-study-in-ranchi", lang),
      label: isHi ? "नर्व कंडक्शन स्टडी (NCS)" : "Nerve Conduction Study (NCS)",
      department: "neurology" as const,
    },
    {
      slug: resolveSlug("vep-test-in-ranchi", lang),
      label: isHi ? "VEP टेस्ट (ऑप्टिक नर्व)" : "VEP Test (Optic Nerve)",
      department: "neurology" as const,
    },
    {
      slug: resolveSlug("mri-scan-in-ranchi", lang),
      label: isHi ? "MRI एवं ब्रेन इमेजिंग" : "MRI & Brain Imaging",
      department: "neurology" as const,
    },
    {
      slug: resolveSlug("oct-scan-in-ranchi", lang),
      label: isHi ? "OCT रेटिना स्कैन" : "OCT Retina Scan",
      department: "ophthalmology" as const,
    },
    {
      slug: resolveSlug("octa-scan-in-ranchi", lang),
      label: isHi ? "OCTA रेटिनल एंजियोग्राफी" : "OCTA Scan",
      department: "ophthalmology" as const,
    },
    {
      slug: resolveSlug("retinal-laser-treatment-in-ranchi", lang),
      label: isHi ? "रेटिना लेज़र उपचार" : "Retinal Laser Treatment",
      department: "ophthalmology" as const,
    },
    {
      slug: resolveSlug("vitrectomy-in-ranchi", lang),
      label: isHi ? "विट्रेक्टॉमी (रेटिना सर्जरी)" : "Vitrectomy Surgery",
      department: "ophthalmology" as const,
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homepageJsonLd) }}
      />
      <HeroSection lang={lang} />
      <StatsBar lang={lang} />
      <Doctors lang={lang} />
      <ConditionsSwitcher lang={lang} conditions={featuredConditions} diagnostics={diagnostics} />
      <Testimonials lang={lang} limit={4} />
      <GalleryCarousel images={images} lang={lang} />
      <FAQSection lang={lang} />
      <MapAddress lang={lang} />
      <CTA lang={lang} />
    </div>
  );
};

export default HomePage;
