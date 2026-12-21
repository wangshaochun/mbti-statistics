import type { NextApiRequest, NextApiResponse } from 'next';
import { allTypes } from '../../data/types';
import { allCareerSlugs } from '../../data/careers';
import { allComparisonSlugs } from '../../data/comparisons';
import { getAllBlogMetas } from '../../lib/blog';
import { getAuthoredPairSlug } from '../../lib/compatibilitySeo';
import { getAlternateLanguages, isIndexablePath } from '../../lib/indexing';
import seoConfig from '../../config/seo.config';
import { isLocale, locales, localizedPath, type Locale } from '../../i18n/config';

const orderedPairSlugs = allTypes.flatMap((first) =>
  allTypes
    .filter((second) => second !== first)
    .map((second) => `${first.toLowerCase()}-${second.toLowerCase()}`)
);
// Reverse aliases canonicalize to the authored pair URL, so list only self-canonical pairs.
const canonicalPairSlugs = orderedPairSlugs.filter((slug) => {
  const [first, second] = slug.split('-');
  const authored = getAuthoredPairSlug(first, second);
  return !authored || authored === slug;
});

const sections = {
  pages: ['/', '/faq', '/about', '/editorial-policy', '/sources', '/disclaimer'],
  types: ['/types', ...allTypes.map((type) => `/type/${type}`), ...allComparisonSlugs.map((slug) => `/compare/${slug}`)],
  compatibility: ['/compatibility', ...canonicalPairSlugs.map((slug) => `/compatibility/${slug}`)],
  topics: ['/diagnostics', '/statistics', '/characters', '/careers', ...allCareerSlugs.map((slug) => `/career/${slug}`)],
  blog: ['/blog'],
};
type Section = keyof typeof sections;

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function urlEntries(path: string, language?: Locale, lastmods?: Partial<Record<Locale, string>>) {
  const available = locales.filter((locale) => isIndexablePath(path, locale) && (!lastmods || lastmods[locale] !== undefined));
  const url = (locale: Locale) => escapeXml(`${seoConfig.siteUrl}${localizedPath(path, locale)}`);
  const alternates = getAlternateLanguages(available)
    .map(({ locale, language }) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${url(locale)}" />`)
    .join('\n');
  return available.filter((locale) => !language || locale === language).map((locale) => {
    const lastmod = lastmods?.[locale];
    return `  <url>\n    <loc>${url(locale)}</loc>\n${alternates}${lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : ''}\n  </url>`;
  });
}

function blogEntries(language?: Locale) {
  const posts = new Map<string, Partial<Record<Locale, string>>>();
  for (const locale of locales) {
    for (const post of getAllBlogMetas(locale)) {
      if (!isIndexablePath(`/blog/${post.id}`, locale)) continue;
      const dates = posts.get(post.id) ?? {};
      dates[locale] = post.updatedDate ?? post.publishDate;
      posts.set(post.id, dates);
    }
  }
  return [...posts].sort(([a], [b]) => a.localeCompare(b)).flatMap(([id, dates]) =>
    urlEntries(`/blog/${id}`, language, dates)
  );
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const section = req.query.section;
  const keys = Object.keys(sections) as Section[];
  if (section !== undefined && (typeof section !== 'string' || !keys.includes(section as Section))) {
    return res.status(404).end();
  }

  const language = req.query.language;
  if (language !== undefined && (typeof language !== 'string' || !isLocale(language))) {
    return res.status(404).end();
  }

  const requested = section === undefined ? keys : [section as Section];
  const entries = requested.flatMap((key) => [
    ...sections[key].flatMap((path) => urlEntries(path, language)),
    ...(key === 'blog' ? blogEntries(language) : []),
  ]);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  return req.method === 'HEAD' ? res.status(200).end() : res.status(200).send(xml);
}
