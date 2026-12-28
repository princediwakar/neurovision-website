import { getGalleryImages } from "@/utils/getGalleryImages";
import { buildGalleryPageJsonLd, serializeJsonLd } from "@/lib/seo-pages/schema-site";
import GalleryPage from "./Gallery";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: "gallery" });
  return {
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    alternates: {
      canonical: lang === "hi" ? "https://www.neurovisionhospital.com/hi/gallery" : "https://www.neurovisionhospital.com/gallery",
      languages: {
        en: "https://www.neurovisionhospital.com/gallery",
        hi: "https://www.neurovisionhospital.com/hi/gallery",
        "x-default": "https://www.neurovisionhospital.com/gallery",
      },
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const images = await getGalleryImages();
  const jsonLd = buildGalleryPageJsonLd(
    lang,
    images.map((img) => img.src),
  );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <GalleryPage images={images} />
    </>
  );
}