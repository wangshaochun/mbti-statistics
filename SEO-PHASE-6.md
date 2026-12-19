# SEO 内容治理｜日文 Keirsey 四气质与压力应对

本批复核 6 个日文 URL：2 篇原址重写、4 篇同意图合并。分数为人工编辑判断，未使用 GSC 或外链数据，不代表排名。

| URL | 原稿 → 改后 | 处置 | 理由 |
| --- | ---: | --- | --- |
| `/blog/525` | 46 | `MERGE_301` | 正文以四气质的类型归属、差异和相处为主；由 `/blog/618` 承接，移除固化气质、性别角色等断言。 |
| `/blog/526` | 48 | `MERGE_301` | 与 `525` 高度近似；将职场和亲密关系里的分歧重写成两类问答场景，不根据字母推断伴侣行为。 |
| `/blog/612` | 38 → 94 | `REWRITE` | 压力应对本身是不同任务，保留原址；移除按 SJ/SP/NF/NT 预测压力反应与干预效果的说法，改为任务冲突、等回复和疲劳三种场景，并提供公共资源。 |
| `/blog/613` | 42 | `MERGE_301` | 同为四气质总览；纠正“所有组都由中间两字母决定”以及将分组当成职业能力的写法。 |
| `/blog/615` | 37 | `MERGE_301` | 主体是四气质与 16 型归属，并非四色或译制昵称问答；保留对应关系，不承袭古典四体液与 MBTI 等同的叙述。 |
| `/blog/618` | 56 → 96 | `REWRITE` | 保留原有 Keirsey 专页作为直接目标；补 16 型对应表、话题与行动两轴、职场与家庭例子，区分 Keirsey、MBTI、16Personalities 和四体液说。 |

`/blog/630` 仍专注 16Personalities 四色，增加指向 `618` 的情境内链；`/blog/540` 仍是第四功能速查，增加指向 `612` 的压力应对入口。两篇仅做内链补充，不是本批新评级的候选。改稿保留旧发布日期，署名 `サイト編集部`，移除日文不符封面引用，不动其他语种内容或共享图片。文章模板继续输出 H1、title、description 和 `BlogPosting`，不重复加入 JSON-LD。

对照资料：[Keirsey 四气质官方说明](https://keirsey.com/temperament-overview/)、[Myers & Briggs Foundation 类型动力学说明](https://www.myersbriggs.org/unique-features-of-myers-briggs/type-dynamics-processes/)、厚生劳动省「こころの耳」的[自我照护教材](https://kokoro.mhlw.go.jp/e-learning/selfcare/)与[咨询入口](https://kokoro.mhlw.go.jp/soudan/)。引用类型模型不等于确认其能诊断压力或预测个人表现。

```csv
locale,source_url,target_url,http_status,action,reason
ja,https://mbti-aisho.com/blog/525,https://mbti-aisho.com/blog/618,301,MERGE_301,"同为 Keirsey 四气质总览；保留四组对应与沟通角度，撤下性别角色断言"
ja,https://mbti-aisho.com/blog/526,https://mbti-aisho.com/blog/618,301,MERGE_301,"同为 SJ、SP、NF、NT 的区别；按理论原文补双轴与职场、家庭场景"
ja,https://mbti-aisho.com/blog/613,https://mbti-aisho.com/blog/618,301,MERGE_301,"同为四气质总览；纠正用中间两字母划分所有组的错误"
ja,https://mbti-aisho.com/blog/615,https://mbti-aisho.com/blog/618,301,MERGE_301,"四气质查表意图相同；承接 16 型归属，区分四色、译制昵称与古典四体液"
```

源码验证：TypeScript、1,434 行审计 CSV、四篇改动稿的 Markdown 渲染与内链、Keirsey 表 16 个代码无重复和分组规则、各语言 sitemap 与 alternate、累计 15 条 301 的 CSV/Vercel/合并 ID 一致性均通过。没有发现指向本批旧路径的站内源码引用；核对同 ID 的其他语种文件存在且未标成合并。Lint 为 0 错误、21 条既有警告。日文 sitemap 从 276 降至 272；英文 21、韩/西/中/俄各 19。线上旧版 `/blog/618` 直接返回 `200` 且自指 canonical；新规则仍需 Vercel Preview 验证，未构建或部署。

下一批可处理日文 16Personalities `-A/-T`：`815` 通用定义；`760`、`781`、`787`、`795` 是 ENFJ 子簇；`776`、`792`、`807` 涉及性别化断言。这些是按标题初筛，不预定处置或目标。
