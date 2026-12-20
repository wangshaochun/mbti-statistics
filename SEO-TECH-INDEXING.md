# 技术索引治理｜重定向静态生成与抓取路径

本记录处理两个技术项；与内容批次分开登记，均未执行构建或部署。

## 1. 合并源页面排除静态生成

`src/pages/blog/[id].tsx` 的 `getStaticPaths` 现在按语种过滤 `isMergedBlogPost(id, activeLocale)`，`getStaticProps` 对同语合并源也返回 `notFound`。因此 18 个日文合并源及 `/en/blog/8` 不再生成静态 HTML；现有 `vercel.json` 的 19 条 `301` 不再依赖“静态文件存在时由 Vercel 规则覆盖”的假设。未改动任何 301 目标、CSV 或合并 ID 集合。

本地 `next start` 不执行 `vercel.json`，合并源在本地会返回 `404`，不再以 `200` 页存在；`scripts/check-seo.py` 已区分本地 `redirect-source-local` 与 Vercel Preview 必须出现的一步 `301`，后者仍需 `--base <Preview URL> --require-vercel-redirects` 验收。当前未运行构建，未声称边缘规则已实测。

## 2. 减少 noindex 目标的抓取路径

新增 `src/components/CrawlSafeLink.tsx` 与 `isIndexableHref`：

- 对已知可索引的内部路径继续输出服务端 `<Link>` 的 `<a href>`；
- 对 noindex、编辑暂缓、合并源或 pair 级 noindex 的内部路径输出 `<button>`，由客户端路由保持读者可点击，但不把目标暴露成可抓取 `<a>`；
- Header 的导航、语言菜单和主要页面/组件、MarkdownRenderer、Footer、博客目录/文章模板等统一使用该规则；
- `isIndexablePath` 同时补上 pair 路由的精确判断：日文仅 canonical 的已发布 authored pair 可索引，非 authored、反向地址与非日文 pair 仍为 noindex/规范化范围。

**未采用** blanket `robots.txt Disallow` 或 `410`：既有交接规则要求暂缓页保持 `200` + `noindex,follow` 且不通过 robots 禁止抓取；robots 屏蔽会阻止 Google 读取 `noindex`，已索引 URL 可能残留为无摘要结果。现在做的是不让可索引页面向 noindex 目标输出抓取链接，减少发现路径；若未来要彻底阻止已知 URL 再抓取，应在 GSC 确认已退出索引后按页面价值评估 `410`，或按用户后续明确指示逐段收紧 robots。

源码级验证脚本断言：28 个文章模板、六语首页/`/types`/全部 16 个类型页/`/compatibility` 的渲染 HTML 中没有指向非可索引路径的 `<a href>`；浏览目录中的 noindex 文章改为按钮；合并源不在 `getStaticPaths` 输出；sitemap 与 alternates 不变（日文 269、英语 21、其余各 19）。这不是线上抓取日志或 GSC 结果。
