import zh from "./zh.json";
import en from "./en.json";
import type { Locale } from "../../i18n/config";

export type SiteContent = typeof zh;

export const siteContent = { zh, en } as unknown as Record<Locale, SiteContent>;

export function getSiteContent(lang: Locale): SiteContent {
  return siteContent[lang];
}
