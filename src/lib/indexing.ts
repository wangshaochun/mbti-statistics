import { defaultLocale, localeMeta, locales, type Locale } from '../i18n/config';

// Editorial holds: keep existing URLs and content accessible while excluding them from search.
const nonIndexableBlogIds = new Set(['8', '699']);

export function isIndexableBlogPost(id: string): boolean {
  return !nonIndexableBlogIds.has(id);
}

export function getAlternateLanguages(available: readonly Locale[] = locales) {
  const languages = [...new Set(available)].map((locale) => ({ locale, language: localeMeta[locale].htmlLang }));
  return available.includes(defaultLocale)
    ? [...languages, { locale: defaultLocale, language: 'x-default' }]
    : languages;
}
