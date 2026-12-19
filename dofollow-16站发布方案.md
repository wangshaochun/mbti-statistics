# dofollow 16 站 × mbti-aisho.com 适配与发布方案

站点定位：**免费 MBTI 风格性格测试 + 16 型人格/配对/职业内容站**，6 语（默认日 `/`，英文 `/en`）。
16 个站全是英文站 → 一律用 **英文素材 + `https://mbti-aisho.com/en`**，不要用默认日文首页。

## 一、统一素材（所有目录站复用）

| 字段 | 内容 |
|---|---|
| Name | MBTI Compatibility Guide |
| URL | https://mbti-aisho.com/en |
| Tagline | Understand all 16 personality types and how they connect |
| 短/中/长描述 | 直接复制 `SUBMISSION_COPY.md` 的 English 版 |
| Pricing | Free（无需注册） |
| 类目 | Personality / Psychology / Self-help / Education / Productivity |
| Logo / 封面 | favicon / https://mbti-aisho.com/images/mbti-matching-chart.png |
| 卖点 | 免费 93/145/200 题测试、16 型详解、配对矩阵、职业、统计、动漫角色、英文博客 239 篇、6 语言 |

## 二、总览（按优先级）

| 优先级 | 站点 | 适合度 | 性质 | 门槛 |
|---|---|---|---|---|
| P0 先做 | dev.to | ★★★★★ | 技术博客 | 免费，正文外链 dofollow |
| P0 | substack.com | ★★★★★ | Newsletter | 免费，正文外链 dofollow |
| P0 | linktr.ee | ★★★★★ | 链接聚合页 | 免费，按钮 dofollow |
| P0 | peerpush.com | ★★★★ | 产品发布 | 免费档即可 |
| P0 | tinystartups.com | ★★★★ | 创业发布 | 免费，DR71 dofollow |
| P0 | launchaf.com | ★★★★ | 工具发布 | 免费档 |
| P0 | whatlaunched.today | ★★★★ | 产品发布 | 免费档 |
| P1 顺手做 | viesearch.com | ★★★ | 通用目录 | 免费，人工审核 |
| P1 | linkcentre.com | ★★★ | 老牌目录 | 免费账户 |
| P2 回链/徽章 | twelve.tools | ★★★★ | 工具目录 | 免费需首页回链/徽章 |
| P2 | fazier.com | ★★★★ | 产品发布 | 免费需回链；Lite $29 |
| P2 | startupfa.me | ★★★★ | 创业目录 | 免费需首页徽章；付费 $19/月 |
| P2 | postmake.io | ★★★ | 工具目录 | 免费需徽章；或付费免徽章 |
| P3 可选 | microlaunch.net | ★★★ | 产品发布 | 付费 $39 起 |
| P3 | uneed.best | ★★ | 工具目录 | 免费需 20 赞；排期 50 天+ |
| P3 | dang.ai | ★★ | AI 工具目录 | 需定位 AI + 回链验证 |

## 三、逐站：发什么、怎么发

### P0（免费、无回链，优先做完）

**dev.to**
- 要求：写**技术原创文章**，正文外链 dofollow；纯导流/堆链会被降权甚至封号。Profile 的 website 是 ugc，不靠它。
- 选题 1：《Rebuilding 1,400 articles in 6 languages in 24 hours: an AI-assisted content QA pipeline》——讲 Next.js/TS/Tailwind 静态站、`check-humanization` 校验脚本（frontmatter/锚点/内链/统计数字）、SVG 封面本地化生成、hreflang/canonical/JSON-LD/sitemap。
- 选题 2：《Shipping a free MBTI test in 6 languages as a static site》——分语言题库、93/145/200 题结构、配对矩阵交互、性能与 SEO。
- 选题 3：《Why we took 570 articles offline》——内容审核、编辑政策、AI 内容质量控制。
- 链接：正文自然放 `https://mbti-aisho.com/en` 或 `/en/diagnostics`、`/en/blog` 1–2 次，结尾一句介绍站点即可。

**substack.com**
- 要求：建免费 publication，持续发；**正文内链接** dofollow（不放 profile）。
- Publication：`MBTI Compatibility Notes` / 简介 "Practical notes on the 16 personality types, compatibility, and self-reflection. Free test: mbti-aisho.com/en"。
- 先备 3–5 篇：
  1. What the four MBTI dimensions actually measure（链 `/en/blog/819`、`/en/diagnostics`）
  2. INTJ × ENFP: where misunderstandings start（链 `/en/compatibility`、`/en/type/intj`）
  3. What the `-A` and `-T` suffixes mean（链 `/en/blog/815`）
  4. Why we archived 570 articles（链 `/en/editorial-policy`、`/en/about`）
