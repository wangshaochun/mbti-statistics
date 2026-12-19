# SEO 内容治理｜日文八功能总览与读法

这批处理 6 个日文 URL，按正文解决的任务分流。分数是人工编辑判断，不代表排名或流量；没有 Search Console 查询或外链数据。

| URL | 原稿分 → 改后分 | 处置 | 理由 |
| --- | ---: | --- | --- |
| `/blog/510` | 52 | `MERGE_301` | 与 `/blog/533` 同为八功能速查；并入直观的概念对比，舍弃错误功能位置和能力标签。 |
| `/blog/533` | 67 → 96 | `REWRITE` | 保留八功能对照表，补齐 16 型的主辅功能位置及三个例子，并区分荣格、官方 MBTI 和 16Personalities。 |
| `/blog/534` | 55 → 96 | `REWRITE` | 聚焦四字母如何读出主、辅功能；用 INTJ、INFP、ENFP 演示 J/P 决定哪项向外、E/I 决定哪项为主。 |
| `/blog/535` | 53 → 97 | `REWRITE` | 聚焦 Ni、Ne、Si、Se 的并排比较；更正旧稿把 ISFP 辅助功能写成 Si 的问题。 |
| `/blog/536` | 45 → 98 | `REWRITE` | 改标题匹配实际意图：Ti、Te、Fi、Fe 比较。有别于 Fe/Fi 专题，展示四个判断依据可得到同一结论。 |
| `/blog/540` | 45 → 98 | `REWRITE` | 16 型第四功能查表；撤下“短期提升”和无证据训练承诺，保留三个用于反思的日常场景，不把压力表现当成诊断。 |

`/types` 和日文类型详情页的心理功能卡新增 `/blog/533` 入口。日文详情卡统一按参考表展示第三功能的类别、不固定其内外向；修复 `/type/intp` 的第三功能为感覚（S）、第四功能为 Fe。参考为 Myers & Briggs Foundation 的 [The Processes of Type Dynamics](https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/)；上述功能位置为理论模型，不是测出的能力或强弱。其他语种的文章和模板文案未改动。

本批只新增 `/blog/510` → `/blog/533`，源稿留库但从日文 sitemap、`hreflang` 及推荐候选排除；最终目标上线前仍需用 Vercel Preview 核对一步 `301` 和直接 `200`。完整信息见 `SEO-REDIRECTS.csv` 和 `vercel.json`。按要求不运行完整构建、不部署，不使用旧 HTTP 库存宣称本轮已验收。

已通过 TypeScript、五篇 Markdown 渲染及站内链接、16 型与对照表的位置一致性、博客审计 CSV、源码级 sitemap（ja 280 条）及累计 8 条 301 无链无环检查。Lint 为 0 错误、21 条 Fast Refresh 警告。线上 `/blog/533` 当前直接回 `200` 且自指 canonical；未测试新配置的边缘重定向。
