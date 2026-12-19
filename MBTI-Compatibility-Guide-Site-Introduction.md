# 24 Hours, About 1 Billion Tokens: Building the MBTI Compatibility Guide

A personality test can give you four letters in a few minutes. The harder part is figuring out what those letters might tell you about how you make decisions, work with other people, or handle disagreements. We built the [MBTI Compatibility Guide](https://mbti-aisho.com/en) to help with that next step. You can take a test, read your full results, and explore the site without signing up or paying.

In one 24-hour development sprint, we worked on the site’s interactive tools, rebuilt its content for six languages, and went through more than a thousand articles. We used about **1 billion tokens** along the way. Here’s what you’ll find on the site and where that work went.

## What you can do on the site

The site is available in English, Japanese, Korean, Spanish, Simplified Chinese, and Russian. The [English homepage](https://mbti-aisho.com/en) is a good starting point, or you can jump straight to one of the tools below.

### 1. Take a free personality test

The [free MBTI-style test](https://mbti-aisho.com/en/diagnostics) comes in three lengths:

| Version | Questions | Estimated time | What to expect |
| --- | ---: | ---: | --- |
| Basic | 93 | 10–15 minutes | A quick look at where you lean across the four dimensions. |
| Advanced | 145 | 20–25 minutes | More everyday scenarios to think through if your answers depend on the situation. |
| Complete | 200 | 30–40 minutes | A wider range of questions about how you act, take in information, and make decisions. |

You’ll see your full results as soon as you finish, with a link to a more detailed profile of your type. This is an MBTI-style self-reflection tool, not the official MBTI® assessment.

### 2. Explore all 16 personality types

The [type directory](https://mbti-aisho.com/en/types) has a detailed profile for each type, including [INFP](https://mbti-aisho.com/en/type/infp), [INTJ](https://mbti-aisho.com/en/type/intj), and [ENFP](https://mbti-aisho.com/en/type/enfp). Each profile goes beyond a list of traits. It describes the type’s dominant, auxiliary, tertiary, and inferior cognitive functions, along with common stress triggers, coping strategies, and communication habits at work.

If two types sound alike on paper, side-by-side guides compare pairs such as INFP and INFJ, INTJ and INTP, or INTJ and ENTJ. The comparisons focus on how each type tends to make decisions and relate to others, rather than just which letter is different.

### 3. Compare compatibility in dating, friendship, and at work

Someone you love working with might not be someone you’d want to date. The [interactive compatibility chart](https://mbti-aisho.com/en/compatibility) separates those settings so you can look at each pairing in the context that matters to you.

Filter the chart by type to see which pairings may click more readily and which might take more effort. Individual guides for pairings such as INFJ × ENFP and INTJ × ENFP look at where the two types might complement each other, where misunderstandings can arise, and what to try when they do.

### 4. Explore career paths by role

The [career directory](https://mbti-aisho.com/en/careers) covers dozens of roles across business, technology, the creative arts, education, healthcare, and research. Each profile describes what the work involves, which skills matter, and how different personality preferences might show up on the job. Use it to find roles worth looking into, not to rule out a career because of four letters.

### 5. Compare statistics and explore character profiles

- **[MBTI statistics](https://mbti-aisho.com/en/statistics):** Compare reported type distributions in Japan and worldwide, with charts for the four dimensions and the NT, NF, SJ, and SP groups. These figures reflect the datasets behind them; results from people who take a test aren’t necessarily representative of an entire population.
- **[Character and celebrity profiles](https://mbti-aisho.com/en/characters):** Browse suggested types for characters from *One Piece*, *Haikyu!!*, *Demon Slayer*, *My Hero Academia*, and Studio Ghibli films, as well as for K-pop artists. You can search or filter by series. These profiles are interpretations, not confirmed types.

### 6. Browse 239 articles in English

The [English blog](https://mbti-aisho.com/en/blog) has 239 articles, from introductory guides to practical pieces on workplace boundaries, difficult friendships, and how teaching roles differ by school level. Browse by tag or start with [the four MBTI dimensions](https://mbti-aisho.com/en/blog/819), [what the `-A` and `-T` suffixes mean](https://mbti-aisho.com/en/blog/815), or [how the 16 types are grouped](https://mbti-aisho.com/en/blog/818).

## Where the billion tokens went

Most of the work wasn’t about generating more articles. It was about deciding what to keep, making it easier to read, and checking that edits hadn’t broken anything across six languages.

**We took 570 articles offline.** During a review of the early question banks and older posts, we archived 95 articles in each of the six languages. That included pieces that drew unsupported links between personality and conditions such as depression, ranked types by intelligence or attractiveness, relied on stereotypes, or repeated material already covered elsewhere. We also published our [editorial policy](https://mbti-aisho.com/en/editorial-policy), [sources](https://mbti-aisho.com/en/sources), [disclaimer](https://mbti-aisho.com/en/disclaimer), and [about page](https://mbti-aisho.com/en/about) so readers can see what the site is based on and where its limits are.

**We revised more than 1,400 published articles.** Across all six languages, we cleaned up more than 1,300 instances of stiff phrasing, generic summaries, and wording that read like a literal translation. We wrote a script, `check-humanization`, that parses the Markdown and checks key details such as frontmatter, heading anchors, list counts, internal links, and statistics. That let us focus on making the prose clearer without silently changing figures or breaking links. We also fixed mismatched HTML tags and broken nested lists in older posts.

**We automated the parts that have to work in every language.** The site uses Next.js, TypeScript, and Tailwind CSS, with static generation for its pages. Instead of editing six copies of each blog cover by hand, we extract the text from the source SVGs and generate localized covers from translation files. The site also serves language-specific question banks and provides `hreflang` tags, canonical URLs, structured data, and a dynamic sitemap.

## Use MBTI to ask better questions, not to label people

A type can give you a way to talk about how you prefer to take in information or make decisions. It can’t tell you how capable someone is, what their character is like, or whether a relationship will work. If a profile helps you notice something you hadn’t considered or start a conversation you’ve been putting off, that’s more useful than any four-letter label.

Start with the [free test](https://mbti-aisho.com/en/diagnostics), [explore the 16 types](https://mbti-aisho.com/en/types), or [compare two types](https://mbti-aisho.com/en/compatibility). If you spot an awkward translation or have a topic you’d like us to cover, we’d love to hear from you.
