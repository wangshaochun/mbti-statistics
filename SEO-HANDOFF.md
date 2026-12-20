# mbti-aisho.com SEO 交接｜日文七批及非日文相性批已落地

## 新会话提示词

复制下面这段到新会话即可，不用重新贴整份原始需求：

```text
先读仓库根目录的 SEO-HANDOFF.md 并用 git status 核对工作区。日文七批和非日文第一批（相性查表/排名解读）已落地，不重做旧批次。其他语言继续按主题读完整正文、逐 URL 打分与定案、修改源码、登记实际 301 并做源码级验证；在全部批次完成前不运行 npm run build。不覆盖未提交改动、不批量改 URL、不擅自部署或提交 Git。用中文汇报，各语种正文用自然的当地表达；每批都附固定字段的 301 CSV，没有新增就只写表头。
```

## 项目与边界

- 站点 `https://mbti-aisho.com/`；工作区 `D:\git\mbti-statistics`；Next.js 14 Pages Router，直接部署到 Vercel。不要把 Nginx 或 Cloudflare 示例当作本项目部署配置。
- 用户报告 200+ 日文 URL 未被 Google 收录，包括数字 ID、语义 slug 和核心页；约 328 篇是用户提供的历史口径，第一批查到仓库各语种有 239 篇 Markdown。不同口径不能直接相减为缺失 URL，更不能据此补 301。暂未取得 GSC 的查询、Google 所选 canonical、抓取记录或外链数据。
- 不执行 `npm run build`，直到全部批次完成。当前只做源码级检查；不部署、不提交、不重置既有工作树。尤其保留与本任务无关的 `dofollow-16站发布方案.md` 改动。
- 日文七批和非日文相性批均已落地到源码；未核验最新部署，不要把源码级验收当成线上已生效。

## 当前进度

| 阶段 | 已在工作树落地 | 记录 |
| --- | --- | --- |
| 1 | 抢救日文 `/types`、`/type/esfj`、`/type/esfp`、`/type/estj`、`/type/isfp`、`/type/istp`；补类型要点、优缺点、恋爱/职场、易混类型和相关内链，保留标注为非官方分析的角色例子。按语言拆 sitemap 并关闭自动语言协商；审首批文章。 | [SEO-PHASE-1.md](SEO-PHASE-1.md) |
| 2 | 日文类型比例、稀有性与统计口径；将同意图原稿合并，暂缓弱稿，明确样本和分母限制。 | [SEO-PHASE-2.md](SEO-PHASE-2.md) |
| 3 | 日文 S/N 与 Fe/Fi：把定义、区别和具体应用按意图区分，合并重复入门稿。 | [SEO-PHASE-3.md](SEO-PHASE-3.md) |
| 4 | 日文八功能总览、主辅功能读法、感知/判断功能比较、第四功能；修正日文 INTP 第三功能类别为 S、第四功能为 Fe，日文卡片不固定第三功能的内外向。 | [SEO-PHASE-4.md](SEO-PHASE-4.md) |
| 5 | 日文 ENFP、INFP 译制昵称去重；保留 INFP 成长独立入口、四色总览和 SP/NF 专题；重写履历书和边界沟通稿。12 个 URL：8 重写、3 合并、1 暂缓。 | [SEO-PHASE-5.md](SEO-PHASE-5.md) |
| 6 | 用 `/blog/618` 统一承接四气质总览，与四色区分；`/blog/612` 保留压力应对意图，改为具体场景与公共资源。6 个 URL：2 重写、4 合并。 | [SEO-PHASE-6.md](SEO-PHASE-6.md) |
| 7 | `/blog/815` 负责 16Personalities 的 Identity 定义；`/blog/781` 承接 ENFJ-A、ENFJ-T；三篇原性别化标题原址改为结果读法。8 个 URL：5 重写、3 合并。 | [SEO-PHASE-7.md](SEO-PHASE-7.md) |
| 非日文 1 | 英、韩、西、简中、俄的排名解读、16 型查表和旧图表。15 个 URL：8 重写、2 保留小修、4 暂缓并补说明、1 英语合并。不扩大 Tier 3 索引范围。 | [SEO-MULTILINGUAL-COMPATIBILITY.md](SEO-MULTILINGUAL-COMPATIBILITY.md) |
| 非日文 2 | 英、韩、西、简中、俄的比例与稀有性。10 个 URL：5 个 `/blog/13` 重写为样本/分母核对指南；5 个 `/blog/699` 撤下旧排名与未经证实断言，保留 `noindex` 更正页。 | [SEO-MULTILINGUAL-RARITY.md](SEO-MULTILINGUAL-RARITY.md) |
| 技术 | 合并源排除 `getStaticPaths`/`getStaticProps` 静态输出；可索引页面不再以 `<a href>` 指向 noindex 目标，改用按钮保留读者跳转。 | [SEO-TECH-INDEXING.md](SEO-TECH-INDEXING.md) |

