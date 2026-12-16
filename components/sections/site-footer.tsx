import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../ThemeToggle";
import { BrandLogo } from "@/components/shared/brand-logo";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";
import { resolveSlug } from "@/lib/seo-pages/registry";
import { useTranslations } from "next-intl";
import { CLINIC } from "@/lib/seo-pages/constants";

interface FooterLink {
  title: string;
  href: string;
}

interface FooterSection {
  title: string;
  items: FooterLink[];
}

function resolve(lang: string, slug: string) {
  return lang === "hi" ? resolveSlug(slug, "hi") : slug;
}

export default function SiteFooter({ className, lang }: React.HTMLAttributes<HTMLElement> & { lang: string }) {
  const prefix = lang === "hi" ? "/hi" : "";
  const tf = useTranslations("footer");
  const tc = useTranslations("clinic");
  const tcommon = useTranslations("common");

  const footerLinks: FooterSection[] = [
    {
      title: tf("quickLinks"),
      items: [
        { title: tf("home"), href: "/" },
        { title: tf("doctors"), href: "/doctors" },
        { title: tf("videos"), href: "/videos" },
        { title: tf("gallery"), href: "/gallery" },
      ],
    },
    {
      title: tf("ourSpecialists"),
      items: [
        { title: tf("neurologist"), href: `/${resolve(lang, "neurologist-in-ranchi")}` },
        { title: tf("ophthalmologist"), href: `/${resolve(lang, "ophthalmologist-in-ranchi")}` },
        { title: tf("eyeSpecialist"), href: `/${resolve(lang, "eye-doctor-in-ranchi")}` },
        { title: tf("retinaSpecialist"), href: `/${resolve(lang, "retina-specialist-in-ranchi")}` },
      ],
    },
    {
      title: tf("neuroConditions"),
      items: [
        { title: tf("migraine"), href: `/${resolve(lang, "migraine-treatment-in-ranchi")}` },
        { title: tf("epilepsy"), href: `/${resolve(lang, "epilepsy-treatment-in-ranchi")}` },
        { title: tf("stroke"), href: `/${resolve(lang, "stroke-rehabilitation-in-ranchi")}` },
        { title: tf("spineBackPain"), href: `/${resolve(lang, "spine-treatment-in-ranchi")}` },
        { title: tf("parkinsonsDisease"), href: `/${resolve(lang, "parkinsons-disease-treatment-in-ranchi")}` },
        { title: tf("neuropathy"), href: `/${resolve(lang, "neuropathy-treatment-in-ranchi")}` },
      ],
    },
    {
      title: tf("eyeConditions"),
      items: [
        { title: tf("cataract"), href: `/${resolve(lang, "cataract-surgery-in-ranchi")}` },
        { title: tf("glaucoma"), href: `/${resolve(lang, "glaucoma-treatment-in-ranchi")}` },
        { title: tf("diabeticRetinopathy"), href: `/${resolve(lang, "diabetic-retinopathy-treatment-in-ranchi")}` },
        { title: tf("retinalDetachment"), href: `/${resolve(lang, "retinal-detachment-surgery-in-ranchi")}` },
        { title: tf("macularDegeneration"), href: `/${resolve(lang, "macular-degeneration-treatment-in-ranchi")}` },
      ],
    },
    {
      title: tf("company"),
      items: [
        { title: tf("neurology"), href: "/neurology" },
        { title: tf("ophthalmology"), href: "/ophthalmology" },
        { title: tf("privacy"), href: "/privacy" },
        { title: tf("terms"), href: "/terms" },
      ],
    },
  ];

  return (
    <footer
      className={cn(
        "border-t  border-border",
        className
      )}
    >
      <MaxWidthWrapper className="grid grid-cols-2 gap-8 py-14 sm:grid-cols-3 lg:grid-cols-[repeat(5,minmax(0,1fr))_1.35fr]">
        {footerLinks.map((section) => (
          <div key={section.title}>
            <span className="text-sm font-semibold text-foreground">
              {section.title}
            </span>
            <ul className="mt-4 list-inside space-y-3">
              {section.items?.map((link) => (
                <li key={link.title}>
                  <Link
                    href={`${prefix}${link.href}`}
                    className="text-sm text-muted-foreground transition-all hover:underline hover:text-primary"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Link
            href={prefix || "/"}
            className="inline-block mb-3"
            aria-label={tc("name")}
          >
            <BrandLogo className="w-[180px] lg:w-full lg:max-w-[210px] h-auto" />
          </Link>
          <h3 className="text-sm font-semibold text-foreground">
            {tc("name")}
          </h3>
          <div className="mt-2 flex gap-2">
            <Link
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {tc("fullAddress")}
            </Link>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <a
              href={CLINIC.telHref}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {CLINIC.phoneDisplay}
            </a>
          </div>
        </div>
      </MaxWidthWrapper>

      <div className="py-6 pb-24 md:pb-6 border-t border-border">
        <MaxWidthWrapper className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-center text-muted-foreground sm:text-left">
            &copy; {new Date().getFullYear()} {tcommon("copyright")}
          </p>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </MaxWidthWrapper>
      </div>
    </footer>
  );
}
