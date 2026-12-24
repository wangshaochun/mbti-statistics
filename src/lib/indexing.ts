import { defaultLocale, localeMeta, type Locale } from '../i18n/config';
import { isIndexableCompatibilityPair } from './compatibilitySeo';

// Merged blog sources stay out of sitemaps and crawlable links.
const mergedBlogIdsByLocale: Partial<Record<Locale, ReadonlySet<string>>> = {
  ja: new Set(['510', '525', '526', '528', '529', '613', '615', '691', '699', '736', '756', '757', '760', '779', '787', '795', '804', '810']),
  en: new Set(['8']),
};

export function isMergedBlogPost(id: string, locale: Locale): boolean {
  return mergedBlogIdsByLocale[locale]?.has(id) ?? false;
}

export function isBlogEnabled(locale: Locale): boolean {
  return locale !== 'zh';
}

export function isIndexableBlogPost(id: string, locale: Locale): boolean {
  return isBlogEnabled(locale) && !isMergedBlogPost(id, locale);
}

export function isIndexablePath(path: string, locale: Locale): boolean {
  if (path === '/blog') return isBlogEnabled(locale);
  if (path.startsWith('/blog/')) return isIndexableBlogPost(path.slice('/blog/'.length), locale);
  if (path.startsWith('/compatibility/')) return isIndexableCompatibilityPair(path.slice('/compatibility/'.length), locale);
  return true;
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
