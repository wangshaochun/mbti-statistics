export const locales = ['ja', 'en', 'ko', 'es', 'zh', 'ru'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ja';

export type LocaleMeta = {
  label: string;
  shortLabel: string;
  htmlLang: string;
  ogLocale: string;
  dateLocale: string;
  dir: 'ltr' | 'rtl';
};

export const localeMeta: Record<Locale, LocaleMeta> = {
  ja: {
    label: '日本語',
    shortLabel: 'JA',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    dateLocale: 'ja-JP',
    dir: 'ltr',
  },
  en: {
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    ogLocale: 'en_US',
    dateLocale: 'en-US',
    dir: 'ltr',
  },
  ko: {
    label: '한국어',
    shortLabel: 'KO',
    htmlLang: 'ko',
    ogLocale: 'ko_KR',
    dateLocale: 'ko-KR',
    dir: 'ltr',
  },
  es: {
    label: 'Español',
    shortLabel: 'ES',
    htmlLang: 'es',
    ogLocale: 'es_ES',
    dateLocale: 'es-ES',
    dir: 'ltr',
  },
  zh: {
    label: '简体中文',
    shortLabel: 'ZH',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    dateLocale: 'zh-CN',
    dir: 'ltr',
  },
  ru: {
    label: 'Русский',
    shortLabel: 'RU',
    htmlLang: 'ru',
    ogLocale: 'ru_RU',
    dateLocale: 'ru-RU',
    dir: 'ltr',
  },
};

export const localeMap: Record<string, Locale> = {
  ja: 'ja',
  jp: 'ja',
  'ja-jp': 'ja',
  en: 'en',
  'en-us': 'en',
  'en-gb': 'en',
  ko: 'ko',
  kr: 'ko',
  'ko-kr': 'ko',
  es: 'es',
  'es-es': 'es',
  'es-mx': 'es',
  zh: 'zh',
  cn: 'zh',
  'zh-cn': 'zh',
  'zh-hans': 'zh',
  ru: 'ru',
  'ru-ru': 'ru',
};

export function normalizeLocale(value?: string | null): Locale {
  if (!value) return defaultLocale;
  const normalized = value.toLowerCase();
  if (localeMap[normalized]) return localeMap[normalized];
  const base = normalized.split('-')[0];
  return localeMap[base] ?? defaultLocale;
}

export function isLocale(value?: string | null): value is Locale {
  return value != null && (locales as readonly string[]).includes(value);
}

/** Prefix a site-relative path with the locale, except for the default Japanese locale. */
export function localizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) return clean;
  if (clean === '/') return `/${locale}`;
  // Do not double-prefix paths that already carry a locale.
  const first = clean.split('/')[1];
  if (isLocale(first)) {
    const rest = clean.slice(first.length + 2);
    return rest ? `/${locale}/${rest}` : `/${locale}`;
  }
  return `/${locale}${clean}`;
}

/** Remove a locale prefix from a path. */
export function stripLocalePrefix(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const first = clean.split('/')[1]?.split('?')[0];
  if (isLocale(first)) {
    const rest = clean.slice(first.length + 2);
    return rest ? `/${rest}` : '/';
  }
  return clean;
}

/** Map an app/UI locale to the diagnostic question bank suffix in /public/question. */
export function questionBankLocale(locale: Locale): string {
  if (locale === 'ja') return 'jp';
  if (locale === 'zh') return 'cn';
  return locale;
}

export function alternateLanguages(): Locale[] {
  return [...locales];
}
