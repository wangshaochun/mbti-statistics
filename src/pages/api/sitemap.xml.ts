import { NextApiRequest, NextApiResponse } from 'next';
import { allTypes } from '../../data/types';
import { allCareerSlugs } from '../../data/careers';
import { allComparisonSlugs } from '../../data/comparisons';
import { getAllBlogMetas, getBlogAvailableLocales } from '../../lib/blog';
import seoConfig from '../../config/seo.config';
import { locales, localeMeta, localizedPath, type Locale } from '../../i18n/config';

const SITE_URL = seoConfig.siteUrl;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function alternateLinks(path: string, availableLocales: Locale[] = [...locales]): string {
  return availableLocales
    .map(
      (locale) =>
        `    <xhtml:link rel="alternate" hreflang="${localeMeta[locale].htmlLang}" href="${escapeXml(
          `${SITE_URL}${localizedPath(path, locale)}`
        )}" />`
    )
    .join('\n');
}

function urlEntries(path: string, options: {
  lastmod?: string;
  changefreq?: string;
  priority?: string;
  availableLocales?: Locale[];
} = {}): string {
  const {
    lastmod = new Date().toISOString(),
    changefreq = 'weekly',
    priority = '0.8',
    availableLocales = [...locales],
  } = options;
  const alternates = alternateLinks(path, availableLocales);
  return availableLocales
    .map(
      (locale) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${localizedPath(path, locale)}`)}</loc>
${alternates}
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join('\n');
}

function generateSiteMap() {
  const staticPages = [
    { path: '', priority: '1.0' },
    { path: '/types', priority: '0.9' },
    { path: '/compatibility', priority: '0.9' },
    { path: '/statistics', priority: '0.8' },
    { path: '/characters', priority: '0.8' },
    { path: '/diagnostics', priority: '0.9' },
    { path: '/careers', priority: '0.8' },
    { path: '/faq', priority: '0.8' },
    { path: '/blog', priority: '0.8' },
    { path: '/about', priority: '0.4' },
    { path: '/editorial-policy', priority: '0.4' },
    { path: '/sources', priority: '0.4' },
    { path: '/disclaimer', priority: '0.4' },
  ];

  const typePages = allTypes.map((type) => `/type/${type}`);
  const careerPages = allCareerSlugs.map((slug) => `/career/${slug}`);
  const comparisonPages = allComparisonSlugs.map((slug) => `/compare/${slug}`);
  const pairPages: string[] = [];
  for (const type1 of allTypes) {
    for (const type2 of allTypes) {
      if (type1 !== type2) pairPages.push(`/compatibility/${type1}-${type2}`);
    }
  }

  const blogEntries = locales.flatMap((locale) =>
    getAllBlogMetas(locale).map((post) => ({
      id: post.id,
      publishDate: post.publishDate,
      updatedDate: post.updatedDate,
      availableLocales: getBlogAvailableLocales(post.id),
    }))
  );

  // De-duplicate blog posts across locales, merging available locales.
  const blogMap = new Map<string, { publishDate: string; updatedDate?: string; availableLocales: Locale[] }>();
  for (const post of blogEntries) {
    const existing = blogMap.get(post.id);
    if (!existing) {
      blogMap.set(post.id, {
        publishDate: post.publishDate,
        updatedDate: post.updatedDate,
        availableLocales: post.availableLocales,
      });
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${staticPages
    .map((page) =>
      urlEntries(page.path, { priority: page.priority, changefreq: 'weekly' })
    )
    .join('\n')}
  ${typePages
    .map((page) => urlEntries(page, { priority: '0.8', changefreq: 'monthly' }))
    .join('\n')}
  ${careerPages
    .map((page) => urlEntries(page, { priority: '0.7', changefreq: 'monthly' }))
    .join('\n')}
  ${comparisonPages
    .map((page) => urlEntries(page, { priority: '0.7', changefreq: 'monthly' }))
    .join('\n')}
  ${pairPages
    .map((page) => urlEntries(page, { priority: '0.6', changefreq: 'monthly' }))
    .join('\n')}
  ${[...blogMap.entries()]
    .map(([id, post]) =>
      urlEntries(`/blog/${id}`, {
        priority: '0.7',
        changefreq: 'monthly',
        lastmod: new Date(post.updatedDate || post.publishDate).toISOString(),
        availableLocales: post.availableLocales,
      })
    )
    .join('\n')}
</urlset>
`;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const sitemap = generateSiteMap();

    res.setHeader('Content-Type', 'text/xml');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');

    res.status(200).send(sitemap);
  } catch (error) {
    console.error('Error generating sitemap:', error);
    res.status(500).json({ message: 'Error generating sitemap' });
  }
}
