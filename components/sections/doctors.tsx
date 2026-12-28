import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import Image from "next/image";
import Link from "next/link";
import { HeaderSection } from "../shared/header-section";
import { getTranslations } from "next-intl/server";
import { resolveSlug } from "@/lib/seo-pages/registry";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";
import type { Clinician } from "@/lib/seo-pages/types";
import { CLINIC, getWhatsAppUrl } from "@/lib/seo-pages/constants";
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";

export default async function MeetTheDoctors({ lang = "en" }: { lang?: string }) {
  const t = await getTranslations("sections.doctors");
  const cta = await getTranslations("cta");
  const descriptions = t.raw("descriptions") as string[];
  const prefix = lang === "hi" ? "/hi" : "";

  const doctors = [
    {
      name: t("lahreName"),
      clinician: "dr-lahre" as Clinician,
      tag: t("neuroTag"),
      credentials: t("lahreCredentials"),
      image: "/_static/illustrations/yuvraj.jpeg",
      description: descriptions[0],
      slug: "dr-yuvraj-lahre-neurologist-ranchi",
      mapsUrl: CLINIC.maps.lahre,
      waMessage:
        lang === "hi"
          ? "नमस्ते, मुझे डॉ. युवराज लाहरे (मस्तिष्क रोग विशेषज्ञ) से अपॉइंटमेंट बुक करना है।"
          : "Hi, I want to book a consultation with Dr. Yuvraj Lahre (Neurology) at Neurovision Clinic.",
      topLinks: [
        { label: lang === "hi" ? "माइग्रेन" : "Migraine", slug: "migraine-treatment-in-ranchi" },
        { label: lang === "hi" ? "मिर्गी / दौरा" : "Epilepsy", slug: "epilepsy-treatment-in-ranchi" },
        { label: lang === "hi" ? "लकवा / स्ट्रोक" : "Stroke", slug: "stroke-rehabilitation-in-ranchi" },
        { label: lang === "hi" ? "रीढ़ व नस दर्द" : "Spine & Nerve", slug: "neuropathy-treatment-in-ranchi" },
      ],
    },
    {
      name: t("prabhaName"),
      clinician: "dr-prabha" as Clinician,
      tag: t("eyeTag"),
      credentials: t("prabhaCredentials"),
      image: "/_static/illustrations/dibya.jpeg",
      description: descriptions[1],
      slug: "dr-dibya-prabha-ophthalmologist-ranchi",
      mapsUrl: CLINIC.maps.prabha,
      waMessage:
        lang === "hi"
          ? "नमस्ते, मुझे डॉ. दिब्या प्रभा (नेत्र एवं रेटिना विशेषज्ञ) से अपॉइंटमेंट बुक करना है।"
          : "Hi, I want to book an eye consultation with Dr. Dibya Prabha (Ophthalmology & Retina) at Neurovision Clinic.",
      topLinks: [
        { label: lang === "hi" ? "मोतियाबिंद" : "Cataract", slug: "cataract-surgery-cost-ranchi" },
        { label: lang === "hi" ? "रेटिना उपचार" : "Retina Care", slug: "retina-specialist-in-ranchi" },
        { label: lang === "hi" ? "डायबिटिक रेटिनोपैथी" : "Diabetic Eye", slug: "diabetic-retinopathy-treatment-in-ranchi" },
        { label: lang === "hi" ? "ग्लूकोमा" : "Glaucoma", slug: "glaucoma-treatment-in-ranchi" },
      ],
    },
  ];

  return (
    <section className="py-12 sm:py-16">
      <MaxWidthWrapper>
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {doctors.map((doctor) => {
            const profileHref = `${prefix}/${resolveSlug(doctor.slug, lang)}`;
            return (
              <div
                key={doctor.slug}
                className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-lg hover:border-primary/60"
              >
                <div className="relative h-72 w-full overflow-hidden">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 32px), 50vw"
                    className="object-cover object-top"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-background/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-primary border border-border shadow-sm">
                    {doctor.tag}
                  </span>
                </div>

                <div className="p-6 flex flex-1 flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-2xl font-bold text-foreground">
                        <Link href={profileHref} className="hover:text-primary transition-colors">
                          {doctor.name}
                        </Link>
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-primary">{doctor.credentials}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="size-3.5 shrink-0" />
                      <span>{t("opdHours")}</span>
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {doctor.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {doctor.topLinks.map((item) => (
                        <Link
                          key={item.slug}
                          href={`${prefix}/${resolveSlug(item.slug, lang)}`}
                          className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <OnlineBookingBtn
                        buttonText={cta("bookShort")}
                        clinician={doctor.clinician}
                        className="!px-4 !py-2 !text-sm"
                      />
                      <Link
                        href={profileHref}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                      >
                        <span>{t("learnMore")}</span>
                        <ArrowRight className="size-4" />
                      </Link>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-medium text-muted-foreground">
                      <a
                        href={getWhatsAppUrl(doctor.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-green-700 dark:hover:text-green-500 transition-colors"
                      >
                        <MessageCircle className="size-3.5 shrink-0" />
                        <span>{t("whatsappDoctor")}</span>
                      </a>
                      <a
                        href={CLINIC.telHref}
                        className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                      >
                        <Phone className="size-3.5 shrink-0" />
                        <span>{cta("callNow")}</span>
                      </a>
                      <a
                        href={doctor.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                      >
                        <MapPin className="size-3.5 shrink-0" />
                        <span>{t("directions")}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
