/**
 * Extracts the locale-specific value from a localized object.
 * If data is already a plain string (non-localized), returns it as-is.
 *
 * Usage:
 *   resolveLocale(page.title, lang) // => "Migraine Treatment in Ranchi" or "माइग्रेन का इलाज"
 *   resolveLocale(page.keywords, lang) // => string[] per locale
 */
export function resolveLocale<T extends Record<string, unknown> | string | string[]>(
  data: { en: T; hi: T } | T,
  locale: string
): T {
  if (!data || typeof data !== "object") {
    return data as T;
  }
  if (Array.isArray(data)) {
    return data as T;
  }
  if ("en" in data && "hi" in data) {
    if (locale in data) {
      return (data as Record<string, T>)[locale];
    }
    return (data as Record<string, T>).en;
  }
  return data as T;
}
