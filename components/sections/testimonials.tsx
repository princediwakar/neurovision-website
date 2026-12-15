import { HeaderSection } from "@/components/shared/header-section";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { patientTestimonials } from "@/config/landing";
import { CLINIC } from "@/lib/seo-pages/constants";
import { ExternalLink, Star } from "lucide-react";
import { getTranslations } from "next-intl/server";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function avatarColor(name: string) {
  const colors = [
    "bg-blue-700",
    "bg-emerald-700",
    "bg-violet-700",
    "bg-amber-700",
    "bg-rose-700",
    "bg-cyan-700",
    "bg-fuchsia-700",
    "bg-orange-700",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export default async function Testimonials({
  lang,
  limit,
}: {
  lang?: string;
  limit?: number;
}) {
  const t = await getTranslations("sections.testimonials");
  const list = limit ? patientTestimonials.slice(0, limit) : patientTestimonials;

  return (
    <section className="py-12 sm:py-16">
      <MaxWidthWrapper className="flex flex-col gap-8">
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {list.map((item) => (
            <div
              key={item.name}
              className="group relative rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-primary/50"
            >
              <div className="flex flex-col justify-between h-full gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${avatarColor(item.name)}`}
                      aria-hidden="true"
                    >
                      {getInitials(item.name)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <q className="text-sm sm:text-base text-muted-foreground italic leading-relaxed group-hover:text-foreground">
                  {t(`reviews.${item.id}`)}
                </q>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
          <a
            href={CLINIC.maps.lahre}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
          >
            <span>{t("googleReviewsLahre")}</span>
            <ExternalLink className="size-3.5" />
          </a>
          <span className="text-muted-foreground">·</span>
          <a
            href={CLINIC.maps.prabha}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
          >
            <span>{t("googleReviewsPrabha")}</span>
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
