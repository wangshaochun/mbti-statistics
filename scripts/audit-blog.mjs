#!/usr/bin/env node
// From the repo root: node scripts/audit-blog.mjs --date 2026-12-19 --write
// Use --check instead of --write to compare with the committed CSV, or omit both for stdout.
// This is a source-only audit. Link, claim, heading and keyword checks are proxies, not a crawl,
// keyword research, factual validation, or an automated indexation recommendation.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const root = fileURLToPath(new URL('../', import.meta.url));
const blog = 'src/content/blog';
const locales = ['ja', 'en', 'ko', 'es', 'zh', 'ru']; // Mirrors src/i18n/config.ts.
const site = 'https://mbti-aisho.com';
const report = path.join(root, 'SEO-BLOG-AUDIT.csv');
const [dateOption, date, mode, ...extra] = process.argv.slice(2);
const isDate = (value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
if (dateOption !== '--date' || !isDate(date) || ![undefined, '--write', '--check'].includes(mode) || extra.length) {
  console.error('Usage: node scripts/audit-blog.mjs --date YYYY-MM-DD [--write|--check]');
  process.exit(2);
}

// Hand-reviewed issues or targeted edits. These grades are editorial dispositions for those
// issues only, not a factual pass or a full review of the article/translation.
const manual = new Map([
  ['8', ['D', 'Image-led stub. Noindex; kept accessible and linked to the fuller chart at /blog/817.']],
  ['ja/656', ['REWRITE', 'Restored the high-traffic URL reported by the owner; verified a 2.7% INTP example in the German sample and removed the unsupported four-type claim.']],
  ['ja/666', ['REWRITE', 'Restored the high-traffic URL reported by the owner; replaced the unsupported fixed INFJ share with two documented sample results.']],
  ['756', ['metadata-repaired', 'Localized metadata now emphasizes growth and communication; nickname-intent overlap with /blog/808 still merits review.']],
  ['en/808', ['overlap-review', 'Both 808 and 756 discuss the little butterfly nickname; 756 metadata now emphasizes growth and communication.']],
  ['ja/525', ['MERGE_301', 'Keirsey four-temperament overview consolidated into /blog/618; did not retain gender-role claims.']],
  ['ja/526', ['MERGE_301', 'Same four-temperament comparison; work and relationship examples adapted into /blog/618.']],
  ['ja/612', ['REWRITE', 'Retained the stress-response question and replaced type-based predictions with concrete situation checks and public resources.']],
  ['ja/613', ['MERGE_301', 'Same four-temperament lookup; /blog/618 corrects which letters identify each group.']],
  ['ja/615', ['MERGE_301', 'Four-temperament and 16-code lookup consolidated into /blog/618; did not retain borrowed nicknames or a humoral origin claim.']],
  ['ja/618', ['REWRITE', 'Keirsey reference with all 16 codes and both axes; distinguished from MBTI and the 16Personalities colors.']],
  ['ja/591', ['NOINDEX', 'Kept the historical creative palette with a correction; no equivalence to the four-color 16Personalities map.']],
  ['ja/630', ['REWRITE', 'Four-color lookup for 16Personalities, distinguished from official MBTI and Keirsey.']],
  ['ja/667', ['REWRITE', 'One ENFP nickname guide for both Japanese wordings; retained concrete examples without typing people by the label.']],
  ['ja/707', ['REWRITE', 'Japanese resume and interview examples replace type labels with actual behavior; cites the MBTI ethics code.']],
  ['ja/708', ['REWRITE', 'Work, friends and family scripts for setting limits without attributing the behavior to a type.']],
  ['ja/711', ['REWRITE', 'Focused comparison of the four yellow 16Personalities Explorers; corrected labels and retired aptitude claims.']],
  ['ja/713', ['REWRITE', 'Focused comparison of the four green 16Personalities Diplomats; distinguishes their grouping from MBTI type dynamics.']],
  ['ja/720', ['REWRITE', 'Three exercises on values, small tests and communication replace generic INFP growth advice.']],
  ['ja/756', ['MERGE_301', 'The body primarily answers the butterfly nickname, now at /blog/808; adapted growth material went to /blog/720.']],
  ['ja/757', ['MERGE_301', 'Same ENFP puppy nickname as /blog/667; adapted social and project examples in the survivor.']],
  ['ja/779', ['MERGE_301', 'Alternate ENFP puppy wording now explained on /blog/667; did not carry over universal claims.']],
  ['ja/808', ['REWRITE', 'INFP butterfly wording clarified as a metaphor, not an MBTI designation; contrasted with the two source lists.']],
  ['776', ['targeted-correction', 'Separated 16Personalities -A/-T from MBTI T/F; remaining type descriptions not fact-checked.']],
  ['ja/760', ['MERGE_301', 'ENFJ-T profile consolidated into the comparison at /blog/781; adapted feedback and workload examples.']],
  ['ja/776', ['REWRITE', 'Explained the ESFJ-A suffix and replaced gendered personality claims with examples of assigning and sharing tasks.']],
  ['ja/781', ['REWRITE', 'Compared ENFJ-A and ENFJ-T in dedicated sections and replaced leadership predictions with three practical conversations.']],
  ['ja/787', ['MERGE_301', 'Same ENFJ-A profile intent now covered at /blog/781; did not carry over EQ or leadership claims.']],
  ['ja/792', ['REWRITE', 'Explained ENFP-T without gender or mood predictions, with examples about choosing a project and clarifying a message.']],
  ['ja/795', ['MERGE_301', 'Same ENFJ-A profile as 787; /blog/781 retains the suffix explanation and adapts the task-sharing example.']],
  ['ja/807', ['REWRITE', 'Distinguished ISFP Adventurer from the Explorers role; replaced gender and talent claims with examples of feedback and time alone.']],
  ['ja/815', ['REWRITE', 'Explained the Identity scale versus Thinking and how to read changed results; removed the unsourced typing quiz and compatibility predictions.']],
  ['805', ['targeted-correction', 'Removed contradictory prevalence figures and distinguished denominators; remaining type descriptions not fact-checked.']],
  ['811', ['targeted-correction', 'Removed unsupported prevalence, biological and mental-health risk claims; remaining type descriptions not fact-checked.']],
  ['ja/510', ['MERGE_301', 'Eight-function lookup merged into /blog/533; inaccurate function placement was not carried over.']],
  ['ja/533', ['REWRITE', 'Eight-function quick reference with dominant and auxiliary placements, three examples and source attribution.']],
  ['ja/534', ['REWRITE', 'Distinguished derivation of the top two functions from test results and tertiary direction.']],
  ['ja/535', ['REWRITE', 'Compared the four perception functions and corrected ISFP auxiliary placement.']],
  ['ja/536', ['REWRITE', 'Compared the four judgment functions rather than promising all eight.']],
  ['ja/540', ['REWRITE', 'Replaced unsupported rapid training claims with a 16-type lookup and non-diagnostic examples.']],
  ['ja/528', ['MERGE_301', 'Fi primer overlaps /blog/709; useful nuance about respecting others was carried over.']],
  ['ja/529', ['MERGE_301', 'Fe primer overlaps /blog/662; feedback example was adapted in the survivor.']],
  ['ja/662', ['REWRITE', 'Direct Fe primer with examples of shared values, type placements, and sources.']],
  ['ja/691', ['MERGE_301', 'Fi primer merged into /blog/709, which distinguishes Feeling from Sensing and corrects placements.']],
  ['ja/693', ['REWRITE', 'S/N preference comparison using three concrete cases, not a typing test.']],
  ['ja/706', ['REWRITE', 'Fe/Fi comparison focused on different reasons for the same behavior.']],
  ['ja/709', ['REWRITE', 'Direct Fi primer with three cases, type placements, and sources.']],
  ['ja/810', ['MERGE_301', 'S/N comparison merged into /blog/693, including two adapted examples.']],
  ['ja/819', ['KEEP', 'Separate four-preference overview; clarified grouping and removed single-behavior typing prompts.']],
  ['ja/13', ['REWRITE', 'Combined general distribution questions into one source-reading guide with sampling and denominator examples.']],
  ['ja/658', ['NOINDEX', 'Withdrawn unsupported claims about female type rankings; kept the correction page accessible.']],
  ['ja/699', ['MERGE_301', 'General rarity and distribution questions are answered in /blog/13; unsupported worldwide ranking was not carried over.']],
  ['ja/736', ['MERGE_301', 'INFJ profile overlaps /type/infj, which now addresses the rarity question with caveats.']],
  ['ja/805', ['NOINDEX', 'Withdrawn unsourced claims about famous INFP men, dating and work. Awaiting a comparable prevalence dataset.']],
  ['ja/811', ['NOINDEX', 'Withdrawn unsourced ability and career claims. Awaiting a comparable prevalence dataset.']],
  ['ja/2', ['REWRITE', 'Separated communication advice from the general INFJ profile; replaced unsourced claims with three practical conversations.']],
  ['ja/804', ['MERGE_301', 'General INFJ definition redirects to /type/infj on Vercel; useful communication ideas retained in /blog/2.']],
  ['ja/806', ['REWRITE', 'Focused on interpreting the four letters, with three scenarios and no unsourced rarity claims.']],
  ['en/8', ['MERGE_301', 'Old image-led chart intent is covered by the English HTML chart at /en/blog/817; the old legend was not carried over.']],
  ['en/12', ['KEEP', 'Retained the indexable ranking-method guide; added chores and work-feedback examples.']],
  ['en/817', ['KEEP', 'Retained the indexable 16-type chart and clarified the role labels and editorial columns.']],
  ...['ko', 'es', 'zh', 'ru'].flatMap((locale) => [
    [`${locale}/8`, ['NOINDEX', 'Replaced the old image with a correction and a link to the same-language HTML chart; the latter is not indexable.']],
    [`${locale}/12`, ['REWRITE', 'Ranking methodology, a fictional score example and concrete conversations; existing Tier 3 noindex retained.']],
    [`${locale}/817`, ['REWRITE', 'Sixteen profile rows retained with editorial scope, omitted cases and conversation prompts; existing Tier 3 noindex retained.']],
  ]),
  ['ja/12', ['targeted-improvement', 'Practical limits guide: direct Foundation citation, fictional scheduling example and links to chart and methodology.']],
  ['ja/817', ['targeted-improvement', 'Chart hub: clarified table provenance, cited Foundation and linked to practical limits guide.']],
  ['en/13', ['REWRITE', 'Replaced the Japan-ranking promise with a sample, instrument and denominator checklist; local figures remain explicitly labeled as references.']],
  ['en/699', ['NOINDEX', 'Withdrew the unverified global rarity ranking, percentages, graphic and cultural/gender/occupation claims; kept a short correction page noindex.']],
  ...['ko', 'es', 'zh', 'ru'].flatMap((locale) => [
    [`${locale}/13`, ['REWRITE', 'Localized source-checking guide with worked denominator example; existing Tier 3 noindex retained and local reference figures labeled.']],
    [`${locale}/699`, ['NOINDEX', 'Withdrew the unsourced 16-type rarity ranking, percentages, graphic and unverified claims; kept an accessible correction page noindex.']],
  ]),
  ['infp-daily-life', ['B', 'Replaced a missing related article URL with the INFP profile. Article and source claims still need manual review.']],
  ['zh/757', ['merge-review', 'Identical title and manually observed nicknaming-intent overlap with /zh/blog/779; choose survivor with performance data.']],
  ['zh/779', ['merge-review', 'Identical title and manually observed nicknaming-intent overlap with /zh/blog/757; choose survivor with performance data.']],
]);

const route = (locale, slug) => `${locale === 'ja' ? '' : `/${locale}`}/blog/${encodeURIComponent(slug)}`;
const normalize = (text) => text.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
const titleKey = (text) => normalize(text).replace(/[^\p{L}\p{N}]/gu, '');
const visible = (text) => text
  .replace(/<!--[^]*?-->/g, ' ')
  .replace(/<[^>]*>/g, ' ')
  .replace(/\]\([^)]*\)/g, ']')
  .replace(/https?:\/\/\S+/g, ' ');
