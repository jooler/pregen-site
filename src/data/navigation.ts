import type { BilingualText } from "../i18n/utils";

export interface NavChild {
  key: string;
  label: BilingualText;
  href?: BilingualText;
}

export interface NavItem {
  key: string;
  label: BilingualText;
  href?: BilingualText;
  children?: NavChild[];
}

export const mainNav: NavItem[] = [
  {
    key: "services",
    label: { zh: "技术服务", en: "Services" },
    children: [
      {
        key: "crispr-screening",
        label: { zh: "CRISPR筛选服务", en: "CRISPR Screening Service" },
        href: { zh: "/services/crispr-screening/", en: "/en/services/crispr-screening/" },
      },
      {
        key: "cell-line-engineering",
        label: { zh: "细胞株构建服务", en: "Cell Line Engineering Service" },
        href: { zh: "/services/cell-line-engineering/", en: "/en/services/cell-line-engineering/" },
      },
      {
        key: "single-cell-sequencing",
        label: { zh: "单细胞测序服务", en: "Single-Cell Sequencing" },
        href: { zh: "/services/single-cell-sequencing/", en: "/en/services/single-cell-sequencing/" },
      },
      {
        key: "data-analysis",
        label: { zh: "深度组学数据分析服务", en: "Deep Omics Data Analysis" },
        href: { zh: "/services/data-analysis/", en: "/en/services/data-analysis/" },
      },
    ],
  },
  {
    key: "products",
    label: { zh: "产品中心", en: "Products" },
    children: [
      {
        key: "gene-editing-kits",
        label: { zh: "基因编辑试剂盒", en: "Gene Editing Kits" },
        href: { zh: "/products/gene-editing-kits/", en: "/en/products/gene-editing-kits/" },
      },
      {
        key: "sgrna-libraries",
        label: { zh: "sgRNA文库", en: "sgRNA Libraries" },
      },
      {
        key: "cell-lines",
        label: { zh: "细胞株", en: "Cell Lines" },
      },
    ],
  },
  {
    key: "ai-software",
    label: { zh: "AI软件", en: "AI Software" },
    href: { zh: "/products/", en: "/en/products/" },
  },
  {
    key: "company-news",
    label: { zh: "企业资讯", en: "Company News" },
    href: { zh: "/company-news/", en: "/en/company-news/" },
  },
  {
    key: "contact",
    label: { zh: "联系我们", en: "Contact" },
    href: { zh: "/contact/", en: "/en/contact/" },
  },
];
