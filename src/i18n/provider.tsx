import React, { createContext, useContext, useMemo } from 'react';
import { useRouter } from 'next/router';
import {
  alternateLanguages,
  defaultLocale,
  localeMeta,
  localizedPath,
  normalizeLocale,
  type Locale,
  type LocaleMeta,
} from './config';
import { ja, messages, type MessageKey } from './messages';

type I18nContextValue = {
  locale: Locale;
  meta: LocaleMeta;
  locales: Locale[];
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
  localePath: (path: string) => string;
  formatDate: (date: string | Date, options?: Intl.DateTimeFormatOptions) => string;
  formatDateTime: (date: string | Date) => string;
  plural: (count: number, forms: [string, string, string]) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const value = vars[key];
    return value === undefined ? match : String(value);
  });
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const locale = normalizeLocale(router.locale);

  const value = useMemo<I18nContextValue>(() => {
    const activeMessages = messages[locale] ?? messages[defaultLocale];
    const fallbackMessages = messages[defaultLocale];
    const meta = localeMeta[locale];
    const dateFormatter = (date: string | Date, options?: Intl.DateTimeFormatOptions) => {
      const value = typeof date === 'string' ? new Date(date) : date;
      if (Number.isNaN(value.getTime())) return '';
      return new Intl.DateTimeFormat(meta.dateLocale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
        ...options,
      }).format(value);
    };

    return {
      locale,
      meta,
      locales: alternateLanguages(),
      t: (key, vars) => interpolate(activeMessages[key] ?? fallbackMessages[key] ?? String(key), vars),
      localePath: (path: string) => localizedPath(path, locale),
      formatDate: dateFormatter,
      formatDateTime: (date: string | Date) =>
        dateFormatter(date, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      plural: (count, forms) => {
        if (locale !== 'ru') return count === 1 ? forms[0] : forms[2];
        const mod10 = count % 10;
        const mod100 = count % 100;
        if (mod10 === 1 && mod100 !== 11) return forms[0];
        if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
        return forms[2];
      },
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return context;
}

// Re-export commonly used helpers so pages can import from either location.
export { ja };
