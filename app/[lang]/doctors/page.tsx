import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { PageHeader } from "@/components/shared/page-header";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/sections/cta";
import { getTranslations } from "next-intl/server";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { buildDoctorsPageJsonLd, serializeJsonLd } from "@/lib/seo-pages/schema-site";
import { BookOpen } from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: "doctors" });
  return {
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    alternates: {
      canonical: lang === "hi" ? "https://www.neurovisionhospital.com/hi/doctors" : "https://www.neurovisionhospital.com/doctors",
      languages: {
        en: "https://www.neurovisionhospital.com/doctors",
        hi: "https://www.neurovisionhospital.com/hi/doctors",
        "x-default": "https://www.neurovisionhospital.com/doctors",
      },
    },
  };
}

export default async function DoctorsPage({ params }: PageProps) {
  const { lang } = await params;
  const t = await getTranslations("doctors");
  const jsonLd = buildDoctorsPageJsonLd(lang);

  return (
    <section className=" ">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <MaxWidthWrapper className="py-12 sm:py-16 space-y-24 lg:py-20">
        <PageHeader
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">{t("missionTitle")}</h2>
            <p className="text-muted-foreground leading-relaxed">
              {t("missionText1")}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {t("missionText2")}
            </p>
          </div>
          <div className="relative h-64 sm:h-96 rounded-lg overflow-hidden">
            <Image
              src="/_static/illustrations/care.jpg"
              alt="Neurovision Clinic Exterior"
              fill
              sizes="(max-width: 640px) calc(100vw - 48px), 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="relative h-full rounded-lg overflow-hidden">
              <Image
                src="/_static/illustrations/yuvraj.jpeg"
                alt={t("lahreName")}
                fill
                sizes="(max-width: 640px) calc(100vw - 48px), 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">{t("lahreName")}</h2>
              <p className="text-muted-foreground">{t("lahreQualifications")}</p>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{t("educationAndTraining")}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("degreeMBBS")}</h5>
                    <p className="text-sm text-muted-foreground">{t("lahreInstitution1")}</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("lahreDegree2")}</h5>
                    <p className="text-sm text-muted-foreground">{t("lahreInstitution2")}</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("lahreDegree3")}</h5>
                    <p className="text-sm text-muted-foreground">{t("lahreInstitution3")}</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("lahreAchievement1Title")}</h5>
                    <p className="text-sm text-muted-foreground">{t("lahreAchievement1Desc")}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{t("achievements")}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("lahreAchievement2Title")}</h5>
                    <p className="text-sm text-muted-foreground">{t("lahreAchievement2Desc")}</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("lahreAchievement3Title")}</h5>
                    <p className="text-sm text-muted-foreground">{t("lahreAchievement3Desc")}</p>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {t("lahreBio")}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={lang === "hi" ? `/hi/${resolveSlug("dr-yuvraj-lahre-neurologist-ranchi", "hi")}` : `/dr-yuvraj-lahre-neurologist-ranchi`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  {t("viewFullProfile")}
                </Link>
                <Link
                  href={`${lang === "hi" ? `/hi/${resolveSlug("dr-yuvraj-lahre-neurologist-ranchi", "hi")}` : `/dr-yuvraj-lahre-neurologist-ranchi`}#publications`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                >
                  <BookOpen className="size-3.5" />
                  <span>{t("lahreResearchBadge")}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="relative h-full rounded-lg overflow-hidden">
              <Image
                src="/_static/illustrations/dibya.jpeg"
                alt={t("prabhaName")}
                fill
                sizes="(max-width: 640px) calc(100vw - 48px), 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">{t("prabhaName")}</h2>
              <p className="text-muted-foreground">{t("prabhaQualifications")}</p>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{t("educationAndTraining")}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("degreeMBBS")}</h5>
                    <p className="text-sm text-muted-foreground">{t("prabhaInstitution1")}</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("prabhaDegree2")}</h5>
                    <p className="text-sm text-muted-foreground">{t("prabhaInstitution2")}</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">{t("prabhaDegree3")}</h5>
                    <p className="text-sm text-muted-foreground">{t("prabhaInstitution3")}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{t("specializations")}</h4>
                <ul className="list-disc list-inside text-muted-foreground">
                  {(t.raw("prabhaSpecializations") as string[]).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {t("prabhaBio")}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={lang === "hi" ? `/hi/${resolveSlug("dr-dibya-prabha-ophthalmologist-ranchi", "hi")}` : `/dr-dibya-prabha-ophthalmologist-ranchi`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  {t("viewFullProfile")}
                </Link>
                <Link
                  href={`${lang === "hi" ? `/hi/${resolveSlug("dr-dibya-prabha-ophthalmologist-ranchi", "hi")}` : `/dr-dibya-prabha-ophthalmologist-ranchi`}#publications`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                >
                  <BookOpen className="size-3.5" />
                  <span>{t("prabhaResearchBadge")}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

      </MaxWidthWrapper>
      <CTA lang={lang} />
    </section>
  );
}
