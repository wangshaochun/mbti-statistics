# SEO 内容治理｜日文昵称、四色与本土化

复核 12 个日文 URL：8 篇保留原路径重写、3 篇合并并配置 Vercel 301、1 篇更正后暂缓索引。未改其他语言的稿件。评分为人工编辑判断，未取得 GSC 查询、索引状态或外链数据，不代表排名。

| URL | 原稿分 → 改后分 | 处置 | 理由 |
| --- | ---: | --- | --- |
| `/blog/591` | 38 → 62 | `NOINDEX` | 「滝の青」是创作配色，不是 16Personalities 的四色；撤下行为/能力推断，保留更正说明与原配色记录，不做不等价跳转。 |
| `/blog/630` | 55 → 96 | `REWRITE` | 承接四色速查。对照日文名称、16 型、颜色，区分 16Personalities、MBTI、Keirsey；从 `/types` 增加直达入口。 |
| `/blog/667` | 46 → 91 | `REWRITE` | ENFP 昵称问答的主稿，统一解释「陽気な子犬」「ハッピードッグ」；取原题材更早的地址，吸收另外两稿的兴趣、社交与企划场景，不把这些行为用作判型。 |
| `/blog/707` | 33 → 95 | `REWRITE` | 日本求职语境下通常无需把 MBTI 写入履历；给出自己 PR 和面试例子，区分行业伦理指引与法律。 |
| `/blog/708` | 44 → 93 | `REWRITE` | 改成「人に気を使いすぎて断れない」的职场、朋友、家人三类话术，去掉无依据的类型归因和心理诊断。 |
| `/blog/711` | 41 → 94 | `REWRITE` | 黄色探検家专题，比较 ISTP、ISFP、ESTP、ESFP；区分组名「探検家」和 ISFP 名称「冒険家」，移除职业适性断言。 |
| `/blog/713` | 54 → 95 | `REWRITE` | 绿色外交官专题，比较 INFJ、INFP、ENFJ、ENFP；更正共享 N、F 不等于相同主功能，区分分组与心理功能体系。 |
| `/blog/720` | 53 → 94 | `REWRITE` | 现有 INFP 成长专稿承接实际练习：澄清价值观、小步试验、表达需要；不再另立泛成长页竞争。 |
| `/blog/756` | 39 | `MERGE_301` | 标题虽承诺成长，正文反复回答「小さな蝶」；合并到 `/blog/808`。能独立成立的成长建议并入 `/blog/720`，`808` 为这部分读者提供直达链接。 |
| `/blog/757` | 45 | `MERGE_301` | 同为 ENFP「陽気な子犬」问答，与 `/blog/667` 承接同一意图。 |
| `/blog/779` | 42 | `MERGE_301` | 「ハッピードッグ」与「陽気な子犬」为同一比喻的两种写法，由 `/blog/667` 同页解释。 |
| `/blog/808` | 38 → 91 | `REWRITE` | 保留 INFP 昵称释义，解释与「仲介者」的差异；不推断昵称起源、日本普及程度或人格能力。 |

对照资料：[16Personalities 日本语版类型列表](https://www.16personalities.com/ja/性格タイプ)及其类型列表配色样式、[Keirsey 四气质总览](https://keirsey.com/temperament-overview/)、Myers & Briggs Foundation 的[16 型](https://www.myersbriggs.org/my-mbti-personality-type/the-16-mbti-personality-types/)与[伦理规范](https://www.myersbriggs.org/using-type-as-a-professional/mbti-code-of-ethics/)、[ハローワーク的求职文书指南](https://www.hellowork.mhlw.go.jp/member/career_doc01.html)。重写稿与更正页停用内容不符的旧封面引用，未改动其他语种共用的 SVG。署名为 `サイト編集部`，保留发布日期，实质改稿更新 `updatedDate`。模板沿用 H1、title、description 与 `BlogPosting`，不另加重复 JSON-LD。

```csv
locale,source_url,target_url,http_status,action,reason
ja,https://mbti-aisho.com/blog/756,https://mbti-aisho.com/blog/808,301,MERGE_301,"正文主要解释 INFP 的小さな蝶；昵称由 808 承接，成长建议并入 720"
ja,https://mbti-aisho.com/blog/757,https://mbti-aisho.com/blog/667,301,MERGE_301,"同为 ENFP 的陽気な子犬昵称解释；将情境示例改写后并入 667"
ja,https://mbti-aisho.com/blog/779,https://mbti-aisho.com/blog/667,301,MERGE_301,"ハッピードッグ与陽気な子犬是同一昵称意图；667 同页承接两种说法"
```

源码检查通过：TypeScript、博客审计 CSV（1,434 行）、9 个改动稿的实际 Markdown 渲染和内链、sitemap 排除与 hreflang、累计 11 条重定向的 CSV/Vercel/合并 ID 一致且无链无环。Lint 0 错误、21 条既有 Fast Refresh 警告。源码 sitemap：日文从 280 降到 276，英文 21，韩/西/中/俄各 19；不是 Google 收录数。未运行完整构建、未部署，新 301 的 HTTP/边缘行为待 Vercel Preview 验收。

后续优先考虑 Keirsey／气质稿 `525`、`526`、`612`、`613`、`615`、`618`。其中 `615` 仍混用气质与译制昵称，但其主体不是昵称问答；尚未在本批评级或设置动作。先判定是否与 `/blog/630` 的颜色查表不同，再决定去留，不自动重定向。