- 频率：双周 1 篇，长期做。

**linktr.ee**
- 不写文章，做聚合页：Title `MBTI Compatibility Guide`；按钮按序放：
  `Free MBTI Test` → `/en/diagnostics`、`16 Personality Types` → `/en/types`、`Compatibility Chart` → `/en/compatibility`、`Blog` → `/en/blog`，再放 日本語 `/`、한국어 `/ko`、Español `/es`、中文 `/zh`、Русский `/ru`。
- 实测按钮 rel="noopener noreferrer"，免费档可用。

**peerpush.com**
- 流程：粘贴 URL → 自动生成 listing → 选 **free listing**（免费/付费/赞助位三选一）。
- 填写：Name / URL `/en` / Tagline / 英文短描述 / 类目 Productivity 或 Education / Pricing Free / Logo。
- 一句话卖点：`Free MBTI-style personality test with 16 type profiles, compatibility charts, and career guides — no signup required.`

**tinystartups.com**
- 入口：Submit a Startup（免费；「List a Tool £69」是广告位，不用买）。
- 字段：URL、名称、Tagline、英文描述、类目、Logo。
- 角度：独立小团队 24 小时做出的免费多语言工具；强调 `free test`、`16 types`、`6 languages`。

**launchaf.com**
- 入口：Submit tool；字段：名称、URL、Tagline、描述、类目、图片、发布日期。
- 角度：免费网页工具，`Find your type and compare compatibility in dating, friendship, and at work.`
- 注意：站内另有 $99 人工代投 100+ 目录服务，不需要买，只做免费提交。

**whatlaunched.today**
- 注册后进 dashboard 提交 launch：名称、URL、Tagline、描述、类目/标签、Logo。
- 角度：`A free MBTI compatibility and personality guide — test, 16 types, dating/friendship/work compatibility.`

### P1（免费目录，10 分钟搞定）

**viesearch.com**
- 表单：Website URL、Title、Description、分类（Psychology / Personality / Education / Self Improvement）。
- 用英文 title + 短描述，人工审核，别堆关键词。

**linkcentre.com**
- Add Website：URL、Title、Description、类目（Education / Reference / Society / Health）、国家；注册免费账户。
- 英文简介，人工审核。

### P2（想要 dofollow 需要挂回链/徽章：不要全做，选 1–2 个）

**twelve.tools**
- Submit your website：名称、URL、Tagline、描述、类目、Logo、Pricing Free。
- Free $0：1 条 dofollow、72 小时审核，但要求首页/页脚挂 Twelve Tools 链接或徽章。

**fazier.com**
- Submit product：名称、URL、Tagline、描述、类目、Logo、发布日期、first comment。
- Basic 免费：30 天内审核，要求首页/页脚放 Fazier 回链/徽章；Lite $29 免回链、可排期发布。
- first comment 写真实故事：为什么做 6 语言的免费 MBTI 测试、站点包含什么。

**startupfa.me**
- Submit startup：名称、URL、Tagline、描述、类目/标签、地区、图片。
- Verified 免费：首页挂 Startup Fame badge（机器人验证），审核约 7 天，通过后 dofollow；或 Highlight $19/月、Spotlight $149/月 免徽章即时上线。
- 审核看英文版可访问、功能真实可用。

**postmake.io**
- Submit Your Business：名称、URL、Tagline、描述、类目（Tools/Productivity/Education）。
- 免费档需挂 Postmake badge；付费档永久 listing、免 badge。人工审核。

> 回链控制：Twelve Tools、Fazier、Postmake、Startup Fame、Dang.ai 的免费档都要首页徽章/回链。全部挂 = 首页堆 5 个互链徽章，既拖速度又像 link exchange。建议**只挑 1–2 个**（Startup Fame、Twelve Tools 权重更高），其余用付费免徽章或直接放弃；徽章统一放首页页脚一行，不要全站每页都挂。

### P3（付费/条件苛刻，可选）

**microlaunch.net**
- 提交 launch：名称、URL、Tagline、描述、类目、图片、发布日期；Launch Pro 用码 `LAUNCH20` 约 $39（原 $49），选发布日，产品页 Visit Website dofollow。
- 内容站 ROI 一般，有预算再做。

