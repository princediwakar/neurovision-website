import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { Activity, ArrowRight, Brain, Eye, Heart, Star, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HeaderSection } from "../shared/header-section";
import { getTranslations } from "next-intl/server";

type BenefitIcon = "star" | "heart" | "activity" | "users" | "eye" | "brain";

const iconMap: Record<BenefitIcon, LucideIcon> = {
  star: Star,
  heart: Heart,
  activity: Activity,
  users: Users,
  eye: Eye,
  brain: Brain,
};

export default async function Benefits({ lang }: { lang?: string }) {
  const t = await getTranslations("sections.benefits");
  const items = t.raw("items") as Array<{ title: string; description: string }>;
  const icons: BenefitIcon[] = ["star", "heart", "activity", "users", "eye", "brain"];

  return (
    <section className=" py-12 sm:py-16 lg:py-20">
      <MaxWidthWrapper>
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-12 relative z-10 grid grid-cols-6 gap-6">
          {items.map((item, index) => {
            const Icon = iconMap[icons[index]] || ArrowRight;
            return (
              <div
                key={index}
                className="group relative col-span-full overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg hover:border-primary/70 sm:col-span-3 lg:col-span-3"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -translate-y-1/2 rounded-full border bg-gradient-to-b from-blue-500/20 to-teal-500/10 opacity-20 blur-2xl transition-all duration-300 group-hover:-translate-y-1/4 group-hover:opacity-30 dark:from-blue-500/10 dark:to-teal-500/5 dark:opacity-15 dark:group-hover:opacity-20"
                />
                <div className="relative">
                  <div className="relative flex size-14 rounded-xl border border-border shadow-sm transition-all group-hover:rotate-6">
                    <Icon className="relative m-auto size-7 text-primary" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