const length = (text) => [...text].length;

// Inline Markdown, Markdown reference definitions, HTML anchors and HTTP autolinks/bare URLs.
// Unique destinations, not occurrences. Ignore images and same-page fragments; no HTTP checks.
function linkSignals(body, pagePath) {
  const pattern = /(?<!!)\[[^\]\n]*\]\(\s*<?([^\s>)]+)>?|^\s*\[[^\]\n]+\]:\s*<?([^\s>]+)>?|<a\b[^>]*?\bhref\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))|\b(https?:\/\/[^\s<>"'`]+)/gim;
  const internal = new Set();
  const external = new Set();
  const withoutImages = body.replace(/<!--[^]*?-->|!\[[^\]\n]*\]\([^\n)]*\)|<img\b[^>]*>/gi, ' ');
  for (const match of withoutImages.matchAll(pattern)) {
    const target = match.slice(1).find((value) => value !== undefined);
    if (!target || target.startsWith('#')) continue;
    try {
      const url = new URL(match[6] ? target.replace(/[.,;:)\]]+$/, '') : target, site + pagePath);
      if (!['http:', 'https:'].includes(url.protocol)) continue;
      url.hash = '';
      if (url.origin === site) internal.add(url.pathname + url.search);
      else external.add(url.href);
    } catch {
      // Malformed destinations are outside this lightweight link count.
    }
  }
  return { internal: [...internal].sort(), external: [...external].sort() };
}

