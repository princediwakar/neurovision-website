"use client"
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import Image from "next/image";
import Link from "next/link";
import { HeaderSection } from "../shared/header-section";
import { useTranslations } from "next-intl";
import { resolveSlug } from "@/lib/seo-pages/registry";

export default function MeetTheDoctors({ lang }: { lang?: string }) {
  const t = useTranslations("sections.doctors");
  const descriptions = t.raw("descriptions") as string[];
  const doctors = [
    {
      name: "Dr. Yuvraj Lahre",
      credentials: "MBBS, MD Medicine (RIMS Ranchi), DM Neurology (AIIMS Bhubaneswar), Gold Medalist",
      image: "/_static/illustrations/yuvraj.jpeg",
      description: descriptions[0],
      slug: "dr-yuvraj-lahre-neurologist-ranchi",
    },
    {
      name: "Dr. Dibya Prabha",
      credentials: "MBBS, MS Ophthalmology, FICO, Fellow - Retina & Vitreous (LV Prasad Eye Institute, Hyderabad)",
      image: "/_static/illustrations/dibya.png",
      description: descriptions[1],
      slug: "dr-dibya-prabha-ophthalmologist-ranchi",
    },
  ];

  return (
    <section className=" py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper>
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-2">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-lg hover:border-primary/70"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground">{doctor.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{doctor.credentials}</p>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed">{doctor.description}</p>
                <Link
                  href={lang === "hi" ? `/hi/${resolveSlug(doctor.slug, "hi")}` : `/${doctor.slug}`}
                  className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  {t("learnMore")}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
