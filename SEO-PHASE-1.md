# SEO 止血与内容重构｜第一批

## 线上基线与索引策略

- 线上 `/types`、`/type/esfj`、`/type/esfp`、`/type/estj`、`/type/isfp`、`/type/istp` 均返回 `200`，直接响应 HTML 包含 H1、自指 canonical，无 `meta robots noindex` 或 `X-Robots-Tag`，且均已进入线上类型 sitemap。未从这些信号发现明显抓取阻断；Google 所选 canonical、上次抓取和未收录原因仍需 Search Console URL 检查。
- 线上博客 sitemap 有 1,428 条（各语种 238，含博客目录），不是实际收录数。当前仓库是 239 篇日文 Markdown，每个其他语种也是 239 篇；线上现时 sitemap 也不能证明历史 URL 总量。328 篇的历史口径待用 GSC 导出和历史列表对照，不凭数量差补跳转。
- 日文 Tier 1 保持可索引范围，保留已有编辑暂缓和相性组合规则；英文 Tier 2 提交首页、类型总览、16 型、相性矩阵，以及已审的 `/en/blog/12` 与 `/en/blog/817`。韩文、西语、简中、俄文暂列 Tier 3：保留上述 19 个已有本地化核心页；博客及其他待审扩展页返回 `200` 并声明 `noindex, follow`，不放进 sitemap 或 HTML/XML `hreflang`。分级是索引发布策略，不等于已经认定每页都是机翻。
- `/sitemap.xml` 保持为现有 sitemap index 入口，不迁移地址；其子文件拆为 `/sitemap-ja.xml`、`/sitemap-en.xml`、`/sitemap-ko.xml`、`/sitemap-es.xml`、`/sitemap-zh.xml`、`/sitemap-ru.xml`。旧主题 sitemap 与 `/api/sitemap.xml` 仍能访问并应用同一过滤策略，不再从父索引引用。

## Vercel 发布检查

1. Preview 检查 `/blog/804` 的初始响应是 `301`，`Location` 为 `/type/infj`（可为同站绝对地址），且目标一步返回 `200`、自指 canonical；同一 ID 的其他语言保持 `200`。确认 Vercel 控制台的域名和重定向规则没有叠加一跳。不批量改写数字 ID。
2. 确认 `/` 对不同 `Accept-Language`、`NEXT_LOCALE` Cookie 与访问地区直接返回日文 `200`；显式语言路径不跳转。Next.js 已禁用自动语言协商；Vercel 控制台规则需另行确认。
3. 生产检查各 sitemap 的 `<loc>` 均为最终可索引 `200`；HTML 与 XML `hreflang` 双向一致，同时含自指版本；日文可用时 `x-default` 指向该页面的日文等价版本，不统一指向首页。确认抓取 `noindex` 不被 robots.txt 阻止，短期内不反复切换索引策略。
4. 生产通过后，在 Search Console 提交现有 `/sitemap.xml`，对这六个核心页执行「测试实际网址」。记录索引状态、最后抓取时间、用户声明与 Google 所选 canonical，确认版本一致后请求重新编入索引。不要把 HTTP 或 sitemap 验收结果当成 Google 已收录。

本地生产构建与 HTTP 回归通过：3,132 个页面和 18 个不存在的路径，sitemap 共 386 个 URL（日文 289、英文 21、其余语种各 19）。使用 `python scripts/check-seo.py --base <可访问的部署地址> --require-vercel-redirects` 验收 Vercel；`next start` 本身不执行 `vercel.json`，本地 `/blog/804` 是 `200` + `noindex` 而非 `301`。当前尚未部署或核对 Vercel 控制台。

## 首批逐 URL 处置

评分是人工编辑判断，不代表搜索流量或收录概率。

| URL | 质量分（改前 → 改后） | 处置 | 理由 |
| --- | ---: | --- | --- |
| `/blog/2` | 45 → 92 | `REWRITE` | 从泛类型介绍改为沟通指南，覆盖工作反馈、朋友求助、伴侣确认意图三个场景。 |
| `/blog/804` | 34 | `MERGE_301` | 核心定义与 `/type/infj` 重叠；沟通案例并入 `/blog/2`，无来源比例和读心说法不保留。 |
| `/blog/806` | 40 → 90 | `REWRITE` | 保留独立的四字母入门意图；用会话、会议和出行场景解释选好，去掉无来源稀有率及职业断言。 |
| `/en/blog/12` | 61 → 93 | `REWRITE` | 把“是否应相信排名”与查表意图区分；补可核查来源、方法判断和沟通场景。 |
| `/en/blog/817` | 82 → 92 | `KEEP` | 保留图表解读意图，修正 ENFP 行并澄清编辑标签不是预测。 |

改稿的 H1、`<title>`、description 及 `BlogPosting`（`Article` 子类型）由现有模板读取 frontmatter 输出，使用实际站点编辑署名；日期仅在实质改稿时更新。`SEO-REDIRECTS.csv` 记录已配置的 301，`vercel.json` 显式使用 `statusCode: 301`。

## 日文核心页

`/types` 的前部提供五篇类型指南的直接内链，并保留 16 型目录；删除没有可靠样本口径的百分比徽章。各详情页保留已有核心特征、优势与挑战及角色举例（非官方定型），并补上：

| 类型 | 实际场景 | 易混类型 |
| --- | --- | --- |
| ESFJ | 恋爱中的照顾与确认、新人交接与团队协调 | ISFJ、ESTJ |
| ESFP | 处理约会临时取消、在工作现场示范与复盘 | ENFP、ESTP |
| ESTJ | 分担家务、团队的交付条件 | ENTJ、ISTJ |
| ISFP | 两人的选择与表达个人偏好、职场反馈与修改 | INFP、ISTP |
| ISTP | 一个人想解决问题、另一个希望先被理解；职场排查 | ESTP、INTP |

入口优先级：保留首页导航和类型网格 → `/types` 的前部导览 → 类型页的相关比较及返回总览链接；保留相性矩阵、角色页和相关稿的语境内链接。Google 当前索引判断待补 GSC 数据，角色出处和余下文章的人工重构需分批核验。
