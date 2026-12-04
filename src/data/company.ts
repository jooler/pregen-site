import type { BilingualText } from "../i18n/utils";

export interface CompanyInfo {
  name: BilingualText;
  fullName: BilingualText;
  description: BilingualText;
  email: string;
  phone: string;
  address: BilingualText;
  postalAddress: {
    locality: string;
    region: string;
  };
  icp: string;
  copyright: BilingualText;
  website: string;
  logo: string;
  sameAs: string[];
  knowsAbout: string[];
}

export const company: CompanyInfo = {
  name: {
    zh: "派致生物",
    en: "PREGEN",
  },
  fullName: {
    zh: "上海派致生物科技有限公司",
    en: "Shanghai Paizhi Biotechnology Co., Ltd.",
  },
  description: {
    zh: "上海派致生物科技有限公司成立于2016年，是一家以CRISPR基因编辑技术与单细胞组学技术深度融合为核心的高科技企业。我们凭借领先的CRISPR筛选平台（如Perturb-seq、Pooled/Arrayed CRISPR Screening）和基因编辑细胞模型开发平台，为高校、科研院所和医药企业提供领先的技术服务与解决方案，助力人类疾病机理研究和精准药物发现。",
    en: "Shanghai Paizhi Biotechnology Co., Ltd. is a high-tech enterprise centered on the deep integration of CRISPR gene editing technology and single-cell omics technology. With our leading CRISPR screening platforms (such as Perturb-seq, Pooled/Arrayed CRISPR Screening) and gene-edited cell model development platform, we provide leading technical services and solutions for universities, research institutes, and pharmaceutical companies, supporting human disease mechanism research and precision drug discovery.",
  },
  email: "info@pregen.cn",
  phone: "021-59541298",
  address: {
    zh: "上海市嘉定区兴贤路1180号5幢2层",
    en: "2nd Floor, Building 5, No. 1180 Xingxian Road, Jiading District, Shanghai",
  },
  postalAddress: {
    locality: "Shanghai",
    region: "Jiading District",
  },
  icp: "沪ICP备18022047号-1",
  copyright: {
    zh: "© 2025 PREGEN 版权所有",
    en: "© 2025 PREGEN All Rights Reserved",
  },
  website: "https://pregen.cn",
  logo: "/pregen-logo-only.webp",
  sameAs: ["https://www.inkcop.com/", "https://bioinfor.omnecells.com/#/login"],
  knowsAbout: [
    "CRISPR screening",
    "Perturb-seq",
    "Single-cell sequencing",
    "Gene editing",
    "Cell line engineering",
    "Bioinformatics",
    "Functional genomics",
  ],
};
