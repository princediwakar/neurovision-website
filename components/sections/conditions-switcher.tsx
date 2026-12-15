"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Brain, Eye, Stethoscope } from "lucide-react";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { HeaderSection } from "@/components/shared/header-section";
import { useTranslations } from "next-intl";

export interface SwitcherCondition {
  slug: string;
  shortName: string;
  department: "neurology" | "ophthalmology";
}

interface DiagnosticLink {
  slug: string;
  label: string;
  department: "neurology" | "ophthalmology";
}

export default function ConditionsSwitcher({
  lang,
  conditions,
  diagnostics,
}: {
  lang: string;
  conditions: SwitcherCondition[];
  diagnostics: DiagnosticLink[];
}) {
  const [activeDept, setActiveDept] = useState<"neurology" | "ophthalmology">("neurology");
  const t = useTranslations("sections.conditionsSwitcher");
  const prefix = lang === "hi" ? "/hi" : "";

  const activeConditions = conditions.filter((c) => c.department === activeDept);
  const activeDiagnostics = diagnostics.filter((d) => d.department === activeDept);
  const deptHref = activeDept === "neurology" ? `${prefix}/neurology` : `${prefix}/ophthalmology`;

  return (
    <section className="py-12 sm:py-16 bg-muted/30 border-y border-border/60">
      <MaxWidthWrapper>
        <HeaderSection
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-full border border-border bg-card p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveDept("neurology")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                activeDept === "neurology"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Brain className="size-4" />
              <span>{t("neuroTab")}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveDept("ophthalmology")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                activeDept === "ophthalmology"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Eye className="size-4" />
              <span>{t("eyeTab")}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border bg-card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              {activeDept === "neurology" ? t("neuroConditionsTitle") : t("eyeConditionsTitle")}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {activeConditions.map((item) => (
                <Link
                  key={item.slug}
                  href={`${prefix}/${item.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-border/80 bg-background px-4 py-3 text-sm font-medium text-foreground transition-all hover:border-primary hover:text-primary"
                >
                  <span>{item.shortName}</span>
                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                <Stethoscope className="size-4 text-primary" />
                <span>{t("diagnosticsTitle")}</span>
              </h3>
              <ul className="space-y-2.5">
                {activeDiagnostics.map((diag) => (
                  <li key={diag.slug}>
                    <Link
                      href={`${prefix}/${diag.slug}`}
                      className="flex items-center justify-between rounded-lg border border-border/70 bg-background px-3.5 py-2.5 text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
                    >
                      <span>{diag.label}</span>
                      <ArrowRight className="size-3.5 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={deptHref}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              {activeDept === "neurology" ? t("viewAllNeuro") : t("viewAllEye")}
            </Link>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
