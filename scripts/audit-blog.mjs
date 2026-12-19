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
  ['756', ['metadata-repaired', 'Localized metadata now emphasizes growth and communication; nickname-intent overlap with /blog/808 still merits review.']],
  ['en/808', ['overlap-review', 'Both 808 and 756 discuss the little butterfly nickname; 756 metadata now emphasizes growth and communication.']],
  ['776', ['targeted-correction', 'Separated 16Personalities -A/-T from MBTI T/F; remaining type descriptions not fact-checked.']],
  ['805', ['targeted-correction', 'Removed contradictory prevalence figures and distinguished denominators; remaining type descriptions not fact-checked.']],
  ['811', ['targeted-correction', 'Removed unsupported prevalence, biological and mental-health risk claims; remaining type descriptions not fact-checked.']],
  ['ja/12', ['targeted-improvement', 'Practical limits guide: direct Foundation citation, fictional scheduling example and links to chart and methodology.']],
  ['ja/817', ['targeted-improvement', 'Chart hub: clarified table provenance, cited Foundation and linked to practical limits guide.']],
  ['en/13', ['improve-intent', 'Title promises a Japan ranking; body explains sampling but contains neither ranking nor dataset.']],
  ['en/699', ['D', 'Unnamed international datasets; 3% ENTJ inside a 5–8% band; inconsistent rarest-type framing. All locales are temporarily noindex pending source review.']],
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
