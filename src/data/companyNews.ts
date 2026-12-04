import type { Locale } from "../i18n/config";
import type { BilingualText } from "../i18n/utils";

export type CompanyNewsBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "references"; items: string[] };

export interface CompanyNewsArticle {
  slug: string;
  date: string;
  category: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  image: string;
  imageAlt: BilingualText;
  content: Record<Locale, CompanyNewsBlock[]>;
}

export interface CompanyNewsPageContent {
  header: {
    title: string;
    subtitle: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  listTitle: string;
  featuredLabel: string;
  readMore: string;
  backToList: string;
  relatedTitle: string;
  media: {
    title: string;
    desc: string;
    cta: string;
    href: string;
  };
}

export const companyNewsPage: Record<Locale, CompanyNewsPageContent> = {
  zh: {
    header: {
      title: "企业资讯",
      subtitle: "聚焦企业动态、学术交流与产业合作",
    },
    intro: {
      eyebrow: "PREGEN NEWSROOM",
      title: "记录派致生物的每一步",
      paragraphs: [
        "这里汇集派致生物的最新企业动态、学术交流与产业合作进展。",
        "从技术平台到产业生态，我们持续记录与合作伙伴、科研同行共同推动基因编辑与多组学应用落地的过程。",
      ],
    },
    listTitle: "最新资讯",
    featuredLabel: "重点关注",
    readMore: "阅读全文",
    backToList: "返回企业资讯",
    relatedTitle: "相关资讯",
    media: {
      title: "媒体与合作联络",
      desc: "如需获取更多信息、安排采访或探讨合作，欢迎与我们联系。",
      cta: "联系我们",
      href: "/contact/",
    },
  },
  en: {
    header: {
      title: "Company News",
      subtitle: "Corporate updates, academic exchange, and industry collaboration",
    },
    intro: {
      eyebrow: "PREGEN NEWSROOM",
      title: "Every step of PREGEN's journey",
      paragraphs: [
        "This is where we share PREGEN's latest corporate updates, academic exchanges, and industry collaboration milestones.",
        "From technology platforms to the innovation ecosystem, we document how we work with partners and research peers to advance gene editing and multi-omics applications.",
      ],
    },
    listTitle: "Latest Updates",
    featuredLabel: "Featured",
    readMore: "Read more",
    backToList: "Back to Company News",
    relatedTitle: "Related News",
    media: {
      title: "Media & Partnerships",
      desc: "For more information, interview requests, or partnership discussions, please get in touch with us.",
      cta: "Contact Us",
      href: "/en/contact/",
    },
  },
};

export const companyNewsArticles: CompanyNewsArticle[] = [
  {
    slug: "analytica-china-2026-forum",
    date: "2026-11-16",
    category: { zh: "公司动态", en: "Company Updates" },
    title: {
      zh: "派致生物应邀亮相慕尼黑分析生化中国展同期论坛，共话AI生命科学新范式",
      en: "PREGEN Speaks at analytica China 2026 Side Forum on the New Paradigm of AI in Life Sciences",
    },
    summary: {
      zh: "11月16日至18日，派致生物代表朱枫博士应邀参与第十三届慕尼黑分析生化中国展同期论坛圆桌讨论，围绕AI驱动的生物医药创新、虚拟细胞及科研转化展开交流。",
      en: "From November 16 to 18, Dr. Feng Zhu represented PREGEN at a roundtable during the analytica China 2026 side forum, discussing AI-driven biomedical innovation, virtual cells, and research translation.",
    },
    image: "/news/analytica-china-2026-forum.webp",
    imageAlt: {
      zh: "派致生物代表参与 analytica China 2026 圆桌讨论",
      en: "PREGEN representative at the analytica China 2026 roundtable discussion",
    },
    content: {
      zh: [
        {
          type: "paragraph",
          text: "11月16日至18日，第十三届慕尼黑分析生化中国展（analytica China 2026）在上海新国际博览中心举行。同期举办的第三届转化医学创新技术论坛汇聚上海交通大学、复旦大学等高校及企业专家。派致生物代表朱枫博士应邀参与圆桌讨论，围绕AI驱动的生物医药创新、虚拟细胞及科研转化展开交流。",
        },
        {
          type: "paragraph",
          text: "随着AI加速重塑生命科学，真实、可追溯且具有明确生物学意义的数据正成为重要科研资产。派致生物以功能基因组学与单细胞组学融合为基础，深耕高通量基因扰动与细胞表型解析，贯通基因干预、细胞响应与机制研究，推动形成蕴含生物学因果信息的高质量科学数据，为虚拟细胞模型训练与验证提供可信的真实生物学语料。",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "From November 16 to 18, the 13th analytica China 2026 took place at the Shanghai New International Expo Centre. The 3rd Translational Medicine Innovation Technology Forum, held alongside the exhibition, brought together experts from universities and companies including Shanghai Jiao Tong University and Fudan University. Dr. Feng Zhu, representing PREGEN, was invited to join a roundtable discussion on AI-driven biomedical innovation, virtual cells, and research translation.",
        },
        {
          type: "paragraph",
          text: "As AI accelerates the reshaping of life sciences, real, traceable, and biologically meaningful data are becoming critical research assets. Building on the integration of functional genomics and single-cell omics, PREGEN focuses on high-throughput gene perturbation and cellular phenotype analysis, connecting gene intervention, cellular response, and mechanistic research. This work generates high-quality scientific data with embedded biological causality, providing reliable real-world biological corpus for the training and validation of virtual cell models.",
        },
      ],
    },
  },
  {
    slug: "synthetic-immunology-forum-2026",
    date: "2026-11-11",
    category: { zh: "学术交流", en: "Academic Exchange" },
    title: {
      zh: "派致生物支持前沿学术交流，助力合成免疫学创新发展",
      en: "PREGEN Supports Frontier Academic Exchange to Advance Synthetic Immunology",
    },
    summary: {
      zh: "11月11日，派致生物作为赞助单位支持第七届合成免疫学前沿研讨会在深圳举办，与领域专家共同关注基因编辑、免疫细胞治疗与临床转化。",
      en: "On November 11, PREGEN sponsored the 7th Synthetic Immunology Frontier Symposium in Shenzhen, joining experts to explore gene editing, immune cell therapy, and clinical translation.",
    },
    image: "/news/synthetic-immunology-forum-2026.webp",
    imageAlt: {
      zh: "第七届合成免疫学前沿研讨会现场",
      en: "The 7th Synthetic Immunology Frontier Symposium",
    },
    content: {
      zh: [
        {
          type: "paragraph",
          text: "11月11日，第七届合成免疫学前沿研讨会在深圳举办，会议由中国科学院深圳先进技术研究院合成免疫学研究中心承办。派致生物作为赞助单位，支持本届“设计生命·重塑免疫”主题学术交流。",
        },
        {
          type: "paragraph",
          text: "会议聚焦基因编辑、免疫细胞治疗、免疫微环境调控及临床转化。大会主席田志刚院士指出，合成免疫学旨在将免疫调控规律转化为可设计、可调控、可复用的工程化技术体系。",
        },
        {
          type: "paragraph",
          text: "合成免疫学从规律认知走向工程化设计，离不开对基因调控、细胞状态与功能表型之间关系的系统理解。基因扰动与单细胞、多组学研究的交叉融合，正在为揭示复杂细胞功能及其调控网络提供新的研究视角。派致生物将持续关注和支持这一交叉领域的发展，探索功能基因组学与多组学技术在生命科学前沿研究中的更大价值。",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "On November 11, the 7th Synthetic Immunology Frontier Symposium was held in Shenzhen, hosted by the Synthetic Immunology Research Center of the Shenzhen Institute of Advanced Technology, Chinese Academy of Sciences. As a sponsor, PREGEN supported this year's academic exchange under the theme \"Designing Life, Reshaping Immunity.\"",
        },
        {
          type: "paragraph",
          text: "The symposium focused on gene editing, immune cell therapy, immune microenvironment regulation, and clinical translation. Academician Zhigang Tian, chair of the conference, noted that synthetic immunology aims to translate immune regulation principles into engineerable, controllable, and reusable technical systems.",
        },
        {
          type: "paragraph",
          text: "Moving synthetic immunology from understanding principles to engineering design requires a systematic understanding of the relationships among gene regulation, cellular states, and functional phenotypes. The convergence of gene perturbation with single-cell and multi-omics research is opening new perspectives for revealing complex cellular functions and regulatory networks. PREGEN will continue to follow and support this interdisciplinary field, exploring the greater value of functional genomics and multi-omics technologies in frontier life science research.",
        },
      ],
    },
  },
  {
    slug: "ai-virtual-cell-alliance",
    date: "2026-11-04",
    category: { zh: "公司动态", en: "Company Updates" },
    title: {
      zh: "派致生物成为AI虚拟细胞产业创新联盟首批共建伙伴",
      en: "PREGEN Becomes a First-Batch Co-Building Partner of the AI Virtual Cell Industry Innovation Alliance",
    },
    summary: {
      zh: "11月4日，AI虚拟细胞产业创新联盟在2026年世界互联网大会乌镇峰会分论坛上正式启动，派致生物成为联盟首批共建单位。",
      en: "On November 4, the AI Virtual Cell Industry Innovation Alliance was officially launched at a 2026 World Internet Conference Wuzhen Summit side event, with PREGEN among its first co-building members.",
    },
    image: "/news/ai-virtual-cell-alliance.webp",
    imageAlt: {
      zh: "AI虚拟细胞产业创新联盟启动仪式",
      en: "Launch ceremony of the AI Virtual Cell Industry Innovation Alliance",
    },
    content: {
      zh: [
        {
          type: "paragraph",
          text: "11月4日，2026年世界互联网大会乌镇峰会分论坛——“AI生命科学与医药临床应用研讨会:从虚拟细胞到虚拟患者”在浙江桐乡濮院举行。研讨会期间，AI虚拟细胞产业创新联盟正式启动，派致生物与墨卓生物、无界进化、深度细胞等成为联盟首批共建单位。",
        },
        {
          type: "paragraph",
          text: "虚拟细胞有望变革当前基础研究、新药研发乃至个性化诊疗的范式，在这一宏伟的产业图景中，用于训练模型的高质量“扰动-测序”数据是当前的稀缺资源。作为国内为数不多的掌握从方案设计、文库构建、表型筛选、扰动测序、深度数据解读全链条解决方案的公司，派致生物正积极参与到虚拟细胞创新生态建设，探索跨领域合作与产业价值转化的新路径。",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "On November 4, the 2026 World Internet Conference Wuzhen Summit side event—\"AI Life Sciences and Pharmaceutical Clinical Applications Symposium: From Virtual Cells to Virtual Patients\"—was held in Puyuan, Tongxiang, Zhejiang. During the symposium, the AI Virtual Cell Industry Innovation Alliance was officially launched, with PREGEN becoming one of its first co-building members alongside Mozhuo Biotech, Wujie Evolution, DeepCell, and others.",
        },
        {
          type: "paragraph",
          text: "Virtual cells are expected to transform paradigms in basic research, drug discovery, and even personalized diagnosis and treatment. In this ambitious industrial vision, high-quality \"perturbation-sequencing\" data for model training are currently a scarce resource. As one of the few companies in China with a full-chain solution covering project design, library construction, phenotypic screening, perturbation sequencing, and in-depth data interpretation, PREGEN is actively participating in building the virtual cell innovation ecosystem and exploring new paths for cross-disciplinary collaboration and industrial value creation.",
        },
      ],
    },
  },
  {
    slug: "fujian-oncology-synthetic-lethality",
    date: "2026-10-24",
    category: { zh: "学术交流", en: "Academic Exchange" },
    title: {
      zh: "为什么下一个“PARP”这么难？派致生物在福建省医师协会肿瘤内科医师年会分享合成致死靶点发现思路",
      en: "Why Is the Next \"PARP\" So Hard to Find? PREGEN Shares Synthetic Lethality Target Discovery Insights at the Fujian Medical Doctor Association Medical Oncology Annual Meeting",
    },
    summary: {
      zh: "2026年10月24日，朱枫博士受邀在福建省医师协会肿瘤内科医师年会作主题分享，从功能基因组学视角探讨合成致死靶点发现与虚拟细胞辅助研究。",
      en: "On October 24, 2026, Dr. Feng Zhu was invited to speak at the Fujian Medical Doctor Association Medical Oncology Annual Meeting, discussing synthetic lethality target discovery and virtual cell-assisted research from a functional genomics perspective.",
    },
    image: "/news/fujian-oncology-synthetic-lethality.webp",
    imageAlt: {
      zh: "朱枫博士在福建省医师协会肿瘤内科医师年会作主题分享",
      en: "Dr. Feng Zhu presenting at the Fujian Medical Doctor Association Medical Oncology Annual Meeting",
    },
    content: {
      zh: [
        {
          type: "paragraph",
          text: "2026年10月24日，福建省医师协会肿瘤内科医师年会在厦门召开，上海派致生物科技有限公司朱枫博士受邀作《为什么下一个“PARP”这么难？——功能基因组学视角下的合成致死靶点发现》主题分享。",
        },
        {
          type: "paragraph",
          text: "面对肿瘤治疗靶点发现与耐药机制等研究的难点，朱枫博士从PARP抑制剂的成功范式出发，介绍如何利用CRISPR筛选寻找特定遗传背景下的肿瘤依赖，并结合Perturb-seq解析基因扰动及药物处理后的细胞状态变化，为合成致死候选发现与耐药机制研究提供线索。",
        },
        {
          type: "paragraph",
          text: "报告还介绍了虚拟细胞辅助研究的思路：以Perturb-seq积累的“扰动—响应”数据支撑模型训练与预测，帮助缩小候选范围、安排验证优先级，并通过实验检验预测结果。",
        },
        {
          type: "paragraph",
          text: "会上，临床专家围绕患者分层、耐药应对等话题与报告人进行了热烈交流。",
        },
        { type: "heading", text: "关于派致生物" },
        {
          type: "paragraph",
          text: "派致生物是一家专注于基因编辑与多组学整合应用的技术服务公司，拥有领先的高通量扰动-测序一站式解决方案（Pooled/Arrayed CRISPR Screen、Perturb-seq、CROP-seq等），涵盖从方案设计、文库构建、细胞模型构建、单细胞测序、多组学整合数据分析、虚拟细胞模型构建等。我们的独特优势在于跨学科整合能力、定制化解决方案、严格的质量控制和快速的交付周期。合作可涵盖从探索性筛选、深度验证到机制与转化研究的全流程支持。",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "On October 24, 2026, the Fujian Medical Doctor Association Medical Oncology Annual Meeting was held in Xiamen. Dr. Feng Zhu from Shanghai Paizhi Biotechnology Co., Ltd. (PREGEN) was invited to deliver a keynote titled \"Why Is the Next PARP So Hard to Find?—Synthetic Lethality Target Discovery from a Functional Genomics Perspective.\"",
        },
        {
          type: "paragraph",
          text: "Addressing challenges in oncology target discovery and drug resistance research, Dr. Zhu began with the successful PARP inhibitor paradigm and explained how CRISPR screening can identify tumor dependencies under specific genetic backgrounds. He also discussed how Perturb-seq can resolve changes in cellular states after gene perturbation and drug treatment, providing leads for synthetic lethality candidate discovery and resistance mechanism research.",
        },
        {
          type: "paragraph",
          text: "The talk also introduced the concept of virtual cell-assisted research: using \"perturbation-response\" data accumulated through Perturb-seq to support model training and prediction, help narrow candidate ranges, prioritize validation, and test predictions experimentally.",
        },
        {
          type: "paragraph",
          text: "During the meeting, clinical experts engaged in lively discussions with the speaker on topics such as patient stratification and strategies for addressing drug resistance.",
        },
        { type: "heading", text: "About PREGEN" },
        {
          type: "paragraph",
          text: "PREGEN is a technical service company focused on gene editing and multi-omics integration. We offer leading one-stop high-throughput perturbation-sequencing solutions (Pooled/Arrayed CRISPR Screen, Perturb-seq, CROP-seq, etc.), covering project design, library construction, cell model construction, single-cell sequencing, integrated multi-omics data analysis, and virtual cell model construction. Our distinctive strengths include interdisciplinary integration, customized solutions, rigorous quality control, and fast turnaround. Our collaboration support spans the entire process from exploratory screening and in-depth validation to mechanistic and translational research.",
        },
      ],
    },
  },
  {
    slug: "pregen-yunzhun-partnership",
    date: "2026-04-29",
    category: { zh: "合作交流", en: "Partnerships" },
    title: {
      zh: "派致生物×云准医药：打通CRISPR单细胞筛选全链条，联手抢滩Perturb-seq产业化赛道",
      en: "PREGEN × Yunzhun Pharma: Connecting the Full CRISPR Single-Cell Screening Chain to Capture the Perturb-seq Industrialization Opportunity",
    },
    summary: {
      zh: "2026年4月29日，派致生物与云准医药正式签署战略合作协议，围绕CRISPR单细胞筛选（Perturb-seq）技术的联合研发与产业化应用展开深度合作。",
      en: "On April 29, 2026, PREGEN and Yunzhun Pharmaceutical Technology (Shanghai) Co., Ltd. signed a strategic cooperation agreement to pursue joint R&D and industrialization of CRISPR single-cell screening (Perturb-seq) technology.",
    },
    image: "/news/pregen-yunzhun-partnership.webp",
    imageAlt: {
      zh: "派致生物与云准医药战略合作签约仪式",
      en: "Strategic cooperation signing ceremony between PREGEN and Yunzhun Pharma",
    },
    content: {
      zh: [
        {
          type: "paragraph",
          text: "随着生命科学进入单细胞分辨率的“高精度时代”，全球生物医药产业正面临一个核心命题：如何系统性地解析基因与细胞表型之间的因果关联？",
        },
        {
          type: "paragraph",
          text: "2026年4月29日，上海派致生物科技有限公司（以下简称“派致生物”）与云准医药科技（上海）有限公司（以下简称“云准医药”）正式签署战略合作协议，给出了来自中国本土的解题思路。双方将围绕CRISPR单细胞筛选（Perturb-seq）技术的联合研发与产业化应用展开深度合作，整合基因编辑与单细胞多组学两大前沿技术优势，为全球科研及药物研发用户提供端到端的一站式解决方案。",
        },
        { type: "heading", text: "Perturb-seq：站在行业爆发的前夜" },
        {
          type: "paragraph",
          text: "Perturb-seq技术的起源可追溯至2016年。彼时，Broad研究所Dixit团队与合作者在《Cell》上同期发表两篇论文，首次提出这一技术路线——通过将CRISPR文库与单细胞转录组测序相结合，在单细胞层面同时捕获sgRNA扰动信息与全转录组表达变化。此后，这项技术从实验室走向产业化的步伐不断加速。2024年8月，全球测序巨头Illumina与Broad研究所达成合作，共同开发基于Perturb-seq的大规模基因测序方案。Illumina方面在发布会上表示，此次合作旨在加速高通量单细胞实验的大规模应用，推动基于Perturb-seq的CRISPR筛选方案开发，并将其作为公司多组学战略布局的核心方向之一。",
        },
        {
          type: "paragraph",
          text: "2025年2月，Illumina与Broad Clinical Labs进一步深化合作，宣布将联合打造一个50亿细胞级别的单细胞图谱生态系统，以Perturb-seq作为核心工具，推动大规模功能基因组学研究与精准医疗应用。而在AI制药领域，2026年3月正式亮相的AI原生疗法公司PerturbAI，发布了全球最大的体内CRISPR图谱，覆盖800万个细胞。该公司与NVIDIA及10x Genomics合作，在完整器官内系统测量基因功能，试图颠覆新药研发的基本范式。",
        },
        {
          type: "paragraph",
          text: "这些行业标杆事件传递出一个清晰的信号：Perturb-seq已不再是少数顶尖实验室专享的“利器”，而是正在成为驱动下一代精准医学与AI药物创新的关键基础设施。与此同时，国内市场对Perturb-seq的需求正在快速增长。然而，服务链条的割裂——CRISPR文库设计与构建、基因编辑、单细胞测序、生物信息分析等环节各自为政——严重制约了技术的普及与应用深度。派致生物与云准医药此次联手，正是对这一行业痛点的精准回应。",
        },
        { type: "heading", text: "派致生物：十年深耕CRISPR基因编辑，构建底层技术壁垒" },
        {
          type: "paragraph",
          text: "派致生物自2016年成立以来，始终专注于CRISPR基因编辑技术的开发与应用转化。公司核心团队来自复旦大学、中科院、德国海德堡大学等顶尖学术机构，硕士及以上学历者占比超过70%，博士/博士后占比超过40%。经过近十年深耕，公司已建立标准化基因编辑细胞株构建平台和CRISPR筛选平台，拥有涵盖细胞系、原代细胞、干细胞、类器官等多种模型的基因编辑经验，累计完成超1000例基因编辑项目。在技术壁垒方面，派致生物自主研发了Quick-KO、Quick-KI等高效基因编辑技术以及Tri-sgRNA文库技术，并成功构建了涵盖人、小鼠、大鼠等物种的全基因组独立载体Tri-sgRNA文库。这些底层技术积累为Perturb-seq的高质量数据产出和成本控制奠定了坚实基础。",
        },
        { type: "heading", text: "云准医药：用最前沿的多组学技术服务科学发现，助力转化创新" },
        {
          type: "paragraph",
          text: "云准医药是国内专注单细胞测序与多组学整合的技术服务企业，深耕精准医学、肿瘤免疫及新药研发领域，打造从样本处理、高通量检测到深度生信分析的一站式科研解决方案。公司以单细胞测序为核心优势，依托 10x Genomics 等主流平台，全面开展单细胞转录组、ATAC 表观组、免疫单细胞等测序服务，精准解析细胞异质性、肿瘤微环境与细胞分化调控机制，突破传统混样测序技术局限。同时布局多组学整合体系，融合空间组学、蛋白质组学、代谢组学，搭配 SomaScan 高通量蛋白检测、Akoya 空间原位多色成像技术，实现基因、转录、蛋白、代谢及空间原位信息的多维联动解析。凭借专业实验平台与资深生信分析团队，云准科技持续为高校科研院所、三甲医院及药企提供高质量技术支撑，助力疾病机制研究、生物标志物挖掘与临床转化应用。",
        },
        { type: "heading", text: "战略合作：打造“CRISPR单细胞筛选”全流程闭环" },
        {
          type: "paragraph",
          text: "根据合作协议，双方将围绕联合研发、合作推广、资源共享、服务升级等维度深度合作，核心聚焦Perturb-seq技术的产业化落地。具体而言，双方将建立技术联动机制，重点攻克Perturb-seq在实验通量、数据质量与成本控制等关键环节的技术瓶颈，建立从方案设计到个性化数据分析的端到端全链条服务流程。与此同时，双方将联合开展学术交流、技术培训与行业推广活动，搭建专属服务通道，加速Perturb-seq技术在国内科研与制药领域的普及应用。",
        },
        {
          type: "paragraph",
          text: "此次战略合作是双方发展的重要里程碑，更是推动Perturb-seq技术产业化、标准化的关键举措。未来，派致生物与云准医药将秉持“优势互补、互利共赢”的理念，持续聚焦Perturb-seq等前沿技术，深化合作、拓展服务，以专业技术赋能全球科研，为生物医药产业高质量发展注入新动能。",
        },
        { type: "heading", text: "参考资料" },
        {
          type: "references",
          items: [
            "Dixit A, et al. Perturb-Seq: Dissecting Molecular Circuits with Scalable Single-Cell RNA Profiling of Pooled Genetic Screens. Cell. 2016;167(7):1853-1866.e17.",
            "Illumina. Illumina and Broad Clinical Labs Usher in New Era of Drug Discovery. 2025-02-21.",
            "PerturbAI. PerturbAI Open-Sourcing the World's Largest 8-Million-Cell Brain-Wide CRISPR Atlas. 2026-03-17.",
          ],
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "As life sciences enter a \"high-precision era\" at single-cell resolution, the global biopharmaceutical industry faces a core question: how can we systematically dissect the causal relationships between genes and cellular phenotypes?",
        },
        {
          type: "paragraph",
          text: "On April 29, 2026, Shanghai Paizhi Biotechnology Co., Ltd. (\"PREGEN\") and Yunzhun Pharmaceutical Technology (Shanghai) Co., Ltd. (\"Yunzhun Pharma\") officially signed a strategic cooperation agreement, offering a China-based approach to this challenge. The two parties will pursue in-depth cooperation around joint R&D and industrial application of CRISPR single-cell screening (Perturb-seq) technology, combining strengths in gene editing and single-cell multi-omics to provide end-to-end, one-stop solutions for global research and drug discovery users.",
        },
        { type: "heading", text: "Perturb-seq: On the Eve of an Industry Breakout" },
        {
          type: "paragraph",
          text: "The origins of Perturb-seq trace back to 2016, when the Dixit team at the Broad Institute and collaborators published two papers in Cell, first proposing this technical approach: combining CRISPR libraries with single-cell RNA sequencing to capture both sgRNA perturbation information and whole-transcriptome expression changes at the single-cell level. Since then, the technology's path from the lab to industrialization has continued to accelerate. In August 2024, sequencing giant Illumina announced a collaboration with the Broad Institute to jointly develop large-scale gene sequencing solutions based on Perturb-seq. Illumina said at the launch that the collaboration aimed to accelerate large-scale application of high-throughput single-cell experiments, advance CRISPR screening solutions based on Perturb-seq, and make it one of the core directions of the company's multi-omics strategy.",
        },
        {
          type: "paragraph",
          text: "In February 2025, Illumina and Broad Clinical Labs further deepened their collaboration, announcing plans to jointly build a single-cell atlas ecosystem at the scale of 5 billion cells, using Perturb-seq as a core tool to advance large-scale functional genomics research and precision medicine applications. In the AI pharma field, AI-native therapeutics company PerturbAI, which officially launched in March 2026, released the world's largest in vivo CRISPR atlas, covering 8 million cells. Working with NVIDIA and 10x Genomics, the company systematically measures gene function in whole organs, aiming to disrupt the fundamental paradigm of drug discovery.",
        },
        {
          type: "paragraph",
          text: "These industry benchmark events send a clear signal: Perturb-seq is no longer a tool reserved for a few top laboratories; it is becoming key infrastructure driving the next generation of precision medicine and AI drug innovation. At the same time, domestic demand for Perturb-seq is growing rapidly. However, the fragmentation of the service chain—CRISPR library design and construction, gene editing, single-cell sequencing, and bioinformatics analysis operating in silos—has severely constrained the technology's adoption and depth of application. The partnership between PREGEN and Yunzhun Pharma is a precise response to this industry pain point.",
        },
        { type: "heading", text: "PREGEN: A Decade of Deep Work in CRISPR Gene Editing and Foundational Technology Barriers" },
        {
          type: "paragraph",
          text: "Since its founding in 2016, PREGEN has focused on the development and translational application of CRISPR gene editing technology. The core team comes from leading academic institutions including Fudan University, the Chinese Academy of Sciences, and Heidelberg University in Germany. More than 70% of staff hold a master's degree or above, and more than 40% hold a PhD or have postdoctoral experience. After nearly a decade of deep work, the company has established standardized gene-edited cell line construction and CRISPR screening platforms, with gene editing experience across cell lines, primary cells, stem cells, organoids, and other models, and has completed more than 1,000 gene editing projects. In terms of technical barriers, PREGEN has independently developed efficient gene editing technologies such as Quick-KO and Quick-KI, as well as Tri-sgRNA library technology, and has successfully constructed genome-wide independent-vector Tri-sgRNA libraries covering human, mouse, rat, and other species. These foundational technology accumulations lay a solid basis for high-quality Perturb-seq data generation and cost control.",
        },
        { type: "heading", text: "Yunzhun Pharma: Applying Cutting-Edge Multi-Omics to Scientific Discovery and Translational Innovation" },
        {
          type: "paragraph",
          text: "Yunzhun Pharma is a domestic technical service company focused on single-cell sequencing and multi-omics integration, with deep expertise in precision medicine, tumor immunology, and drug discovery. It offers one-stop research solutions from sample processing and high-throughput detection to in-depth bioinformatics analysis. With single-cell sequencing as its core strength and relying on mainstream platforms such as 10x Genomics, the company provides single-cell transcriptomics, ATAC epigenomics, immune single-cell sequencing, and other services, precisely resolving cellular heterogeneity, tumor microenvironment, and cell differentiation regulation mechanisms, breaking through the limitations of traditional bulk sequencing. It has also built a multi-omics integration system combining spatial omics, proteomics, and metabolomics with SomaScan high-throughput protein detection and Akoya spatial multiplex imaging, enabling multidimensional analysis linking genes, transcripts, proteins, metabolites, and spatial in situ information. With a professional experimental platform and an experienced bioinformatics team, Yunzhun Pharma continues to provide high-quality technical support to universities, research institutes, top-tier hospitals, and pharmaceutical companies, advancing disease mechanism research, biomarker discovery, and clinical translation.",
        },
        { type: "heading", text: "Strategic Cooperation: Building a Full-Process Closed Loop for CRISPR Single-Cell Screening" },
        {
          type: "paragraph",
          text: "Under the agreement, the two parties will cooperate deeply in joint R&D, collaborative promotion, resource sharing, and service upgrading, with a core focus on industrializing Perturb-seq. Specifically, they will establish a technical coordination mechanism, focus on overcoming bottlenecks in Perturb-seq experimental throughput, data quality, and cost control, and build an end-to-end service process from project design to personalized data analysis. At the same time, they will jointly carry out academic exchange, technical training, and industry promotion activities, build dedicated service channels, and accelerate the adoption of Perturb-seq in domestic research and pharmaceutical fields.",
        },
        {
          type: "paragraph",
          text: "This strategic cooperation is an important milestone for both parties and a key step toward industrializing and standardizing Perturb-seq. In the future, PREGEN and Yunzhun Pharma will uphold the philosophy of \"complementary strengths and mutual benefit,\" continue to focus on frontier technologies such as Perturb-seq, deepen cooperation, expand services, empower global research with professional technology, and inject new momentum into the high-quality development of the biopharmaceutical industry.",
        },
        { type: "heading", text: "References" },
        {
          type: "references",
          items: [
            "Dixit A, et al. Perturb-Seq: Dissecting Molecular Circuits with Scalable Single-Cell RNA Profiling of Pooled Genetic Screens. Cell. 2016;167(7):1853-1866.e17.",
            "Illumina. Illumina and Broad Clinical Labs Usher in New Era of Drug Discovery. 2025-02-21.",
            "PerturbAI. PerturbAI Open-Sourcing the World's Largest 8-Million-Cell Brain-Wide CRISPR Atlas. 2026-03-17.",
          ],
        },
      ],
    },
  },
];

export function getCompanyNewsArticles(): CompanyNewsArticle[] {
  return [...companyNewsArticles].sort((a, b) => b.date.localeCompare(a.date));
}

export function getCompanyNewsArticle(slug: string): CompanyNewsArticle | undefined {
  return companyNewsArticles.find((article) => article.slug === slug);
}
