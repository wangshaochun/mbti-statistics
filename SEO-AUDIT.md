# 全站 Google SEO 审计与改动记录｜2026-12-19

**历史基线快照：下方数量、策略和 HTTP 结果来自相性工具改进之前的本地构建。** 第一批止血策略见 [SEO-PHASE-1.md](SEO-PHASE-1.md)，第二批比例与稀有性治理见 [SEO-PHASE-2.md](SEO-PHASE-2.md)，第三批偏好与心理功能治理见 [SEO-PHASE-3.md](SEO-PHASE-3.md)，第四批八功能总览治理见 [SEO-PHASE-4.md](SEO-PHASE-4.md)，第五批日文昵称、四色与本土化治理见 [SEO-PHASE-5.md](SEO-PHASE-5.md)，第六批日文 Keirsey／气质与压力稿治理见 [SEO-PHASE-6.md](SEO-PHASE-6.md)，第七批日文 16Personalities 后缀治理见 [SEO-PHASE-7.md](SEO-PHASE-7.md)，非日文第一批相性查表与排名解读见 [SEO-MULTILINGUAL-COMPATIBILITY.md](SEO-MULTILINGUAL-COMPATIBILITY.md)，非日文第二比例与稀有性治理见 [SEO-MULTILINGUAL-RARITY.md](SEO-MULTILINGUAL-RARITY.md)，技术索引治理见 [SEO-TECH-INDEXING.md](SEO-TECH-INDEXING.md)。Sitemap 是索引建议，不是 Google 收录结果。

### 相性工具后续改动（未重新静态生成）

- `/compatibility#compare-types` 可直接选两个不同的类型。已发布组合链接到原有规范地址，其他组合标为通用沟通建议；矩阵按当前场景打开详情锚点。
- `/compatibility/infp-enfp` 和 `/compatibility/infp-intj` 新增六语独立正文和双方类型链接。两组的正反地址共用同语主版本，类型页列出所有涉及该类型的已发布组合。
- 根据更新后的代码，Sitemap 理应增加 12 个规范 URL（六语 × 两组），总数由 1,728 变为 1,740；现有 3,132 个页面 URL 不变。未重新生成下方历史 URL 快照。

## 1. 原始诊断

- 技术栈：Next.js **14.2.35** Pages Router、React **18.3.1**、TypeScript、Tailwind CSS 3。普通页面由自动静态优化或 `getStaticProps` 生成；类型、组合、比较、职业详情和博客使用 `getStaticPaths` / SSG。诊断题目按需加载；Sitemap 是运行时 API。网站数据来自仓库内的 TS、Markdown 和 JSON；未发现独立数据库配置或数据库文件。改动前工作树备份为 `D:/git/mbti-statistics-seo-source-2026-12-19.tar`，校验 5,646 条目，不含 Git 元数据、构建缓存、依赖或虚拟环境。原有未提交文件和删除状态均保留。
- 线上 `/robots.txt` 屏蔽 `/_next/`，可能妨碍抓取渲染依赖。`/sitemap.xml` 同时存在静态文件和 rewrite；线上实际返回静态索引，指向 `/api/sitemap.xml`。子 Sitemap 在请求时给静态页面填入当前时间，博客跨语言共用第一个读到的日期，且未写 `x-default`。
- 线上 `/` 带 `Accept-Language: en-US,en;q=0.9` 返回 `307` 去 `/en`；语言菜单使用按钮和客户端路由，不是初始 HTML 链接。原有 HTML 已有同语言 canonical 和 alternates 的基本机制，并非所有 canonical 都错。公开 Sitemap 实际读到 3,132 个唯一 URL；按六语和页面家族抽样，120 个有效 URL 为 `200`、6 个无效类型 URL 为 `404`，不代表改动前全站逐页查过。
- 240 个有序相性 URL 对应 120 个不同类型组合，不含同类型。只有 8 个组合有独立数据。反向地址重复，另有 112 个无独立正文的组合；两种顺序评分还可能不同。博客有重复 Article/BlogPosting、无依据的专业作者标签、Markdown 多 H1、旧文要交互才能访问、少量坏图和断链。
- 统计页把原始来源不齐的参考数据说成总体/全球分布。共享比较表的 16 项之和为 98%；日本 Explorers 明细和为 18.24%，旧小计为 22.24%。多个语言的数据小计和明细不符。职业目录只露出 8 篇中的 5 篇，并用星级暗示职业适性。角色目录为编辑分析，不等于作品官方认定。

## 2. URL 数量与索引政策

[SEO-URL-INVENTORY.csv](SEO-URL-INVENTORY.csv) 给出本地 HTTP、分类、语言、canonical、alternate 数量和 sitemap 日期；此 CSV 可独立重新生成，可能已晚于下方历史表格。错误路径和 API 不计入页面总数。下面的 Sitemap 数不是实际索引量。