function groups(pages, key) {
  const result = new Map();
  for (const page of pages) {
    if (!key(page)) continue;
    const matches = result.get(key(page)) ?? [];
    matches.push(page);
    result.set(key(page), matches);
  }
  return result;
}

function shingles(key) {
  const letters = [...key];
  const result = new Set();
  for (let i = 0; i + 5 <= letters.length; i++) result.add(letters.slice(i, i + 5).join(''));
  return result;
}

function findSimilar(pages) {
  // Report the nearest within-locale neighbor only at >=0.25; >=0.50 is a review flag.
  // Jaccard uses sets of normalized 5-character shingles, not semantic similarity.
  for (let i = 0; i < pages.length; i++) {
    for (let j = i + 1; j < pages.length; j++) {
      const a = pages[i];
      const b = pages[j];
      const [small, large] = a.grams.size <= b.grams.size ? [a.grams, b.grams] : [b.grams, a.grams];
      if (!small.size || small.size / large.size < 0.25) continue;
      let common = 0;
      for (const gram of small) if (large.has(gram)) common++;
      const score = common / (small.size + large.size - common);
      if (score < 0.25) continue;
      if (!a.neighbor || score > a.neighbor.score) a.neighbor = { path: b.path, score };
      if (!b.neighbor || score > b.neighbor.score) b.neighbor = { path: a.path, score };
    }
  }
}

