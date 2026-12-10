# 派致生物 PREGEN — 企业官网

基于 [Astro](https://astro.build/) 构建的 CRISPR 基因编辑与单细胞组学公司官网，支持中英双语、亮暗主题切换。

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Astro | 6.4+ | 静态站点生成框架 |
| Tailwind CSS | 3.4+ | 原子化 CSS 样式 |
| TypeScript | strict | 类型安全 |

## 快速开始

### 环境要求

- **Node.js** ≥ 22.12.0（推荐 24.x）
- **npm** ≥ 10

### 安装与运行

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:4321）
npm run dev

# 构建生产版本（输出到 dist/）
npm run build

# 本地预览生产构建
npm run preview
```

## 项目结构

```
src/
├── components/           # UI 组件
│   ├── common/           # 通用组件（Header, Footer, PageHero, Tabs, Workflow 等）
│   ├── home/             # 首页区块组件（Hero, Pipeline, ServiceGrid）
│   ├── services/         # 技术服务页面组件（CRISPR / 细胞株 / 单细胞 / 数据分析）
│   ├── products/         # 产品页面组件（基因编辑试剂盒）
│   ├── news/             # 新闻列表与新闻卡片
│   └── seo/              # SEO 组件（SchemaOrg）
├── data/                 # 📌 站点数据（所有内容的唯一数据源）
│   ├── content/          # 中英文长文内容（zh.json / en.json）
│   ├── navigation.ts     # 导航栏
│   ├── company.ts        # 公司名称、联系方式、备案号
│   ├── companyNews.ts    # 企业资讯文章（列表 + 详情内容）
│   ├── seo.ts            # 每页 SEO 元数据
│   ├── schema.ts         # Schema.org 结构化数据
│   └── rss.ts            # RSS Feed 生成
├── i18n/                 # 国际化
│   ├── config.ts         # 语言配置常量
│   └── utils.ts          # localized(), getLocalizedPath(), getLangFromUrl() 等
├── layouts/              # 页面布局
│   ├── BaseLayout.astro  # HTML 壳、<head>、Header、Footer、浮动客服
│   └── PageLayout.astro  # BaseLayout + 页面标题横幅
├── pages/                # 路由页面
│   ├── index.astro       # 中文首页（默认语言，无前缀）
│   ├── en/               # 英文页面（/en/）
│   └── zh/               # 旧中文地址重定向到无前缀地址
└── styles/
    └── global.css        # Tailwind 引入 + CSS 自定义属性（亮/暗主题）+ 动画
```

## 核心功能

### 🌐 中英双语

- 默认语言：中文，直接使用根路径（`/`、`/contact/`、`/services/...`）
- 英文页面使用 `/en/` 前缀（`/en/contact/`、`/en/services/...`）
- 旧 `/zh/...` 地址自动重定向到对应的中文页面
- 中英文长文内容分别存放在 `src/data/content/zh.json` 和 `en.json`
- Header 中的语言切换按钮会保留当前页面路径

### 🎨 亮/暗主题

- **默认主题**：亮色（Light）
- 通过 CSS 自定义属性（`--color-*`）实现，定义在 `src/styles/global.css`
- `:root` = 亮色，`[data-theme="dark"]` = 暗色
- Header 中提供主题切换按钮（☀️/🌙）
- 选择持久化到 `localStorage`，刷新不丢失
- `<head>` 中内联脚本防止主题闪烁

### 📌 集中式数据管理

**所有页面内容集中在 `src/data/` 目录**，修改内容无需改动组件代码。

| 想修改的内容 | 编辑的文件 |
|-------------|-----------|
| 首页、服务、产品、新闻等页面文案 | `src/data/content/zh.json` / `en.json` |
| 企业资讯文章与详情内容 | `src/data/companyNews.ts` |
| 导航菜单 | `src/data/navigation.ts` |
| 公司名称/联系方式/页脚简介 | `src/data/company.ts` |
| SEO 标题/描述/关键词 | `src/data/seo.ts` |
| 结构化数据 | `src/data/schema.ts` |
| RSS Feed | `src/data/rss.ts` |

### 🖼️ 图片资源

图片放在 `public/` 目录，通过根路径引用（例如 `/homepage.webp`）。新闻列表当前使用统一的图形占位卡，可在 `NewsCard.astro` 中替换为真实图片。

### 🔍 SEO

- 每页独立的 `<title>`、`<meta description>`、`<meta keywords>`
- Schema.org JSON-LD 结构化数据（Organization / Service / Product / Article / Breadcrumb）
- 正确的中英文 `hreflang` 替代链接
- 自动生成 `sitemap-index.xml`（不包含 `/zh/` 重定向页）
- `robots.txt`、`llm.txt`、`llms-full.txt` 已配置
- 中英文 RSS：`/rss.xml`、`/en/rss.xml`

### ✨ 交互

- 滚动渐入：`data-reveal` + IntersectionObserver
- 卡片悬停上浮：`.card-lift` CSS 类
- 技术服务 / 基因编辑试剂盒 Tab 切换
- 新闻分类筛选
- 右下角浮动销售咨询二维码

## 添加新页面

1. 在 `src/data/content/zh.json` 和 `en.json` 中添加页面内容
2. 在 `src/data/seo.ts` 中添加 SEO 元数据
3. 创建 `src/pages/new-page.astro`（中文）和 `src/pages/en/new-page.astro`（英文）
4. 如需保留旧 `/zh/new-page/` 地址，再创建对应的重定向页面
5. 在 `src/data/navigation.ts` 中添加导航链接

## 部署

构建产物为纯静态 HTML，位于 `dist/` 目录：

```bash
npm run build
```

### CI/CD 自动部署

`main` 分支推送后，GitHub Actions 会自动构建并通过 FTPS 发布到宝塔面板管理的站点，工作流见 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。

- Push / Pull Request 到 `main`：自动构建；PR 只构建、不部署
- Push 到 `main` 或手动触发 `workflow_dispatch`：构建成功后通过 FTPS 同步 `dist/` 到站点
- 手动触发时可勾选 `dry_run`，只测试 FTPS 连接和远程目录，不上传文件
- 使用显式 FTPS（`AUTH TLS`），兼容宝塔 pure-ftpd 的自签名证书

### GitHub Actions 配置

在仓库 `Settings → Secrets and variables → Actions → Secrets` 中添加：

| Secret | 必填 | 说明 |
| --- | --- | --- |
| `FTP_SERVER` | 是 | FTP 主机，填 IP 或域名，不带 `ftp://` |
| `FTP_USERNAME` | 是 | 宝塔 FTP 账号 |
| `FTP_PASSWORD` | 是 | 宝塔 FTP 密码 |
| `FTP_PORT` | 否 | FTP 端口，默认 `21` |
| `FTP_REMOTE_DIR` | 否 | FTP 账号内的站点目录，填 `/` 表示账号根目录。末尾带不带 `/` 均可 |

> GitHub 不允许把 Secret 的值设为空。宝塔 FTP 账号通常已 chroot 到站点根目录，此时 `FTP_REMOTE_DIR` 填 `/` 即可。

构建产物也可部署到 Vercel、Netlify、Cloudflare Pages、GitHub Pages 等其他静态托管平台。

## 许可证

私有项目，未开源。