- 以各阶段记录和当前源码为准。[SEO-AUDIT.md](SEO-AUDIT.md) 首部注明正文多为较早的历史基线；其中旧的语言协商、sitemap 数量等不能当成现行设置。[SEO-URL-INVENTORY.csv](SEO-URL-INVENTORY.csv) 是第一批 HTTP 快照，不是当前批验收；不要提前重刷。
- `/sitemap.xml` 保留为父索引，不迁移至新地址，子文件为 `/sitemap-{ja,en,ko,es,zh,ru}.xml`。日语 `/` 为 Tier 1；英语 `/en` 为 Tier 2，提交 19 个核心页（首页、`/types`、16 个 `/type/*`、`/compatibility`）及 `/en/blog/12`、`/en/blog/817`；韩 `/ko`、西 `/es`、简中 `/zh`、俄 `/ru` 为 Tier 3，各保留 19 个已本地化的核心页。其余暂缓页一般保持 `200` + `noindex, follow`，不进 sitemap 或 `hreflang`，也不通过 robots.txt 禁止抓取。日文编辑暂缓 ID：`591`、`658`、`805`、`811`；另有既有跨语言索引规则，勿误覆盖。
- 校验规范页返回 `200`、自指 canonical、HTML 直出核心内容及内链；只有同意图且可索引的语言版本才互惠 `hreflang`，日文等价页可用时 `x-default` 指向它，不统一指向首页。核对 HTML/XML 一致、简中 `zh-CN` 及显式语种路径不跳转；Next.js 已关闭自动语言检测，Vercel 控制台不可额外配置按 IP、浏览器偏好或 Cookie 的强制跳转。
- [SEO-REDIRECTS.csv](SEO-REDIRECTS.csv) 与 `vercel.json` 累计 18 条日文 301（以下源路径均在 `/blog/`）：`804 → /type/infj`、`699 → /blog/13`、`736 → /type/infj`、`810 → /blog/693`、`528 → /blog/709`、`529 → /blog/662`、`691 → /blog/709`、`510 → /blog/533`、`756 → /blog/808`、`757 → /blog/667`、`779 → /blog/667`、`525 → /blog/618`、`526 → /blog/618`、`613 → /blog/618`、`615 → /blog/618`、`760 → /blog/781`、`787 → /blog/781`、`795 → /blog/781`；源码已检查无链无环。非日文第一批另增 1 条英语 301：`/en/blog/8 → /en/blog/817`；累计 19 条。共享索引策略在 `src/lib/indexing.ts`，`mergedBlogIdsByLocale` 通过 `isMergedBlogPost` 按语种用于目录、推荐、索引/alternate 排除；技术批已将合并源从 `getStaticPaths` 排除，避免静态 HTML 遮蔽 redirect。可索引页面的内部链接通过 `CrawlSafeLink` 避免指向 noindex 目标；暂缓页仍为 `200` + `noindex,follow`，未用 robots 屏蔽，也未为清空抓取记录而批量 410。
- 最新源码验证：博客审计 CSV 重新生成并通过 `--check`（1,434 条）；TypeScript 通过；lint 为 0 错误、21 条既有 Fast Refresh 警告；`git diff --check` 通过；`node scripts/check-compatibility-editorial.cjs` 通过（28 篇文章模板、六语首页/`/types`/16 类型页/`/compatibility`、目录与 sitemap、19 条 redirect、可索引提交页面无指向 noindex 目标的 `<a href>`、合并源不在静态生成路径）。`check-pair-journey.cjs` 仍有旧 sitemap 数量断言（66 vs 当前 16），属于历史脚本陈旧断言，未作为本批验收。尚未验证新增/全部 301 的 Vercel Preview 或生产边缘行为，Google 收录也未验证。

## 编辑与处置规则（后续每批沿用）

| 0–100 分项 | 满分 | 评估维度 |
| --- | ---: | --- |
| 搜索意图与差异化 | 25 | 标题与正文兑现同一任务；与站内同主题页面有清晰分工 |
| 内容深度与例子 | 20 | 有具体场景、可执行建议或可复核解释，不只改写常识 |
| 本土化 | 15 | 原生术语、自然表达、适配当地语境，不把中文网梗包装成当地共识 |
| 事实准确性与可信度 | 15 | 来源可核对，区分框架和证据范围，避免虚构作者资历与统计 |
| 结构和渲染 | 10 | H1 明确，开头直答、层次清楚，无裸露 Markdown |
| 内链 | 10 | 锚文本自然，目标存在且直达，对读者有下一步价值 |
| 元数据 | 5 | title、description 和 Article 系结构化数据准确，不夸大结论 |

