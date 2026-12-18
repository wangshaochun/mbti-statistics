import type { Locale } from '../i18n/config';
import type { MBTIType, TypeOverview } from './types';
import { typeOverviewEn } from './locales/typeOverview.en';
import { typeOverviewEs } from './locales/typeOverview.es';
import { typeOverviewJa } from './locales/typeOverview.ja';
import { typeOverviewKo } from './locales/typeOverview.ko';
import { typeOverviewRu } from './locales/typeOverview.ru';
import { typeOverviewZh } from './locales/typeOverview.zh';

export const typeOverviews: Record<Locale, Record<MBTIType, TypeOverview>> = {
  ja: typeOverviewJa,
  en: typeOverviewEn,
  ko: typeOverviewKo,
  es: typeOverviewEs,
  zh: typeOverviewZh,
  ru: typeOverviewRu,
};
