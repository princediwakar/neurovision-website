import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { PageHeader } from "@/components/shared/page-header";
import { Icons } from "@/components/shared/icons";
import CTA from "@/components/sections/cta";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: "pages.ophthalmology" });
  return {
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
  };
}

type Service = { name: string; details: string; benefits: string[] };
type Department = { title: string; description: string; services: Service[] };

export default async function OphthalmologyPage({ params }: PageProps) {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: "pages.ophthalmology" });
  const departments = t.raw("departments") as unknown as Department[];

  return (
    <section className="">
      <MaxWidthWrapper className="py-12 sm:py-16 space-y-24 lg:py-20">
        <PageHeader
          label={t("headerLabel")}
          title={t("headerTitle")}
          subtitle={t("headerSubtitle")}
        />
        <div className="mt-12 space-y-12">
          {departments.map((dept, index) => {
            const deptIcons = ["eye", "search"];
            const Icon = Icons[deptIcons[index] as keyof typeof Icons];
            return (
              <div key={index} className="relative">
                <div className="absolute left-5 top-0 h-full w-0.5 bg-border" aria-hidden="true"></div>
                <div className="relative pl-16">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{dept.title}</h2>
                  <p className="mt-2 text-muted-foreground">{dept.description}</p>
                  <div className="mt-6 space-y-4">
                    {dept.services.map((svc, subIndex) => {
                      const subIcons = ["eye", "eye", "eye", "eye", "eye", "eye", "eye", "eye", "eye", "eye", "eye", "eye", "eye", "eye"];
                      const SubIcon = Icons[subIcons[subIndex] as keyof typeof Icons] || Icons.arrowRight;
                      return (
                        <div
                          key={subIndex}
                          className="p-6 bg-card rounded-lg shadow-sm hover:shadow-md transition-shadow border border-border hover:border-primary/50"
                        >
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <SubIcon className="h-5 w-5 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground">{svc.name}</h3>
                          </div>
                          <p className="mt-2 text-muted-foreground">{svc.details}</p>
                          <div className="mt-4 space-y-2">
                            <h4 className="text-lg font-semibold text-foreground">{t("keyBenefits")}</h4>
                            <ul className="list-disc list-inside text-muted-foreground">
                              {svc.benefits.map((benefit, bi) => (
                                <li key={bi}>{benefit}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </MaxWidthWrapper>
      <CTA />
    </section>
  );
}
