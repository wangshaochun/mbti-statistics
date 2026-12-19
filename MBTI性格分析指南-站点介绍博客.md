# 耗时 24 小时、消耗 10 亿 Token 打磨的新站点：MBTI 性格分析与匹配指南

最近，我们完成了 **[MBTI 性格匹配指南（mbti-aisho.com/zh）](https://mbti-aisho.com/zh)** 的开发、多语言本地化与全量内容重构。

市面上和 MBTI 相关的网站不少，但大多存在两个痛点：要么只有测完就走、甚至还要付费解锁报告的测试页；要么堆满了流水线生成的刻板印象和营销软文。我们想做一个**无需注册、完全免费、内容经过严格校验与润色**的 MBTI 资料库与工具站。

为了在极短时间内完成从多语言架构、交互组件到上千篇长文内容的清洗与润色，整个项目在 24 小时的高强度迭代中累计消耗了约 **10 亿 Token**。这篇文章来聊聊这个站点里到底有什么，以及我们在背后做了哪些工作。

---

## 一、 这个网站有哪些核心内容？

中文站入口：**[https://mbti-aisho.com/zh](https://mbti-aisho.com/zh)**（同时支持日、英、韩、西、俄共 6 种语言无缝切换）。

全站围绕“自我认知、人际匹配、职业选择、数据参考”四个维度，拆分为以下核心模块：

### 1. 三档免费 MBTI 在线测试（无需注册、无付费墙）
地址：[`/zh/diagnostics`](https://mbti-aisho.com/zh/diagnostics)

很多人做 MBTI 测试时都有不同的时间预算。我们在测试工具里提供了三个梯度的题库：
- **基础版（93 题）**：约 10–15 分钟，适合初次测试、快速定位四个维度的倾向。
- **进阶版（145 题）**：约 20–25 分钟，通过更细分的日常情境题减少摇摆误差。
- **完整版（200 题）**：约 30–40 分钟，从多角度拆解行为习惯与判断偏好。

测完即可直接查看完整分析结果，支持一键保存结果图片或直接跳转到对应人格的深度档案。

### 2. 16 型人格深度档案与认知功能解析
地址：[`/zh/types`](https://mbti-aisho.com/zh/types)

每个类型（如 [INFP](https://mbti-aisho.com/zh/type/infp)、[INTJ](https://mbti-aisho.com/zh/type/intj)、[ENFP](https://mbti-aisho.com/zh/type/enfp) 等）都有独立的详尽档案页，不止列出表面的性格标签，还包含：
- **认知功能栈拆解**：主导（Dominant）、辅助（Auxiliary）、第三（Tertiary）与劣势功能（Inferior）的具体表现。
- **压力信号与自我调节**：破防诱因、压力下的反常表现、推荐应对方式与避坑建议。
- **沟通与团队角色**：职场协作盲区、领导风格以及给身边人的相处建议。
- **易混淆类型 1v1 对比**：针对 `INFP vs INFJ`、`INTJ vs INTP`、`INTJ vs ENTJ` 等常被搞混的组合，提供认知功能、决策方式与关系风格的逐项对比。

### 3. 恋爱 · 友情 · 职场三维匹配矩阵
地址：[`/zh/compatibility`](https://mbti-aisho.com/zh/compatibility)

“合不合适”在不同关系里标准完全不同。我们将 16 型人格的配对拆分为**恋爱、友情、职场**三个独立场景：
- 交互式匹配矩阵，一键筛选某个人格的“绝佳匹配”“良好匹配”与“需要磨合”组合。
- 热门CP/搭档独立拆解页（如 `INFJ × ENFP`、`INTJ × ENFP` 等），分析双方的认知功能动态、优势互补点、常见摩擦源以及具体的相处建议。

### 4. 职业适配库与行业路径分析
地址：[`/zh/careers`](https://mbti-aisho.com/zh/careers)

覆盖商业管理、IT 技术、创意艺术、教育支援、医疗护理、研究分析等领域的数十种具体职业：
- 查看每种职业最契合与较契合的 MBTI 类型。
- 独立职业详情页：拆解核心技能要求、不同性格在岗位上的优势与注意点，以及职业发展路径参考。

### 5. 日本与全球人口占比统计、动漫/名人角色库
- **统计与占比**（[`/zh/statistics`](https://mbti-aisho.com/zh/statistics)）：对比日本与全球的 MBTI 人口分布差异（例如为什么 INFP 和 ENFP 在东亚年轻群体测试中占比居高不下），并用可视化图表展示四个字母维度与四大族群（NT/NF/SJ/SP）的分布比例。
- **角色 MBTI 分析**（[`/zh/characters`](https://mbti-aisho.com/zh/characters)）：收录《海贼王》《排球少年》《鬼灭之刃》《我的英雄学院》、吉卜力动画及 K-POP 艺人等代表性角色的性格拆解，支持按作品筛选和搜索。

### 6. 239 篇专题博客专栏
地址：[`/zh/blog`](https://mbti-aisho.com/zh/blog)

涵盖从基础入门（如 [《MBTI 四个维度 E/I、S/N、T/F、J/P 详解》](https://mbti-aisho.com/zh/blog/819)、[《-A 与 -T 后缀的区别》](https://mbti-aisho.com/zh/blog/815)、[《四大族群 NT/NF/SJ/SP 全解析》](https://mbti-aisho.com/zh/blog/818)）到具体人际场景（如职场边界感、“假朋友/Frenemy”应对、不同学段教师适配类型等）的深度文章，支持按标签分类检索。

---

## 二、 10 亿 Token 花在了哪里？

很多用 AI 辅助开发的站点容易沦为“批量生成的内容农场”。我们在这次开发里消耗的 10 亿 Token，绝大部分并不在于“无中生有地水字数”，而是花在了**内容审计、去 AI 腔重写、结构校验与多语言工程化**上：

1. **全站内容审计与低质文章剔除（E-E-A-T 改造）**
   我们对早期题库与历史稿件做了全量排查，直接下架并归档了 **95 篇 × 6 语种（共 570 篇）** 存在质量或伦理风险的文章——包括将性格与抑郁症等心理疾病强行挂钩的内容、带有偏见的“智商/颜值/腹黑排行榜”、脱离理论依据的刻板印象，以及同质化严重的重复词条。同时新增了 [关于本站](https://mbti-aisho.com/zh/about)、[编辑方针](https://mbti-aisho.com/zh/editorial-policy)、[数据与出处](https://mbti-aisho.com/zh/sources)、[免责声明](https://mbti-aisho.com/zh/disclaimer) 等透明化说明页。

2. **近 2,000 篇多语言文档的“去 AI 味”精修（Humanization）**
   针对保留及新增的 6 语种共 1,400+ 篇在线博客，我们设计了严格的改写与校验流水线：
   - 清理全站 1,300+ 处生硬的机器总结标签与翻译腔套话（如“总而言之”“不仅……更是……”“至关重要”等空洞修饰）。
   - 编写自动化 AST 与正则校验脚本（`check-humanization`），强制锁死每篇文章的 Frontmatter、各级标题锚点、列表项数量、内链地址与统计数字，在**不篡改任何事实与数据边界**的前提下，将正文改写得自然、平实、易读。
   - 修复了多语种历史文档中隐藏的 HTML 标签闭合错位、嵌套列表异常等问题。

3. **多语言 SVG 封面与题库自动化工程**
   - 站点基于 **Next.js 14 + TypeScript + Tailwind CSS** 构建，采用静态生成（SSG）保证秒开体验。
   - 博客配图并非静态死图，而是通过脚本自动提取 SVG 文本节点，结合多语言词表批量生成对应语种的本地化矢量封面（`public/images/zh/blog-{id}.svg`）。
   - 全站完善了多语言 `hreflang`、Canonical URL、结构化数据（JSON-LD）与动态 Sitemap。

---

## 三、 写在最后：把 MBTI 当作理解差异的工具，而非束缚人的标签

在打磨内容的过程中，我们在全站各处都加上了一条温和的提示：**MBTI 反映的是你获取信息与做决定时的偏好倾向，而不是对能力、智商或人品的盖章定论。**

无论你是想花 10 分钟重测一次自己的类型，还是想查查自己和伴侣、同事在沟通方式上为什么总不在一个频道，欢迎访问中文站体验：

- **中文站首页**：[https://mbti-aisho.com/zh](https://mbti-aisho.com/zh)
- **免费在线测试**：[https://mbti-aisho.com/zh/diagnostics](https://mbti-aisho.com/zh/diagnostics)
- **16 型人格档案**：[https://mbti-aisho.com/zh/types](https://mbti-aisho.com/zh/types)
- **性格匹配矩阵**：[https://mbti-aisho.com/zh/compatibility](https://mbti-aisho.com/zh/compatibility)

如果你在浏览过程中发现任何翻译瑕疵或有想看的专题，欢迎随时反馈！
