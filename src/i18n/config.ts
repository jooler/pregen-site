export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh";

export const localeNames: Record<Locale, string> = {
  zh: "中文",
  en: "English",
};

/**
 * Label shown on the language switch button (the language you switch to).
 */
export const localeLabels: Record<Locale, string> = {
  zh: "EN",
  en: "中文",
};