| 家族／路径（无语言前缀） | 每语可访问 | 六语可访问 | 六语提交 |
|---|---:|---:|---:|
| A 首页 `/` | 1 | 6 | 6 |
| B 16 类型 `/type/*` | 16 | 96 | 96 |
| C 相性总表 `/compatibility` | 1 | 6 | 6 |
| D 相性 `/compatibility/*` | 240 | 1,440 | 48 |
| E 诊断 `/diagnostics` | 1 | 6 | 6 |
| F 统计 `/statistics` | 1 | 6 | 6 |
| G 职业 `/careers`、`/career/*` | 9 | 54 | 54 |
| H 角色 `/characters` | 1 | 6 | 6 |
| I 博客 `/blog`、`/blog/*` | 240 | 1,440 | 1,428 |
| J `/about`、`/editorial-policy`、`/sources`、`/disclaimer` | 4 | 24 | 24 |
| 其他 `/types`、`/compare/*`、`/faq` | 8 | 48 | 48 |
| 合计 | 522 | 3,132 | 1,728 |

K 是上述各家族的语言版，不另加总。每种语言原有 522 个可访问页面，改后仍为 522 个，提交 288 个。

| 语言 | 主路径 | hreflang | 检查结果 |
|---|---|---|---|
| 日语 | `/`（默认，无 `/ja`） | `ja`、`x-default` | 保留首页浏览器语言协商：没有偏好时返回日语，匹配其他语言时临时跳转；不根据 IP 跳转 |
| 英语 | `/en` | `en` | 自引用 canonical、独立首页文案、互惠 alternates 通过 |
| 韩语 | `/ko` | `ko` | 同上 |
| 西语 | `/es` | `es` | 同上 |
| 简中 | `/zh` | `zh-CN` | 同上；Next `<html lang>` 为 `zh`，正文容器为 `zh-CN` |
| 俄语 | `/ru` | `ru` | 同上 |

本轮检查了语言 URL、head 和内容入口；`i18n:status` 对五种非日语的数据集仍报告部分假名（包括可能合理的人名、作品和原词）。不代表逐句人工翻译验收。

## 3. 技术和内容修改

- `robots.txt` 开放 Next 渲染资源。Sitemap 按基础页、类型、相性、专题、博客拆分五份，旧 API 保持可用。只输出入选 URL，HTML 和 XML 复用 hreflang 规则；博客 `lastmod` 使用各语言的发布日期或实质更新日期，无可靠日期的页面省略。不再给所有页面打虚假更新日期。
- 保留 Next.js 首页语言协商；只对入口 `/` 按浏览器语言等偏好临时跳转，不改写显式语言 URL。六语首页分别设 Title、Description、H1。首页作为总览，`/types` 负责类型比较，`/compatibility` 负责交互查询，`/blog/817` 负责静态表格，`/blog/12` 解释恋爱相性排名的限制。语言切换改为初始 HTML 链接。
- 全站沿用 OG、Twitter Card、BreadcrumbList；首页 Organization/WebSite 使用稳定站点标识；博客只输出一份 BlogPosting，署名改为真实站点编辑角色，不假造个人、资格或评论。博客统一正文标题层级，显示实质更新日期，并提供可抓取的旧文目录。推荐基于标签相关性，而非随机结果。
- 16 种类型原有独立特征、优势、挑战和各种扩展内容；统一去掉裸比例徽章，修正已识别的无来源人口比例和先天能力导语，补上相性和角色等专题入口。未把 96 页逐一重写，也未声称每个类型的友情、成长场景都已完整验收。
- 相性保留 240 个地址/语言。每语言 8 个主页面已提交；8 个反向地址返回 `200` 并指向同语言主版本；224 个通用地址返回 `200`、标 `noindex,follow`，不提交，也不假称已有独立分析。8 组独立分析补充了六语假设对话和双方行动。矩阵第一屏输出 HTML，并链接到相关组合；后续切换继续在客户端进行。
- 旧分数不是四个字母的相同数：独立组合是人工填值；通用组合看第一个类型把第二个归到哪个档，综合值为 90/75/55，未分组为 70，各场景另取固定值。既未校准，也可能因顺序变化。已从详情移除百分比和雷达图；矩阵仅保留编辑分类并就地提示其局限，`/sources` 记载旧规则和弃用原因。
- 统计显示数据原始限制，以明细计算类别和四个维度；保留各表和职业定性写在初始 HTML。职业公开全部 8 篇指南并撤掉适性星级；角色目录增加类型链接和分类导航。新增资料局限锚点并链接原有公开纠错账号，未创建或冒充联系渠道。完整统计样本、时间和方法仍需原始资料；未找到出处的值没有包装成权威结果。角色逐条剧情和出处仍待编辑核查。

## 4. 博客质量与低质量清单

[SEO-BLOG-AUDIT.csv](SEO-BLOG-AUDIT.csv) 含 **1,434 行**（239 个选题×6 语），列出标题、日期、正文/标题特征、链接、相似度、关键词代理、事实核查状态和人工编辑结论。43 行有定向人工检查或修订，1,391 行只有机器预筛；筛查不能证实准确性、原创性或搜索意图。没有发现同语正文完全相同，不排除同意图或改写重复。

