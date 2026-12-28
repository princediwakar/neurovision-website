import Image from "next/image";
import { DoctorSeoPage } from "@/lib/seo-pages/types";
import { CLINIC } from "@/lib/seo-pages/constants";
import { useTranslations } from "next-intl";
import RelatedPages from "@/components/seo/related-pages";
import FaqSection from "@/components/seo/faq-section";
import DoctorPublications from "@/components/seo/doctor-publications";
import { BookOpen, Building2, Clock, ExternalLink, GraduationCap, MapPin, Microscope, Phone, Star } from "lucide-react";
import BookAppointmentBtn from "@/components/BookAppointmentBtn";
import OnlineBookingBtn from "@/components/OnlineBookingBtn";
import { patientTestimonials } from "@/config/landing";

function getEducationIcon(degree: string) {
  if (degree.includes("MBBS")) return GraduationCap;
  if (degree.includes("MD") || degree.includes("MS")) return BookOpen;
  if (degree.includes("DM") || degree.includes("Fellow")) return Microscope;
  return Building2;
}

export default function DoctorTemplate({ page, lang }: { page: DoctorSeoPage; lang: string }) {
  const t = useTranslations("templates.doctor");
  const tc = useTranslations("common");
  const ta = useTranslations("cta");
  const tcl = useTranslations("clinic");
  const trev = useTranslations("sections.testimonials");

  const isLahre = page.clinician === "dr-lahre";
  const mapsLink = isLahre ? CLINIC.maps.lahre : CLINIC.maps.prabha;
  const waMsg =
    lang === "hi"
      ? `नमस्ते, मुझे ${page.doctorName} से अपॉइंटमेंट बुक करना है।`
      : `Hi, I want to book an appointment with ${page.doctorName} at Neurovision Clinic, Ranchi.`;

  const reviewIds = isLahre ? ["ramesh", "priya", "vikram"] : ["sunita", "rajesh", "meena"];
  const doctorReviews = patientTestimonials.filter((r) => reviewIds.includes(r.id));

  return (
    <article itemScope itemType="https://schema.org/Physician">
      <section className="bg-card text-foreground py-12 sm:py-16 px-4 border-b border-border">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-center">
          <div className="shrink-0 relative w-44 h-44 sm:w-56 sm:h-56">
            <Image
              src={page.doctorImage}
              alt={page.doctorName}
              fill
              sizes="(max-width: 767px) 176px, 224px"
              className="rounded-2xl object-cover object-top shadow-lg border border-border"
              priority
            />
          </div>
          <div className="flex-1 text-center md:text-left space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <span>{page.hero.label}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 normal-case text-muted-foreground font-medium">
                <Clock className="size-3.5" />
                {t("clinicHoursAddress")}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">{page.hero.title}</h1>
            <p className="text-sm sm:text-base font-medium text-primary">{page.qualifications}</p>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">{page.hero.subtitle}</p>
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <OnlineBookingBtn buttonText={ta("bookOnline")} clinician={page.clinician} />
              <BookAppointmentBtn buttonText={ta("whatsappUs")} message={waMsg} />
              <a
                href={CLINIC.telHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-primary hover:bg-primary/20 transition-colors"
              >
                <Phone className="size-4 shrink-0" />
                <span>{CLINIC.phoneDisplay}</span>
              </a>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 sm:py-3 text-sm sm:text-base font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <MapPin className="size-4 shrink-0 text-primary" />
                <span>{ta("getDirections")}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6">{t("specializationsAndExpertise")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {page.specializations.map((spec, i) => (
            <div key={i} className="flex items-center gap-3 p-3.5 bg-primary/5 rounded-xl border border-primary/20">
              <Star className="size-4 text-primary shrink-0" />
              <span className="text-sm sm:text-base font-medium text-foreground">{spec}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-10">
        <h2 className="text-2xl font-bold mb-3">{page.doctorName}</h2>
        <p className="text-muted-foreground leading-relaxed">{page.bio}</p>
      </section>

      <section className="bg-muted py-10">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">{t("educationAndTraining")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {page.education.map((edu, i) => {
              const EduIcon = getEducationIcon(edu.degree);
              return (
                <div key={i} className="flex items-start gap-3.5 bg-card p-4 rounded-xl border border-border">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground shrink-0">
                    <EduIcon className="size-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                    <p className="text-sm text-muted-foreground">{edu.institution}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <DoctorPublications doctorKey={isLahre ? "lahre" : "prabha"} lang={lang} />

      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <h2 className="text-2xl font-bold">{t("patientReviews")}</h2>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <span>{isLahre ? trev("googleReviewsLahre") : trev("googleReviewsPrabha")}</span>
            <ExternalLink className="size-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {doctorReviews.map((review) => (
            <div key={review.id} className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center gap-0.5 text-amber-500 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <q className="text-sm text-muted-foreground italic leading-relaxed">
                  {trev(`reviews.${review.id}`)}
                </q>
              </div>
              <div className="text-xs font-semibold text-foreground">
                {review.name} · <span className="font-normal text-muted-foreground">{review.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted py-10">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">{t("achievementsAndRecognition")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {page.achievements.map((achievement, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-5">
                <h3 className="text-lg font-semibold text-primary mb-2">{achievement.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">{t("bookAppointmentWith", { doctor: page.doctorName })}</h2>
          <p className="text-primary-foreground/90 mb-2">{t("visitClinic", { clinic: tcl("name") })}</p>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-foreground/95 hover:underline mb-6 font-medium"
          >
            <MapPin className="size-4" />
            <span>{tc("getDirections")} &rarr;</span>
          </a>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <OnlineBookingBtn buttonText={ta("bookOnline")} clinician={page.clinician} variant="inverted" />
            <a
              href={CLINIC.telHref}
              className="border border-white/60 bg-white/15 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/25 transition-colors"
            >
              {ta("callToBook", { phone: CLINIC.phoneDisplay })}
            </a>
            <BookAppointmentBtn buttonText={ta("whatsappUs")} message={waMsg} />
          </div>
        </div>
      </section>

      <RelatedPages slugs={page.relatedPages} lang={lang} />

      <FaqSection faqs={page.faqs} />
    </article>
  );
}