**uneed.best**
- 提交工具：名称、URL、Tagline、描述、类目、Logo、Pricing Free；免费排期 50 天+，可 $19.99 fast-track。
- 新收录要 20 赞才保持 dofollow；没人投票就跳过。

**dang.ai**
- Submit a tool：AI 工具目录，名称、URL、描述、类目、Logo、Pricing Free；免费档需回链/徽章验证，Pro 付费；Visit 走 `l.dang.ai` 302 跳转。
- 站不是 AI 产品，拒收风险高；除非愿意且确实能把功能定位为 AI personality/MBTI analysis tool，否则跳过。

## 四、不在 16 个里、但这个站更该做的

- **Hacker News（Show HN）**：`Show HN: I built a free MBTI test and compatibility guide in 6 languages – 24 hours, ~1B tokens`，正文讲构建过程、数据取舍、免费可试用；约 12–20 分后外链变 dofollow。与这篇站点介绍完美匹配。
- **Product Hunt**：只有 Featured 收录是 followed，普通发布 ugc；为流量和二次报道做，不计权重。
- **PyPI**：无 Python 包，不适合，跳过。

## 五、执行顺序

1. 第 1 天：Linktree → Viesearch → LinkCentre → PeerPush → Tiny Startups → LaunchAF → WhatLaunched（全部免费、无回链）
2. 第 2 天：DEV.to 发技术长文；Substack 建 publication 并发第 1 篇
3. 第 3 天：在 Startup Fame / Twelve Tools / Fazier 中选 1–2 个，挂徽章或走付费档；Postmake 同理
4. 可选：MicroLaunch（付费）、Uneed、Dang.ai；准备好后发 Show HN

---

# 补充：9 个站点的分析（2026-12-19 实抓）

结论：9 个 URL 目前都**没有**链到 mbti-aisho.com；其中 6 个 URL（3 组站点）以 **dofollow** 方式链到竞品 `mbtitypeguide.com`，属于竞品已有的外链来源。处理方式分 4 类：

| 站点 | 是什么 | 外链情况 | 适合度 | 怎么做 |
|---|---|---|---|---|
| psychologus.net | 英文心理学博客（WordPress，160 篇，有 About / Editorial Policy / DMCA / 作者页） | 正文外链 `rel="noopener"` = **dofollow**；链到 myersbriggs、PubMed、ResearchGate、mbtitypeguide.com | ★★★★★ 最值得做 | Contact 页明确欢迎投稿：发邮件到 `admin@psychologus.net` 投客座文章 |
| talentally.com | 美国求职招聘平台 TalentAlly（IPDN 旗下）的资源文章 | 正文外链 `rel="noopener noreferrer"` = **dofollow**；链到 personality.co、mbtitypeguide.com | ★★ 只能外联 | 无投稿页；联系内容/合作团队推荐 `/en/careers` 作为求职者免费资源，低优先 |
| naacpjobfinder.com、ihispano.com、blackcareernetwork.com | 同一篇 TalentAlly 文章在合作网络的镜像，canonical 都指向 talentally.com | 同上；4 个 URL 只是 **1 篇**文章 | ★ 不单独做 | 4 个域名当 1 个，只联系 TalentAlly；不要指望拿 4 条外链 |
| sendaikoikatsu.jp | 日本仙台本地婚活/交友机构「仙台恋活」官网的「恋活レポート」 | 文末「出典：https://mbtitypeguide.com/ja」`rel="noopener"` = **dofollow** | ★★★★ 日语市场强相关 | 不能自助发；从运营公司/联系页做日语 outreach：提供 MBTI 相性×恋活专栏或成为引用来源 |
| seodachecker.space、dapacheckerinbulk.space、blogseochecker.site | 同一套模板的三个 SEO 工具站 | 无真实内容外链；注册页是 "MONEY ROBOT – Fully Automatic AI SEO Submission"、Telegram 客服、Add/Remove Website、空 `/dir` | ✗ 不可用，别碰 | 自动提交/站群目录网络，不提交、不买；出现链接可忽略/Disavow |

## 1. psychologus.net —— 推荐，可拿 dofollow 客座外链