const pagesByLocale = new Map();
const lookup = new Set();
for (const locale of locales) {
  const dir = locale === 'ja' ? blog : `${blog}/${locale}`;
  const pages = fs.readdirSync(path.join(root, dir), { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.md$/i.test(entry.name))
    .map((entry) => entry.name).sort().map((file) => {
      const slug = file.replace(/\.md$/i, '');
      const source = `${dir}/${file}`;
      const pagePath = route(locale, slug);
      const { data, content } = matter(fs.readFileSync(path.join(root, source), 'utf8'));
      const bodyText = visible(content);
      lookup.add(pagePath);
      return {
        locale, slug, source, path: pagePath, data, content, bodyText,
        bodySize: (bodyText.match(/[\p{L}\p{N}]/gu) ?? []).length,
        exactKey: content.replace(/\s+/g, ' ').trim(), grams: shingles(titleKey(bodyText)),
        links: linkSignals(content, pagePath),
      };
    });
  if (!pages.length) throw new Error(`No Markdown articles found in ${dir}`);
  findSimilar(pages);
  pagesByLocale.set(locale, pages);
}

function missingBlogLinks(page) {
  return page.links.internal.filter((link) => {
    const pathname = link.split('?')[0].replace(/\/$/, '');
    const parts = pathname.split('/').slice(1);
    const locale = locales.includes(parts[0]) ? parts.shift() : page.locale;
    const prefix = locale === 'ja' ? '' : `/${locale}`;
    return parts[0] === 'blog' && parts.length === 2 && !lookup.has(`${prefix}/blog/${parts[1]}`);
  });
}

function imageExists(image, locale) {
  if (typeof image !== 'string' || !image.startsWith('/images/')) return true;
  const candidates = [image];
  if (locale !== 'ja') candidates.push(image.replace('/images/', `/images/${locale}/`));
  return candidates.some((candidate) => fs.existsSync(path.join(root, 'public', candidate)));
}

const header = [
  'audit_date', 'locale', 'url', 'slug', 'source_file', 'title', 'publish_date', 'updated_date',
  'grade_basis', 'grade', 'factual_review_status', 'manual_notes', 'heuristic_notes',
  'title_chars', 'excerpt_chars', 'body_letters_digits', 'body_h1_count', 'body_subheading_count',
  'internal_links_unique', 'external_links_unique', 'internal_link_targets', 'external_link_targets',
  'missing_blog_targets', 'title_mbti_proxy', 'title_type_codes_proxy', 'tags_keyword_proxy',
  'body_percent_mentions', 'duplicate_title_urls', 'duplicate_excerpt_urls', 'exact_body_duplicate_urls',
  'nearest_body_url_at_least_025', 'nearest_body_5gram_jaccard',
];
const rows = [header];
const pages = [...pagesByLocale.values()].flat();
const exactBodies = groups(pages, (page) => page.exactKey);
const urlsExcept = (map, key, page) => (map.get(key) ?? []).filter((other) => other !== page).map((other) => other.path);
const text = (v) => typeof v === 'string' ? v.trim() : '';
for (const [locale, articles] of pagesByLocale) {
  const titles = groups(articles, (page) => titleKey(text(page.data.title)));
  const excerpts = groups(articles, (page) => titleKey(text(page.data.excerpt)));
  for (const page of articles) {
    const { data, links, content, bodyText, bodySize, slug, neighbor } = page;
    const title = text(data.title);
    const excerpt = text(data.excerpt);
    const tags = Array.isArray(data.tags) ? data.tags.filter((tag) => typeof tag === 'string') : [];
    const missing = missingBlogLinks(page);
    const titleDup = urlsExcept(titles, titleKey(title), page);
    const excerptDup = urlsExcept(excerpts, titleKey(excerpt), page);
    const bodyDup = urlsExcept(exactBodies, page.exactKey, page);
    const percent = (bodyText.match(/\d\s*[%％]/g) ?? []).length;
    const h1 = (content.match(/^ {0,3}#[\t ]+|<h1\b/igm) ?? []).length;
    const sub = (content.match(/^ {0,3}#{2,6}[\t ]+|<h[2-6]\b/igm) ?? []).length;
    const signals = [];
    if (!title || !excerpt || !text(data.author) || !isDate(data.publishDate) || !Number.isFinite(Number(data.readTime))) signals.push('missing-or-invalid-frontmatter');
    if (typeof data.id === 'string' && data.id !== slug) signals.push('id-filename-mismatch');
    if (data.updatedDate && (!isDate(data.updatedDate) || data.updatedDate < data.publishDate)) signals.push('invalid-update-date');
    if (length(title) > 100) signals.push('title-over-100-characters');
    if (title && titleKey(title) === titleKey(excerpt)) signals.push('title-matches-excerpt');
    if (bodySize < 500) signals.push('short-body-proxy');
    if (h1) signals.push('body-h1-in-addition-to-template-title');
    if (missing.length) signals.push('unresolved-blog-link-in-repo');
    if (!imageExists(data.image, locale)) signals.push('missing-hero-image-in-repo');
    if (titleDup.length || excerptDup.length || bodyDup.length || neighbor?.score >= 0.5) signals.push('duplication-review');
    if (percent && !links.external.length) signals.push('check-percentages-no-external-body-link');
    const note = manual.get(`${locale}/${slug}`) ?? manual.get(slug);
    const typeCodes = [...new Set(title.toUpperCase().match(/(?<![A-Z])[EI][SN][TF][JP](?![A-Z])/g) ?? [])];
    rows.push([
      date, locale, site + page.path, slug, page.source, title, text(data.publishDate), text(data.updatedDate),
      note ? 'manual-targeted' : 'provisional-heuristic', note?.[0] ?? (signals.length ? 'review-signals' : 'routine-manual-review'),
      'not-fully-fact-checked', note?.[1] ?? '', signals.join('; '),
      length(title), length(excerpt), bodySize, h1, sub, links.internal.length, links.external.length,
      links.internal.join(' | '), links.external.join(' | '), missing.join(' | '),
      /mbti/i.test(title) ? 'yes' : 'no', typeCodes.join(' | '), tags.join(' | '), percent,
      titleDup.join(' | '), excerptDup.join(' | '), bodyDup.join(' | '),
      neighbor?.path ?? '', neighbor?.score.toFixed(4) ?? '',
    ]);
  }
}

// Quote CSV fields and prevent formula interpretation of content-derived strings in spreadsheets.
function csvField(value) {
  let field = String(value);
  if (/^\s*[=+\-@]/.test(field)) field = `'${field}`;
  return /[",\r\n]/.test(field) ? `"${field.replaceAll('"', '""')}"` : field;
}
const csv = rows.map((row) => row.map(csvField).join(',')).join('\n') + '\n';
if (mode === '--write') fs.writeFileSync(report, csv, 'utf8');
else if (mode === '--check') {
  if (!fs.existsSync(report) || fs.readFileSync(report, 'utf8').replaceAll('\r\n', '\n') !== csv) {
    console.error('SEO-BLOG-AUDIT.csv differs from the generated report.');
    process.exit(1);
  }
} else process.stdout.write(csv);
if (mode) console.error(`${pages.length} locale URLs (${[...pagesByLocale].map(([locale, items]) => `${locale}: ${items.length}`).join(', ')})`);
