"use client"
import { useState } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/shared/page-header";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { useTranslations } from "next-intl";

interface ImageType {
  src: string;
  alt: string;
  width: number;
  height: number;
  createdAt: Date;
}

interface GalleryPageProps {
  images: ImageType[];
}

export default function GalleryPage({ images }: GalleryPageProps) {
  const [visibleImages, setVisibleImages] = useState(6);
  const t = useTranslations("gallery");
  const common = useTranslations("common");

  const sortedImages = [...images].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const loadMoreImages = () => {
    setVisibleImages((prev) => prev + 6);
  };

  return (
    <section className="">
      <MaxWidthWrapper className="py-12 sm:py-16 space-y-24 lg:py-20">
        <PageHeader
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {sortedImages.slice(0, visibleImages).map((image, index) => (
            <div
              key={index}
              className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              style={{ width: "100%", height: "400px" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={400}
                sizes="(max-width: 639px) 100vw, 50vw"
                className="w-full h-full object-cover"
                priority={index < 3}
              />
            </div>
          ))}
        </div>
        {visibleImages < sortedImages.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={loadMoreImages}
              className="px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
            >
              {common("loadMore")}
            </button>
          </div>
        )}
      </MaxWidthWrapper>
    </section>
  );
}