- 证据：`/istj-personality-type/` 约 4,800 词，引用研究并链到竞品；作者 M Abdullah Qureshi 有作者页；Contact 页原文写着「greatly appreciate contributions from experienced and qualified writers… email us at admin@psychologus.net」，没有独立投稿页，走邮件。
- 要求：英文、循证风格、引用研究/来源，别写广告；对方站有 Editorial Policy。
- 可投选题：
  1. 《MBTI Compatibility Research: What Studies Do and Don't Show About Type Pairings》→ 正文自然链 `/en/compatibility`、`/en/diagnostics`（免费、无需注册）
  2. 《INTJ × ENFP: Where Communication Breaks Down and How to Repair It》→ 链 `/en/type/intj`、`/en/type/enfp`、`/en/blog`
  3. 《Why MBTI Shouldn't Be Used to Label People》→ 链 `/en/editorial-policy`、`/en/sources`
- 做法：邮件附 100 字作者简介 + 选题 + outline + 2 个链接位置，正文只放 1–2 个上下文链接（别只放首页）；不贬低竞品，主打「6 语言免费测试 + 相性矩阵 + 边界说明」。
- 附注：该站与竞品已有关系（正文链到 mbtitypeguide.com），也有可能同一个作者供稿；如果被拒/无回复，不追发。

## 2. TalentAlly 系列（4 个 URL = 1 篇文章）—— 不能自助发，只做外联

- 事实：4 个 URL 是 2026-04-21 同一篇《Your Personality Type and Career Fit: MBTI Insights for Job Seekers》；naacpjobfinder.com、ihispano.com、blackcareernetwork.com 的 canonical 都指向 `talentally.com/resources/...`，三个镜像站几乎没有独立权重。
- 外链：到 personality.co、mbtitypeguide.com 的链接是 dofollow（`noopener noreferrer`），说明他们的 resource 文章允许商业站外链，但内容由编辑团队自写，全站 0 处 write for us / contribute / guest。
- 判定：不是投稿/目录站；也不值得为一条链接付费。想试只能联系 TalentAlly 内容/合作团队（talentally.com/contact 或 About/Join），用「给求职者的免费职业性格资源」角度推荐 `mbti-aisho.com/en/careers` 或 `/en`。优先级低。

## 3. sendaikoikatsu.jp —— 日语婚活机构官网，日语 outreach 目标

- 事实：仙台本地婚活/婚活お見合い/再婚应援的真实机构站（老 WordPress，HTTP，站内有 運営会社 / お問い合わせ / 恋活レポート，sitemap 111 个子文件按月更新）；目标文章是「40 代男性会社員が恋活プランへご登録☆」的会员登记报道，末尾模板句「出典：https://mbtitypeguide.com/ja」带 dofollow，另有 LINE 官方链接。
- 判定：不能自助投稿，也不是大众媒体；但它是**真实运营、日语、婚恋主题**的站点，正好匹配你的日语默认站（相性/恋愛コンテンツ）。价值高于多数通用目录。
- 做法：从 `http://sendaikoikatsu.jp/company/`、`/contact` 找运营公司，发日语邮件/表单：
  - 提案「恋活・婚活に活かす MBTI 相性コンテンツ提供」，比如免费转载一篇「INFP×ENFJ 相性」或「恋活で気をつけたいタイプ別コミュニケーション」；
  - 或请他们在恋活レポート/コラム里把 `https://mbti-aisho.com/` 作为 MBTI 类型参考来源；
  - 不要上来就要求删竞品链接；先给对方可用的免费内容和工具。

## 4. seodachecker.space / dapacheckerinbulk.space / blogseochecker.site —— 不可用，疑似自动外链站群

- 事实：3 个站三个域名但模板完全相同：首页是「SEO DA Checker / DA PA Checker In Bulk / Blog SEO Checker」长文 + 「your_website / your_keywords」表单；`/sign-up` 页标题是 **"MONEY ROBOT – Best Seo Software – Fully Automatic AI SEO Submission"**，带 Telegram 客服「Nick」；`/add-remove-website` 可批量添加/移除域名（"our web directories"）；`/dir/1` 是空的 SEO Backlink Directory；没有任何真实文章、投稿入口、编辑信息或外链内容；页面都是软 404（任意路径都回首页）。
- 判定：这是自动化 SEO 提交/目录站群一类的落地页（甚至可能是刷外链或卖黑帽 SEO 工具的）；即使提交，外链也大概率 nofollow/不被收录，还有被 Google 判 link scheme/spam 的风险。
- 做法：**不提交网站、不注册、不购买、不交换链接**；如果 Search Console 出现这些域名的引荐链接，忽略即可；可疑链接多时再加 Disavow。

