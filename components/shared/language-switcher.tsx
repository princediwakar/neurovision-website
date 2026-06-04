"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import slugMaps from "@/lib/seo-pages/slug-maps.json";

interface LanguageSwitcherProps {
  currentLang: string;
  enHref?: string;
  hiHref?: string;
}

function resolveSeoSlug(pathname: string, fromLang: string, toLang: string): string | null {
  // Strip language prefix and leading slash to get the raw slug
  const rawPath = pathname.replace(/^\/hi/, "").replace(/^\//, "");
  if (!rawPath) return null;

  if (fromLang === "en" && toLang === "hi") {
    const hiSlug = slugMaps.enToHi[rawPath as keyof typeof slugMaps.enToHi];
    return hiSlug ? `/hi/${hiSlug}` : null;
  }
  if (fromLang === "hi" && toLang === "en") {
    const enSlug = slugMaps.hiToEn[rawPath as keyof typeof slugMaps.hiToEn];
    return enSlug ? `/${enSlug}` : null;
  }
  return null;
}

export default function LanguageSwitcher({ currentLang, enHref, hiHref }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const t = useTranslations("language");

  const alternateLabel = t("switchTo");

  let alternateHref: string;
  if (currentLang === "en" && hiHref) {
    alternateHref = `/hi/${hiHref}`;
  } else if (currentLang === "hi" && enHref) {
    alternateHref = `/${enHref}`;
  } else {
    const target = currentLang === "en" ? "hi" : "en";
    const resolved = resolveSeoSlug(pathname, currentLang, target);
    if (resolved) {
      alternateHref = resolved;
    } else if (currentLang === "en") {
      alternateHref = `/hi${pathname}`;
    } else {
      alternateHref = pathname.replace(/^\/hi/, "") || "/";
    }
  }

  return (
    <Link
      href={alternateHref}
      className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors px-3 py-1.5 rounded-md border border-border hover:border-primary/40"
      aria-label={`Switch to ${alternateLabel}`}
    >
      {alternateLabel}
    </Link>
  );
}