人工进入复核队列后，对意图兑现、事实来源、独立分析、场景/操作性、语言和链接各记 0–2 分：8–10 暂列 A（保留），5–7 列 B（补强），3–4 列 C（重写），0–2 列 D（合并／暂缓索引）。事实重大错误优先处理，不能靠得分抵消；不自动把机器筛查换算为 A–D 或 `noindex`。

| URL | 发现 | 已处理／余项 |
|---|---|---|
| `/blog/8`（六语） | 图为主、独立价值低，与 `/blog/817` 意图重叠 | noindex，保留 URL 和内容，指向同语完整表 |
| `/blog/699`（六语） | 分组与列出的比例自相矛盾，最稀有结论冲突，数据来源未指明 | 暂缓索引；等找到同一可复核样本再重写 |
| `/blog/805`、`/blog/811`（六语） | 比例分母矛盾；无来源的心理健康及生物解释 | 已改，余文仍待逐条核查 |
| `/blog/776`、`/blog/756`（六语） | `-T` 被当成 Thinking；标题误用首段 | 术语与标题已修；`/en/blog/808` 昵称意图仍值得核对 |
| `/blog/12`、`/blog/817`（日语） | 排名限制和表格读法可区分 | 补具体研究局限、原创情景、直接参考和上下游链接 |
| `/zh/blog/757`、`/zh/blog/779` | 同标题，同为 ENFP 昵称解释 | 未选合并目标；先看 GSC、外链和两页可保留的信息 |
| `/en/blog/13` | 标题承诺日本排名，正文没有样本或排名 | 待补可靠样本，或改为解读排名的文章 |
| `/blog/infp-daily-life`、`/blog/intj-interview-tips`（六语） | 封面文件不存在；前者还指向不存在的博客 | 模板不输出坏图；前者改为现有 INFP 资料入口 |

## 5. 关键词与后续优先级

[SEO-KEYWORD-MAP.csv](SEO-KEYWORD-MAP.csv) 按日语、英语、意图、主题、目标 URL、页面类型、内容状态记录。它是待验证的关键词假设，不含捏造的搜索量、排名或获客承诺。没有 Search Console 或关键词工具授权数据。发布后建议分语言／国家导出最近 90 天查询、着陆页、展现、点击、CTR 和位置，核对同一查询是否在多个页面分流，再决定下一批组合。优先人工撰写有需求证据且可给出独立情景的组合（如 INFP × ENFP、INFP × INTJ）；不要先把 112 组通用页解封。

## 6. 验证

- `npm run build` 通过；`python scripts/check-seo.py --output SEO-URL-INVENTORY.csv` 实际请求本地 Next 生产服务，3,132 个现有页面 `200`，18 个负例 `404`，五个 Sitemap 分组及旧 API 一致。逐页检查 canonical、hreflang、H1、OG/Twitter；XML alternate 互惠、博客 JSON-LD 去重、语言链接和首屏入口均通过。
- `npm run lint`：0 错误，21 条 `react-refresh/only-export-components` 警告；`git diff --check` 通过。`node scripts/audit-blog.mjs --date 2026-12-19 --check` 通过。
- 使用本地 Chromium 对相性类型/场景切换、诊断题库/答题和语言跳转做了冒烟测试，均通过。优化包括去掉全站装饰图预加载、列表图片占位和延迟加载、按需隐藏坏图。日语首页本地单次实验（较早的本轮构建，1366×900）LCP 732 ms、CLS 0.00058；这不是线上或移动端用户数据，不代表相对提升。未测 INP；线上 PageSpeed 请求超时。发布后用 CrUX/GSC 报告看第 75 百分位，再针对高 JS 开销的博客模板做移动端拆包前后对照。

## 7. 改动文件

- 配置与爬虫：`next.config.js`、`public/robots.txt`、`public/sitemap.xml`、`src/pages/api/sitemap.xml.ts`。
- 公共组件：`src/components/Header.tsx`、`Seo.tsx`、`StructuredData.tsx`、`MarkdownRenderer.tsx`、`TrustPageView.tsx`；`src/pages/_app.tsx`。
- 页面：`src/pages/index.tsx`、`compatibility.tsx`、`compatibility/[pair].tsx`、`type/[type].tsx`、`statistics.tsx`、`careers.tsx`、`career/[slug].tsx`、`characters.tsx`、`blog/index.tsx`、`blog/[id].tsx`。
- 数据与工具：`src/lib/blog.ts`、`indexing.ts`、`compatibilitySeo.ts`；`src/data/types.ts`、`compatibility_pairs.ts`、`trustPages.ts`；`src/data/locales/{types,compatibility_pairs}.{en,ko,es,zh,ru}.ts`；`src/i18n/messages/{ja,en,ko,es,zh,ru}.ts`。
- 文章：`src/content/blog/{12,817}.md`（日语），`{8,756,776,805,811,infp-daily-life}.md`（六语）。
- 审计产物：`scripts/audit-blog.mjs`、`scripts/check-seo.py`、`SEO-AUDIT.md`、`SEO-BLOG-AUDIT.csv`、`SEO-URL-INVENTORY.csv`、`SEO-KEYWORD-MAP.csv`。