- 每个复核 URL 给出原稿分、有改稿时给出改后分，并选一个动作：`KEEP`（保留 URL，小修）、`REWRITE`（同 URL 重写）、`MERGE_301`（确认同意图并合并至最终目标）、`NOINDEX`（保留且可抓取，`200` + `noindex, follow`，移出 sitemap 和 hreflang）、`REMOVE_410`（确定无保留或同意图承接价值，返回 `410 Gone` 并移出 sitemap）。编辑评分不代表收录概率，不机械按分数合并；重大事实错误优先处理。
- 先读完整正文、封面/图注和内部链接，不能只看标题或机器相似度。独立意图不硬并，数字 ID 与既有 slug 不因风格重命名。输入优选 UTF-8 CSV：`url,title,summary,locale,published_date`，附正文、GSC 查询/点击/展现、外链或历史 URL 可提高去留判断；没有数据时标明未验证，不虚构搜索量或流量。
- 重写保留发布日期；实质改稿本轮用 `updatedDate: '2026-12-19'`，署名 `サイト編集部`，不编造人物、资历和体验。H1 有主词，正文开头 100 字直接回答，通常补 2–3 个具体场景及 2–3 条自然的现有内链；可选 `/type/*`、`/compatibility`、`/diagnostics`，不硬塞。模板读取 frontmatter 生成 H1、title、description 和唯一 `BlogPosting`（`Article` 子类型），不用重复输出 JSON-LD。日文比例必须交代来源、样本和统计口径，不编造小数点后两位。英文术语如 `Explorers` 或 `SP` 必须注明所属框架，不用 `Yellow Group` 生译。
- 每批汇报附标准 301 CSV 代码块，只列本批发生的合并/路径变更，无新增时只写表头。不记录 `NOINDEX` 或 `410` 为 301。不链式跳转、不循环、不把不相干的内容指向首页；目标必须同意图且部署后直接 `200`、可索引、自指 canonical。全量累计表更新 `SEO-REDIRECTS.csv`；Vercel 配置在 `vercel.json` 的 `redirects` 里用 `source`、`destination`、`statusCode: 301`，不要用 `permanent: true`（会得到 `308`）。还要同步 `mergedBlogIdsByLocale` 的对应语言和站内指向源页的链接。例：`{"source":"/blog/510","destination":"/blog/533","statusCode":301}` 为既有规则，不是第五批新增。

```csv
locale,source_url,target_url,http_status,action,reason
```

## 后续：全站回归与收录跟踪

日文第七批已收尾，本轮不重开日文批次。其他语言相性批之后，可优先审读非日文比例与稀有性（候选 `/blog/13`、`/blog/699` 在各非日文语言下的版本）；先确认每一版正文与出处，再定案，不按同 ID 推导。若候选目标仍不可索引，不配置 301。机器预筛不是收录数据，也不是必须重写的清单。

### 实施顺序与验收

1. 后续如开新批次，先复核状态、完整正文、封面和现有内链，逐 URL 定案。日文改稿不联动其他语种；若新增 301，更新 `vercel.json`、`SEO-REDIRECTS.csv`、`src/lib/indexing.ts`，检查原始路径不再出现在索引输出或读者内链；`NOINDEX` 走日文编辑暂缓集。检查旧 SVG 是否残留删掉的比例、称号或框架误述。
2. 按批次新增阶段记录并更新 `SEO-AUDIT.md` 的阶段索引、`SEO-KEYWORD-MAP.csv` 和 `scripts/audit-blog.mjs` 的人工处置；通过审计脚本生成 `SEO-BLOG-AUDIT.csv`，不要只改生成物。
3. 每批源码验证可运行下列命令，不运行构建：

   ```sh
   node scripts/audit-blog.mjs --date 2026-12-19 --write
   node scripts/audit-blog.mjs --date 2026-12-19 --check
   node node_modules/typescript/bin/tsc --noEmit --incremental false -p tsconfig.next.json
   npm run lint
   git --no-pager diff --check
   ```

   用站点实际 Markdown 管线验证正文不出现裸露 `**`／`##`、标题层级及内部链接有效；特别检查日文标点边的 `**` 是否真的渲染。检查 CSV/Vercel/合并 ID 全量一致、无链无环、目标不在 `noindex`；核对源码级 sitemap 和 alternates。若以 `ts.transpileModule` 做源码测试，显式用 ES2022，默认降级目标可能让 `Map` 迭代失效并造成假阴性。汇报实际跑过的结果，附本批 301 CSV（没有新增时表头也要有）。
4. **所有批次完成后**再执行 `npm run build`、更新 `SEO-URL-INVENTORY.csv`、跑 HTTP/结构回归。本地 `next start` 不应用 `vercel.json`，不能证明边缘 301；有可访问的 Vercel Preview 后用 `python scripts/check-seo.py --base <Preview URL> --require-vercel-redirects` 验证一步 `301`、最终 `200`、canonical 及同 ID 的其他语言未误跳，再安排生产检查。上线后提交既有 `/sitemap.xml`；GSC 对 6 个核心 URL 查抓取时间、声明/所选 canonical 与索引原因，确认信号后请求重抓；分语种看搜索查询和着陆页，再排后续主题，不把 sitemap 提交当作已收录。