## 追加后的行动优先级

1. 先发邮件投 **psychologus.net**（英文循证客座，1 篇长文 + 2 个自然链接）
2. 联系 **sendaikoikatsu.jp**（日语市场内容合作/来源引用，1 封日语提案）
3. **TalentAlly**（talentally.com）顺手发 1 封外联；4 个镜像域名不重复做
4. **3 个 SEO checker 站（seodachecker.space 等）全部排除**

> 竞品外链线索：`mbtitypeguide.com` 这轮被引用的方式包括「英文心理学客座内容 + 求职资源文章 + 日本本地婚活站引用」。前两条我们可以复制，第三条我们的日语站天然更匹配。

---

# 补充：cnblogs.com/8765h（博客园「编程笔记」）分析（2026-12-19）

## 是什么

- 这是**我们自己的博客园老账号**「编程笔记」，账号博客 ID 99968，2015 年起就有技术文章（Linux/MySQL/MongoDB/ES/Java/前端等，约 30 多篇随笔），主页 https://www.cnblogs.com/8765h 。
- 已在 **2026-12-17 22:15** 发布《耗时 24 小时、消耗 10 亿 Token 打磨的新站点：MBTI 性格分析与匹配指南》（https://www.cnblogs.com/8765h/p/24006563 ），约 3,000 字中文、1 张图、22 个指向 mbti-aisho.com 的链接。
- 当前数据：阅读 4、评论 0；搜索暂未索引到这篇新文（只搜到旧技术文）。

## 外链属性：全部 nofollow，不算 dofollow 渠道

- 实测正文 22 个站外链接全部被博客园自动加上 `rel="noopener nofollow"`；博客园主页也不提供可放个人官网的外链位。
- 结论：**不传权重，不能计入 dofollow 清单**；之前 `out-links` 的 16 个 dofollow 站不变。

## 是否值得保留：值得，但定位是「中文品牌曝光 + 引流 + 收录」

博客园在中文技术圈权重和收录都不错，发布免费。nofollow 不等于没用：
- 带来中文读者、品牌词「MBTI 性格匹配指南」曝光；
- 百度/必应/Google 及 AI 爬虫仍会读到正文内容和网址；
- 老账号有技术文章底子，可信度高于新号。

## 现有文章的问题与改法

1. **链接太密**：3,000 字放 22 个链接，广告感重，容易被管理员/读者当软文（虽然 nofollow，但影响账号和推荐）。建议删到 3–5 个核心链接：`/zh`、`/zh/diagnostics`、`/zh/compatibility`（其余改成纯文本或去掉）。
2. **内容偏功能罗列**：账号读者是技术人，这篇更像推广文。建议再发一篇**技术向**长文，例如《Next.js 6 语种内容站重构：1,400 篇文章校验脚本与 SVG 封面本地化》，讲 `check-humanization`、hreflang/canonical/JSON-LD、静态生成、题库多语言；正文末尾自然提一句网站并链接。技术文更容易被首页推荐，也能反哺品牌文。
3. **两篇站内互链**：技术文链到这篇 MBTI 介绍文，介绍文也加一句“技术实现见另一篇”；站内链接是 followed，能把读者和权重留在博客内。
4. **补标签/截图**：标签加 MBTI、AIGC、Next.js、SEO、多语言；正文补 2–3 张截图（诊断页、配对矩阵），比大面积罗列链接更留人。
5. **看真实效果**：正文里放 1 个带 `utm_source=cnblogs` 的链接（如 `https://mbti-aisho.com/zh?utm_source=cnblogs`），用 GA/日志看点击；1–2 周后查 Bing/百度收录。

## 摆放位置

- 渠道归类：**中文内容/品牌曝光（P1，免费）**，不是外链权重渠道。
- 想拿中文 dofollow 外链，博客园给不了，仍需靠客座投稿/独立站；博客园负责把中文版站点的用户和品牌做起来。

---

# 补充：blog.csdn.net/wsc449（CSDN「代码日志」）分析（2026-12-19）

## 是什么

