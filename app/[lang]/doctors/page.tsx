import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { PageHeader } from "@/components/shared/page-header";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/sections/cta";
import { getTranslations } from "next-intl/server";
import { resolveSlug } from "@/lib/seo-pages/registry";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: "doctors" });
  return {
    title: { absolute: t("title") },
    description: t("subtitle"),
    alternates: {
      canonical: lang === "hi" ? "https://www.neurovisionhospital.com/hi/doctors" : "https://www.neurovisionhospital.com/doctors",
      languages: {
        en: "https://www.neurovisionhospital.com/doctors",
        hi: "https://www.neurovisionhospital.com/hi/doctors",
      },
    },
  };
}

export default async function DoctorsPage({ params }: PageProps) {
  const { lang } = await params;
  const t = await getTranslations("doctors");

  return (
    <section className=" ">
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
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="relative h-full rounded-lg overflow-hidden">
              <Image
                src="/_static/illustrations/yuvraj.jpeg"
                alt="Dr. Yuvraj Lahre"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Dr. Yuvraj Lahre</h2>
              <p className="text-muted-foreground">MBBS, MD Medicine, DM Neurology (AIIMS), Gold Medalist</p>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{t("educationAndTraining")}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">MBBS</h5>
                    <p className="text-sm text-muted-foreground">GMC Nagpur</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">MD in Medicine</h5>
                    <p className="text-sm text-muted-foreground">RIMS Ranchi</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">DM in Neurology</h5>
                    <p className="text-sm text-muted-foreground">AIIMS, Bhubaneswar</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">Gold Medalist</h5>
                    <p className="text-sm text-muted-foreground">Neurology during DM training</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{t("achievements")}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">Research Publications</h5>
                    <p className="text-sm text-muted-foreground">Published over 20 research papers in national and international journals</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">Conference Speaker</h5>
                    <p className="text-sm text-muted-foreground">Regular speaker at national neurology conferences</p>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {t("lahreBio")}
              </p>
              <Link
                href={lang === "hi" ? `/hi/${resolveSlug("dr-yuvraj-lahre-neurologist-ranchi", "hi")}` : `/dr-yuvraj-lahre-neurologist-ranchi`}
                className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                {t("viewFullProfile")}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="relative h-full rounded-lg overflow-hidden">
              <Image
                src="/_static/illustrations/dibya.png"
                alt="Dr. Dibya Prabha"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Dr. Dibya Prabha</h2>
              <p className="text-muted-foreground">MBBS, MS Ophthalmology, FICO, Fellow - Retina & Vitreous</p>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{t("educationAndTraining")}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">MBBS</h5>
                    <p className="text-sm text-muted-foreground">MGM Jamshedpur</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">MD in Ophthalmology</h5>
                    <p className="text-sm text-muted-foreground">RIMS Ranchi</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg border border-border">
                    <h5 className="font-medium text-foreground">Fellowship</h5>
                    <p className="text-sm text-muted-foreground">LVP Eye Institute, Hyderabad</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{t("specializations")}</h4>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Diabetic Retinopathy</li>
                  <li>Retinal Detachment</li>
                  <li>Endophthalmitis</li>
                  <li>Macular Hole</li>
                  <li>ARMD (Age-Related Macular Degeneration)</li>
                  <li>Ocular Oncology</li>
                </ul>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {t("prabhaBio")}
              </p>
              <Link
                href={lang === "hi" ? `/hi/${resolveSlug("dr-dibya-prabha-ophthalmologist-ranchi", "hi")}` : `/dr-dibya-prabha-ophthalmologist-ranchi`}
                className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                {t("viewFullProfile")}
              </Link>
            </div>
          </div>
        </div>

      </MaxWidthWrapper>
      <CTA lang={lang} />
    </section>
  );
}
