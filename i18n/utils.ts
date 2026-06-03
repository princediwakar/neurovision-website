import type { LocalizedString, LocalizedStringArray } from "@/lib/seo-pages/types";

export function resolveLocale(data: LocalizedString, lang: string): string;
export function resolveLocale(data: LocalizedStringArray, lang: string): string[];
export function resolveLocale(data: LocalizedString | LocalizedStringArray, lang: string): string | string[] {
  if (lang in data) return data[lang as keyof typeof data] as string | string[];
  return data.en;
}
