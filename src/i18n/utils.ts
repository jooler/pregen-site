import type { Locale } from "./config";

export type BilingualText = { en: string; zh: string };
export type BilingualHref = { en: string; zh: string };
export type BilingualArray = { en: string[]; zh: string[] };

/**
 * Extract locale from URL pathname. Chinese is the default locale and has no
 * URL prefix; English pages live under /en/.
 */
export function getLangFromUrl(url: URL): Locale {
  return url.pathname === "/en" || url.pathname.startsWith("/en/") ? "en" : "zh";
}

/**
 * Resolve a bilingual text field to the current locale.
 */
export function localized(data: BilingualText, lang: Locale): string {
  return data[lang];
}

/**
 * Resolve a bilingual array field to the current locale.
 */
export function localizedArray(data: BilingualArray, lang: Locale): string[] {
  return data[lang];
}

/**
 * Convert a locale-neutral path (e.g. /contact/) to its localized URL.
 */
export function getLocalizedPath(path: string, lang: Locale): string {
  const clean = "/" + path.replace(/^\/+|\/+$/g, "");
  if (clean === "/") return lang === "zh" ? "/" : "/en/";
  return lang === "zh" ? `${clean}/` : `/en${clean}/`;
}

/**
 * Strip the locale prefix from a pathname to get the locale-neutral path.
 */
export function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, "");
  return stripped || "/";
}

/**
 * Get the alternate-language URL for the current page.
 */
export function getAlternateUrl(url: URL, targetLang: Locale): string {
  return getLocalizedPath(stripLocalePrefix(url.pathname), targetLang);
}

/**
 * Get a localized href from a BilingualHref object.
 */
export function localizedHref(data: BilingualHref, lang: Locale): string {
  return data[lang];
}
