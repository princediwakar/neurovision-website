import { HeaderSection } from "@/components/shared/header-section";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { patientTestimonials } from "@/config/landing";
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

export default async function Testimonials({ lang }: { lang?: string }) {
  const t = await getTranslations("sections.testimonials");
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper className="flex flex-col gap-10">
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="column-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {patientTestimonials.map((item) => (
            <div className="break-inside-avoid" key={item.name}>
              <div className="group relative rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-primary/50">
                <div className="flex flex-col">
                  <div className="relative mb-4 flex items-center gap-3">
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${avatarColor(item.name)}`}
                      aria-hidden="true"
                    >
                      {getInitials(item.name)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.location}
                      </p>
                    </div>
                  </div>
                  <q className="text-muted-foreground italic transition-all group-hover:text-foreground">{t(`reviews.${item.id}`)}</q>
                </div>
              </div>
            </div>
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
