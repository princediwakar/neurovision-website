"use client"
import { HeaderSection } from "@/components/shared/header-section";
import { Icons } from "@/components/shared/icons";
import { CLINIC } from "@/lib/seo-pages/constants";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function MapAddress({ lang }: { lang?: string }) {
  const t = useTranslations("sections.map");
  const common = useTranslations("common");

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50/20 to-teal-50/10">
      <div className="container max-w-7xl mx-auto">
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="rounded-lg overflow-hidden shadow-lg w-full max-w-4xl">
            <iframe
              src={CLINIC.mapsEmbedUrl}
              width="100%"
              className="h-[300px] sm:h-[400px] lg:h-[450px] w-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Neurovision Clinic Location"
            ></iframe>
          </div>
          <Link
            href={CLINIC.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full transition-all hover:bg-primary/90"
          >
            <Icons.mapPin className="h-5 w-5" />
            <span>{common("getDirections")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
