import { company } from "./company";
import { siteContent } from "./content";
import {
  companyNewsPage,
  getCompanyNewsArticles,
  type CompanyNewsArticle,
} from "./companyNews";
import { localized } from "../i18n/utils";
import type { Locale } from "../i18n/config";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

const SITE_URL = "https://pregen.cn";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export function organizationSchema(lang: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: localized(company.name, lang),
    alternateName: ["PREGEN", "派致生物", "PREGEN", company.fullName.en, company.fullName.zh],
    url: SITE_URL,
    logo: absoluteUrl(company.logo),
    description: localized(company.description, lang),
    email: company.email,
    telephone: company.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.postalAddress.locality,
      addressRegion: company.postalAddress.region,
      streetAddress: localized(company.address, lang),
      addressCountry: "CN",
    },
    areaServed: { "@type": "Country", name: "China" },
    sameAs: company.sameAs,
    knowsAbout: company.knowsAbout,
  };
}

export function websiteSchema(lang: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: localized(company.name, lang),
    url: SITE_URL,
    inLanguage: ["zh-CN", "en"],
  };
}

export function breadcrumbSchema(lang: Locale, items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

interface ServiceSchemaInput {
  lang: Locale;
  name: string;
  description: string;
  path: string;
  offers?: { name: string; description: string }[];
}

export function serviceSchema({ lang, name, description, path, offers }: ServiceSchemaInput): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: {
      "@type": "Organization",
      name: localized(company.name, lang),
      url: SITE_URL,
    },
    areaServed: { "@type": "Country", name: "China" },
    serviceType: name,
  };

  if (offers?.length) {
    schema.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name,
      itemListElement: offers.map((offer) => ({
        "@type": "OfferCatalog",
        name: offer.name,
        description: offer.description,
      })),
    };
  }

  return schema;
}

export function productItemListSchema(
  lang: Locale,
  name: string,
  products: { name: string; description: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: products.map((product, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        brand: { "@type": "Brand", name: "PREGEN" },
        manufacturer: { "@type": "Organization", name: localized(company.name, lang) },
        category: "Gene Editing Kit",
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "CNY",
        },
      },
    })),
  };
}

export function softwareItemListSchema(lang: Locale, name: string): Record<string, unknown> {
  const cards = siteContent[lang].products.cards;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: cards.map((card, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: card.title,
        description: card.desc,
        brand: { "@type": "Brand", name: "PREGEN" },
        category: "AI Software",
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "CNY",
        },
      },
    })),
  };
}

export function newsItemListSchema(lang: Locale): Record<string, unknown> {
  const news = siteContent[lang].news;
  const pagePath = lang === "zh" ? "/news/" : "/en/news/";
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: news.header.title,
    itemListElement: news.items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Article",
        headline: item.title,
        description: item.summary,
        datePublished: item.date,
        dateModified: item.date,
        author: {
          "@type": "Organization",
          name: localized(company.name, lang),
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: localized(company.name, lang),
          url: SITE_URL,
          logo: { "@type": "ImageObject", url: absoluteUrl(company.logo) },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(pagePath) },
        articleSection: item.categoryLabel,
        inLanguage: lang === "zh" ? "zh-CN" : "en",
        isAccessibleForFree: true,
      },
    })),
  };
}

export function companyNewsItemListSchema(lang: Locale): Record<string, unknown> {
  const page = companyNewsPage[lang];
  const articles = getCompanyNewsArticles();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: page.header.title,
    itemListElement: articles.map((article, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Article",
        headline: article.title[lang],
        description: article.summary[lang],
        datePublished: article.date,
        dateModified: article.date,
        image: absoluteUrl(article.image),
        author: {
          "@type": "Organization",
          name: localized(company.name, lang),
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: localized(company.name, lang),
          url: SITE_URL,
          logo: { "@type": "ImageObject", url: absoluteUrl(company.logo) },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": absoluteUrl(`${lang === "zh" ? "" : "/en"}/company-news/${article.slug}/`),
        },
        articleSection: article.category[lang],
        inLanguage: lang === "zh" ? "zh-CN" : "en",
        isAccessibleForFree: true,
      },
    })),
  };
}

export function companyNewsArticleSchema(
  lang: Locale,
  article: CompanyNewsArticle,
  path: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[lang],
    description: article.summary[lang],
    datePublished: article.date,
    dateModified: article.date,
    image: absoluteUrl(article.image),
    articleSection: article.category[lang],
    author: {
      "@type": "Organization",
      name: localized(company.name, lang),
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: localized(company.name, lang),
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl(company.logo) },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
    inLanguage: lang === "zh" ? "zh-CN" : "en",
    isAccessibleForFree: true,
  };
}