- 这是我们自己的 CSDN 老账号「代码日志」（博客名「纯的专栏」）：**2008-10-19 注册，码龄 18 年**，IP 河北；博客等级 4。
- 数据：总访问量 **131,344**、原创 10 篇、粉丝 10、获赞 32、评论 4、收藏 45；历史文章阅读不错（《Python 编码规范：IF 中的多行条件》53,073 阅读、《c# 使用 GZipStream》13,569 阅读、《Linux 内存机制…》2,358 阅读），但 2022 年后基本停更，**2026-01-03 只发了一篇《AI内存检测工具收藏》129 阅读**。
- **目前 CSDN 上还没有 MBTI / mbti-aisho.com 的内容**（主页、最新文章均无）；个人简介/博客描述目前写的是旧站 `https://codeday.me`。

## 外链属性：nofollow，不算 dofollow

- 实测最新文章正文外链被 CSDN 加上 `rel="nofollow"`（例如指向 majitool.com 的链接）。
- 个人简介/博客描述里的 `https://codeday.me` 在页面里是**纯文本，不是可点击锚点**；CSDN 不提供可传权重的个人网站外链位。
- 结论：**不传权重，不计入 dofollow 清单**；和博客园一样，定位是中文流量/品牌/百度收录渠道，不是外链权重渠道。

## 是否适合发布：适合，做「中文技术实战文」

CSDN 的优势是**百度收录快、中文技术搜索流量大**，老号有历史权重（总访问 13 万+），比新号安全；缺点是平台广告多、读者对纯软文反感，且外链 nofollow。建议把这当成**中文版的工程实战文章**，不要复制博客园那篇功能罗列文，避免同质化。

- 选题（三选一）：
  1. 《24 小时、10 亿 Token：Next.js 6 语种 MBTI 内容站的开发与重构实录》
  2. 《Next.js 多语言内容站实践：1,400 篇文章清洗、hreflang 与静态生成》
  3. 《我们如何用 check-humanization 脚本校验 1,400 篇 Markdown 文章》
- 正文可写的真材实料（来自站点介绍）：Next.js + TypeScript + Tailwind 静态生成；6 语（日/英/韩/西/中/俄）题库、hreflang、canonical、JSON-LD、动态 sitemap；`check-humanization` 检查 frontmatter/标题锚点/列表/内链/统计数字；570 篇旧文下线；1,400+ 篇润色；SVG 提取文字生成多语言封面；免费 93/145/200 题三档测试 + 16 型档案 + 配对矩阵 + 统计 + 动漫角色。
- 链接控制：正文只放 **1–3 个**站外链接，如 `https://mbti-aisho.com/zh`、`/zh/diagnostics`、`/zh/compatibility`（带 `?utm_source=csdn` 便于统计）；CSDN 可能对密集外链限流，别每段都放。
- 分类/标签：Next.js、前端、多语言、SEO、AIGC、内容运营、项目实战、MBTI。
- 配图：放 2–4 张真实截图（测试页、配对矩阵、统计页）；CSDN 图文长文更容易被推荐和收藏。
- 顺手修一下：最新那篇《AI内存检测工具收藏》标题和正文（AI 生成内容检测工具）不一致，建议改成《AI 内容检测工具收藏（中日英文）》，避免影响搜索和推荐。

## 与博客园的分工

- **博客园（8765h）**：中文「项目介绍/发布公告」+ 可能的技术续篇，偏博客园老读者。
- **CSDN（wsc449）**：中文「工程实战/重构实录」，吃百度技术搜索流量；老号历史文章有 5 万+ 阅读，能被搜索带到。
- **DEV.to**：英文版 24h/1B tokens 重建故事（dofollow 正文外链）。
- 三处内容各写各的角度，不要原文照搬；CSDN、博客园两篇中文文末互相提及即可（同平台内链有效，跨平台外链 nofollow）。

## 执行建议

1. 先写好 CSDN 技术长文（2,000–3,500 字 + 代码/架构图/截图），文首或文末放 1–2 个 `utm_source=csdn` 链接。
2. 发布时选「原创」，分类选前端/Next.js 或项目实战，标签补齐。
3. 发布后 3–7 天看阅读/点赞/收藏，1–2 周查 `site:blog.csdn.net/wsc449` 收录；同时可在个人简介/博客描述里补一句「MBTI 指南：https://mbti-aisho.com/zh」（纯文本也可以做品牌）。
4. 渠道排序：CSDN 与博客园同为「中文品牌/流量 P1」，不计入 dofollow；真正的 dofollow 仍靠 DEV.to、Substack、psychologus.net 客座、Startup Fame 等。
