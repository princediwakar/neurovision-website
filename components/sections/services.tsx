import { HeaderSection } from "@/components/shared/header-section";
import { Activity, ArrowRight, Bone, Brain, Eye } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

// Destination pages for each service card title
const SERVICE_SLUGS = [
  "neurology",                    // Brain Care
  "ophthalmology",                // Eye Care
  "nerve-specialist-in-ranchi",   // Nerve Care
  "retina-specialist-in-ranchi",  // Retina Care
  "spine-doctor-in-ranchi",       // Spine Care
];

const CONDITION_SLUGS: string[][] = [
  // Brain Care
  ["migraine-treatment-in-ranchi", "epilepsy-treatment-in-ranchi", "stroke-rehabilitation-in-ranchi", "parkinsons-disease-treatment-in-ranchi"],
  // Eye Care
  ["glaucoma-treatment-in-ranchi", "cataract-surgery-in-ranchi", "diabetic-retinopathy-treatment-in-ranchi", "retinal-detachment-surgery-in-ranchi"],
  // Nerve Care
  ["neuropathy-treatment-in-ranchi", "carpal-tunnel-treatment-in-ranchi", "nerve-conduction-study-in-ranchi"],
  // Retina Care
  ["retinal-detachment-surgery-in-ranchi", "macular-degeneration-treatment-in-ranchi", "diabetic-retinopathy-treatment-in-ranchi"],
  // Spine Care
  ["spine-treatment-in-ranchi", "back-pain-specialist-in-ranchi", "spine-doctor-in-ranchi", "spine-treatment-in-ranchi"],
];

export default async function Services({ lang }: { lang?: string }) {
  const t = await getTranslations("sections.services");
  const items = t.raw("items") as Array<{ title: string; description: string; conditions: string[] }>;
  type ServiceIconKey = "brain" | "eye" | "activity" | "eyeOff" | "bone";

  const iconMap: Record<ServiceIconKey, LucideIcon> = {
    brain: Brain,
    eye: Eye,
    activity: Activity,
    eyeOff: ArrowRight, // no EyeOff in use — maps to fallback
    bone: Bone,
  };

  const icons: ServiceIconKey[] = ["brain", "eye", "activity", "eyeOff", "bone"];

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper>
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service, i) => {
            const Icon = iconMap[icons[i]] || ArrowRight;
            // neurology/ophthalmology are standalone pages (not SEO dynamic slugs)
            const isStandalonePage = i === 0 || i === 1;
            const serviceSlug = isStandalonePage
              ? SERVICE_SLUGS[i]
              : resolveSlug(SERVICE_SLUGS[i], lang ?? "en");
            const serviceHref = lang === "hi"
              ? `/hi/${serviceSlug}`
              : `/${serviceSlug}`;
            return (
              <div
                className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/70"
                key={service.title}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -translate-y-1/2 rounded-full border bg-gradient-to-b from-primary/20 to-card/10 opacity-20 blur-2xl transition-all duration-300 group-hover:-translate-y-1/4 group-hover:opacity-30 dark:from-primary/10 dark:to-card/5 dark:opacity-15 dark:group-hover:opacity-20"
                />
                <div className="relative">
                  <div className="relative flex size-14 rounded-xl border border-border shadow-sm transition-all group-hover:rotate-6">
                    <Icon className="relative m-auto size-7 text-primary" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">
                    <Link
                      href={serviceHref}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{service.description}</p>
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-foreground">{t("conditionsWeTreat")}</h4>
                    <ul className="mt-2 space-y-1">
                      {service.conditions.map((condition, j) => {
                        const resolvedSlug = resolveSlug(CONDITION_SLUGS[i]?.[j] ?? "", lang ?? "en");
                        const href = lang === "hi" ? `/hi/${resolvedSlug}` : `/${resolvedSlug}`;
                        return (
                          <li key={j} className="text-sm">
                            <Link
                              href={href}
                              className="text-muted-foreground hover:text-primary transition-colors"
                            >
                              &bull; {condition}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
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
