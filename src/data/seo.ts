import type { BilingualText } from "../i18n/utils";

export interface PageSEO {
  key: string;
  path: string;
  title: BilingualText;
  description: BilingualText;
  keywords: BilingualText;
}

export const pageSEO: Record<string, PageSEO> = {
  home: {
    key: "home",
    path: "/",
    title: { zh: "派致生物-官网", en: "PREGEN Official Website" },
    description: {
      zh: "为研究者提供从基因编辑到单细胞组学的全流程技术解决方案。",
      en: "Full-process CRISPR screening, cell line engineering, and single-cell sequencing solutions for researchers.",
    },
    keywords: {
      zh: "CRISPR筛选,Perturb-seq,单细胞测序,基因编辑,细胞株构建,生信分析,虚拟细胞,派致生物",
      en: "CRISPR screening, Perturb-seq, single-cell sequencing, gene editing, cell line engineering, bioinformatics, virtual cell, PREGEN",
    },
  },
  contact: {
    key: "contact",
    path: "/contact/",
    title: { zh: "联系我们 | 派致生物", en: "Contact Us | PREGEN" },
    description: {
      zh: "与我们的团队沟通您的项目需求。",
      en: "Get in touch with our team to discuss your project needs.",
    },
    keywords: {
      zh: "联系派致生物,CRISPR筛选咨询,基因编辑服务,项目咨询",
      en: "contact PREGEN, CRISPR screening inquiry, gene editing service, project consultation",
    },
  },
  companyNews: {
    key: "companyNews",
    path: "/company-news/",
    title: { zh: "企业资讯 | 派致生物", en: "Company News | PREGEN" },
    description: {
      zh: "派致生物最新企业动态、学术交流、产业合作与行业洞察。",
      en: "Latest corporate updates, academic exchanges, industry partnerships, and insights from PREGEN.",
    },
    keywords: {
      zh: "派致生物企业资讯,公司动态,学术交流,产业合作,Perturb-seq,AI虚拟细胞,合成免疫学",
      en: "PREGEN company news, corporate updates, academic exchange, industry partnerships, Perturb-seq, AI virtual cells, synthetic immunology",
    },
  },
  news: {
    key: "news",
    path: "/news/",
    title: { zh: "新闻资讯 | 派致生物", en: "News & Insights | PREGEN" },
    description: {
      zh: "派致生物的最新动态与公告。",
      en: "Latest updates and announcements from PREGEN.",
    },
    keywords: {
      zh: "派致生物新闻,生物技术动态,CRISPR研究,基因编辑新闻,单细胞测序新闻",
      en: "PREGEN news, biotechnology updates, CRISPR research, gene editing news, single-cell sequencing news",
    },
  },
  products: {
    key: "products",
    path: "/products/",
    title: { zh: "AI软件 | 派致生物", en: "AI Software | PREGEN" },
    description: {
      zh: "AI驱动的科研数据分析与知识管理软件。",
      en: "AI-driven research data analysis and knowledge management software.",
    },
    keywords: {
      zh: "AI软件,数据分析平台,知识管理,Inkcop,Omni,生信软件,派致生物",
      en: "AI software, data analysis platform, knowledge management, Inkcop, Omni, bioinformatics software, PREGEN",
    },
  },
  "gene-editing-kits": {
    key: "gene-editing-kits",
    path: "/products/gene-editing-kits/",
    title: { zh: "基因编辑试剂盒 | 派致生物", en: "Gene Editing Kits | PREGEN" },
    description: {
      zh: "基于CRISPR/Cas9的高效基因编辑试剂盒，含验证的sgRNA和递送试剂。",
      en: "High-efficiency CRISPR/Cas9-based gene editing kits with validated sgRNA and delivery reagents.",
    },
    keywords: {
      zh: "基因编辑试剂盒,CRISPR/Cas9,Quick KO,Quick-KI,基因敲除,定点突变,sgRNA,派致生物",
      en: "gene editing kit, CRISPR/Cas9, Quick KO, Quick-KI, gene knockout, site-directed mutagenesis, sgRNA, PREGEN",
    },
  },
  "crispr-screening": {
    key: "crispr-screening",
    path: "/services/crispr-screening/",
    title: { zh: "CRISPR筛选服务 | 派致生物", en: "CRISPR Screening Service | PREGEN" },
    description: {
      zh: "Perturb-seq、Pooled和Arrayed CRISPR筛选服务，用于功能基因组学研究。",
      en: "Perturb-seq, Pooled, and Arrayed CRISPR screening services for functional genomics research.",
    },
    keywords: {
      zh: "CRISPR筛选,Perturb-seq,Pooled筛选,Arrayed筛选,功能基因组学,药物靶点发现,合成致死",
      en: "CRISPR screening, Perturb-seq, Pooled CRISPR screening, Arrayed CRISPR screening, functional genomics, drug target discovery, synthetic lethality",
    },
  },
  "cell-line-engineering": {
    key: "cell-line-engineering",
    path: "/services/cell-line-engineering/",
    title: { zh: "细胞株构建服务 | 派致生物", en: "Cell Line Engineering Service | PREGEN" },
    description: {
      zh: "基因敲除、激活、抑制、突变、甲基化、过表达、干扰等细胞株构建服务。",
      en: "Gene knockout, activation, inhibition, mutagenesis, methylation, overexpression, and knockdown cell line construction.",
    },
    keywords: {
      zh: "细胞株构建,基因敲除,CRISPRa,CRISPRi,定点突变,甲基化,过表达,干扰,派致生物",
      en: "cell line engineering, gene knockout, CRISPRa, CRISPRi, site-directed mutagenesis, methylation, overexpression, knockdown, PREGEN",
    },
  },
  "single-cell-sequencing": {
    key: "single-cell-sequencing",
    path: "/services/single-cell-sequencing/",
    title: { zh: "单细胞测序服务 | 派致生物", en: "Single-Cell Sequencing Services | PREGEN" },
    description: {
      zh: "3'/5'转录组、免疫组库、ATAC-seq单细胞测序服务。",
      en: "3'/5' transcriptome, immune repertoire, and ATAC-seq single-cell sequencing services.",
    },
    keywords: {
      zh: "单细胞测序,scRNA-seq,ATAC-seq,免疫组库,10x Genomics,转录组学,表观组学,多组学",
      en: "single-cell sequencing, scRNA-seq, ATAC-seq, immune repertoire, 10x Genomics, transcriptomics, epigenomics, multiome",
    },
  },
  "data-analysis": {
    key: "data-analysis",
    path: "/services/data-analysis/",
    title: { zh: "深度组学数据分析服务 | 派致生物", en: "Deep Omics Data Analysis | PREGEN" },
    description: {
      zh: "单细胞多组学数据的生信分析与可视化。",
      en: "Bioinformatics analysis and visualization for single-cell multi-omics data.",
    },
    keywords: {
      zh: "生信分析,数据分析,单细胞多组学,差异表达,轨迹推断,细胞通讯,Perturb-seq分析",
      en: "bioinformatics, data analysis, single-cell multi-omics, differential expression, trajectory inference, cell communication, Perturb-seq analysis",
    },
  },
};
