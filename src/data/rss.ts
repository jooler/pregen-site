import { getSiteContent } from "./content";
import type { Locale } from "../i18n/config";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildRss(lang: Locale): string {
  const news = getSiteContent(lang).news;
  const channelTitle = lang === "zh" ? "派致生物 - 新闻资讯" : "PREGEN - News & Insights";
  const channelDescription =
    lang === "zh" ? "派致生物的最新动态与公告" : "Latest updates and announcements from PREGEN";
  const pageUrl = lang === "zh" ? "https://pregen.cn/news/" : "https://pregen.cn/en/news/";

  const items = news.items
    .map(
      (item) => `<item><title>${escapeXml(item.title)}</title><link>${pageUrl}</link><guid isPermaLink="true">${pageUrl}</guid><description>${escapeXml(item.summary)}</description><pubDate>${new Date(`${item.date}T00:00:00Z`).toUTCString()}</pubDate><category>${escapeXml(item.categoryLabel)}</category></item>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(channelTitle)}</title><description>${escapeXml(channelDescription)}</description><link>https://pregen.cn/</link><language>${lang === "zh" ? "zh-CN" : "en"}</language>${items}</channel></rss>`;
}
