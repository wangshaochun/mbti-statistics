import { defaultLocale, localeMeta, type Locale } from '../i18n/config';
import { getAuthoredPairSlug } from './compatibilitySeo';

export const localeTiers: Record<Locale, 1 | 2 | 3> = {
  ja: 1, en: 2, ko: 3, es: 3, zh: 3, ru: 3,
};

const editorialHolds = new Set(['8', '699']);
const japaneseEditorialHolds = new Set(['591', '658', '805', '811']);
const reviewedEnglishBlogIds = new Set(['12', '817']);
// Keep the production redirect sources out of recommendations and alternate URLs.
const mergedBlogIdsByLocale: Partial<Record<Locale, ReadonlySet<string>>> = {
  ja: new Set(['510', '525', '526', '528', '529', '613', '615', '691', '699', '736', '756', '757', '760', '779', '787', '795', '804', '810']),
  en: new Set(['8']),
};

export function isMergedBlogPost(id: string, locale: Locale): boolean {
  return mergedBlogIdsByLocale[locale]?.has(id) ?? false;
}

export function isIndexableBlogPost(id: string, locale: Locale): boolean {
  if (editorialHolds.has(id) || isMergedBlogPost(id, locale)) return false;
  if (locale === 'ja' && japaneseEditorialHolds.has(id)) return false;
  return localeTiers[locale] === 1 || (locale === 'en' && reviewedEnglishBlogIds.has(id));
}

export function isIndexablePath(path: string, locale: Locale): boolean {
  if (path.startsWith('/blog/')) return isIndexableBlogPost(path.slice('/blog/'.length), locale);
  if (path.startsWith('/compatibility/')) {
    const match = /^\/compatibility\/([a-z]{4})-([a-z]{4})$/.exec(path);
    return localeTiers[locale] === 1 && Boolean(match && getAuthoredPairSlug(match[1], match[2]) === `${match[1]}-${match[2]}`);
  }
  if (localeTiers[locale] === 1) return true;
  // Preserve existing localized core guides while the rest of Tier 3 awaits review.
  return path === '/' || path === '/types' || path === '/compatibility' || /^\/type\/[a-z]{4}$/.test(path);
}

export function isIndexableHref(href: string, locale: Locale): boolean {
  const path = href.split(/[?#]/, 1)[0] || '/';
  return path.startsWith('/') && !path.startsWith('//') && isIndexablePath(path, locale);
}

export function getAlternateLanguages(available: readonly Locale[]) {
  const languages = [...new Set(available)].map((locale) => ({ locale, language: localeMeta[locale].htmlLang }));
  return available.includes(defaultLocale)
    ? [...languages, { locale: defaultLocale, language: 'x-default' }]
    : languages;
}
