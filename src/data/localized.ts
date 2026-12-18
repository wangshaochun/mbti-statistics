import type { Locale } from '../i18n/config';
import { typeData as typeDataJa, type TypeInfo } from './types';
import { typeDataEn } from './locales/types.en';
import { typeDataKo } from './locales/types.ko';
import { typeDataEs } from './locales/types.es';
import { typeDataZh } from './locales/types.zh';
import { typeDataRu } from './locales/types.ru';

import { typeDescriptions as typeDescriptionsJa, type TypeDesc } from './diagnostics';
import { typeDescriptionsEn } from './locales/diagnostics.en';
import { typeDescriptionsKo } from './locales/diagnostics.ko';
import { typeDescriptionsEs } from './locales/diagnostics.es';
import { typeDescriptionsZh } from './locales/diagnostics.zh';
import { typeDescriptionsRu } from './locales/diagnostics.ru';

import { characterSeriesJa, charactersJa, type CharacterItem, type CharacterSeries } from './characters';
import { characterSeriesEn, charactersEn } from './locales/characters.en';
import { characterSeriesKo, charactersKo } from './locales/characters.ko';
import { characterSeriesEs, charactersEs } from './locales/characters.es';
import { characterSeriesZh, charactersZh } from './locales/characters.zh';
import { characterSeriesRu, charactersRu } from './locales/characters.ru';

import { careerStatsJa, regionalStatsJa, type CareerStat, type RegionalStats } from './statistics';
import { careerStatsEn, regionalStatsEn } from './locales/statistics.en';
import { careerStatsKo, regionalStatsKo } from './locales/statistics.ko';
import { careerStatsEs, regionalStatsEs } from './locales/statistics.es';
import { careerStatsZh, regionalStatsZh } from './locales/statistics.zh';
import { careerStatsRu, regionalStatsRu } from './locales/statistics.ru';

import { faqData as faqDataJa, type FAQItem } from './faqs';
import { faqDataEn } from './locales/faqs.en';
import { faqDataKo } from './locales/faqs.ko';
import { faqDataEs } from './locales/faqs.es';
import { faqDataZh } from './locales/faqs.zh';
import { faqDataRu } from './locales/faqs.ru';

import { careerCatalogJa, type CareerCatalogCategory } from './careerCatalog';
import { careerCatalogEn } from './locales/careerCatalog.en';
import { careerCatalogKo } from './locales/careerCatalog.ko';
import { careerCatalogEs } from './locales/careerCatalog.es';
import { careerCatalogZh } from './locales/careerCatalog.zh';
import { careerCatalogRu } from './locales/careerCatalog.ru';

import { careerDatabase as careerDatabaseJa, type CareerDetail } from './careers';
import { careerDatabaseEn } from './locales/careers.en';
import { careerDatabaseKo } from './locales/careers.ko';
import { careerDatabaseEs } from './locales/careers.es';
import { careerDatabaseZh } from './locales/careers.zh';
import { careerDatabaseRu } from './locales/careers.ru';

import { comparisonDatabase as comparisonDatabaseJa, type TypeComparison } from './comparisons';
import { comparisonDatabaseEn } from './locales/comparisons.en';
import { comparisonDatabaseKo } from './locales/comparisons.ko';
import { comparisonDatabaseEs } from './locales/comparisons.es';
import { comparisonDatabaseZh } from './locales/comparisons.zh';
import { comparisonDatabaseRu } from './locales/comparisons.ru';

import {
  compatibilityDatabase as compatibilityDatabaseJa,
  type CompatibilityDetail,
} from './compatibility_pairs';
import { compatibilityDatabaseEn } from './locales/compatibility_pairs.en';
import { compatibilityDatabaseKo } from './locales/compatibility_pairs.ko';
import { compatibilityDatabaseEs } from './locales/compatibility_pairs.es';
import { compatibilityDatabaseZh } from './locales/compatibility_pairs.zh';
import { compatibilityDatabaseRu } from './locales/compatibility_pairs.ru';

type PlainObject = Record<string, unknown>;

function isPlainObject(value: unknown): value is PlainObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Deep-merge a partial translation over the Japanese source data. Arrays are replaced wholesale. */
function mergeDeep<T>(base: T, override: unknown): T {
  if (override === undefined) return base;
  if (Array.isArray(override)) return override as unknown as T;
  if (isPlainObject(base) && isPlainObject(override)) {
    const result: PlainObject = { ...base };
    for (const [key, value] of Object.entries(override)) {
      result[key] = key in base ? mergeDeep((base as PlainObject)[key], value) : value;
    }
    return result as T;
  }
  return override as T;
}

const typeOverrides: Record<Locale, Record<string, TypeInfo>> = {
  ja: typeDataJa,
  en: typeDataEn,
  ko: typeDataKo,
  es: typeDataEs,
  zh: typeDataZh,
  ru: typeDataRu,
};

export function getTypeData(locale: Locale): Record<string, TypeInfo> {
  if (locale === 'ja') return typeDataJa;
  const overrides = typeOverrides[locale] ?? {};
  const regional = regionalStatsOverrides[locale] ?? regionalStatsJa;
  const pctMap = new Map(regional.countryStats.map((s) => [s.type, s.percentage]));
  const result: Record<string, TypeInfo> = {};
  for (const [type, info] of Object.entries(typeDataJa)) {
    const merged = mergeDeep(info, overrides[type]);
    const countryPct = pctMap.get(type);
    if (countryPct !== undefined) {
      merged.jpPercentage = countryPct;
      merged.percentage = `${countryPct}%`;
    }
    result[type] = merged;
  }
  for (const [type, info] of Object.entries(overrides)) {
    if (!result[type]) result[type] = info;
  }
  return result;
}

export function getTypeInfo(type: string, locale: Locale): TypeInfo | null {
  const data = getTypeData(locale);
  return data[type.toUpperCase()] ?? null;
}

const faqOverrides: Record<Locale, FAQItem[]> = {
  ja: faqDataJa,
  en: faqDataEn,
  ko: faqDataKo,
  es: faqDataEs,
  zh: faqDataZh,
  ru: faqDataRu,
};

const typeDescriptionOverrides: Record<Locale, Record<string, TypeDesc>> = {
  ja: typeDescriptionsJa,
  en: typeDescriptionsEn,
  ko: typeDescriptionsKo,
  es: typeDescriptionsEs,
  zh: typeDescriptionsZh,
  ru: typeDescriptionsRu,
};

const characterSeriesOverrides: Record<Locale, CharacterSeries[]> = {
  ja: characterSeriesJa,
  en: characterSeriesEn,
  ko: characterSeriesKo,
  es: characterSeriesEs,
  zh: characterSeriesZh,
  ru: characterSeriesRu,
};

const charactersOverrides: Record<Locale, CharacterItem[]> = {
  ja: charactersJa,
  en: charactersEn,
  ko: charactersKo,
  es: charactersEs,
  zh: charactersZh,
  ru: charactersRu,
};

const careerStatsOverrides: Record<Locale, CareerStat[]> = {
  ja: careerStatsJa,
  en: careerStatsEn,
  ko: careerStatsKo,
  es: careerStatsEs,
  zh: careerStatsZh,
  ru: careerStatsRu,
};

const regionalStatsOverrides: Record<Locale, RegionalStats> = {
  ja: regionalStatsJa,
  en: regionalStatsEn,
  ko: regionalStatsKo,
  es: regionalStatsEs,
  zh: regionalStatsZh,
  ru: regionalStatsRu,
};

const careerCatalogOverrides: Record<Locale, CareerCatalogCategory[]> = {
  ja: careerCatalogJa,
  en: careerCatalogEn,
  ko: careerCatalogKo,
  es: careerCatalogEs,
  zh: careerCatalogZh,
  ru: careerCatalogRu,
};

const careerOverrides: Record<Locale, Record<string, CareerDetail>> = {
  ja: careerDatabaseJa,
  en: careerDatabaseEn,
  ko: careerDatabaseKo,
  es: careerDatabaseEs,
  zh: careerDatabaseZh,
  ru: careerDatabaseRu,
};

const comparisonOverrides: Record<Locale, Record<string, TypeComparison>> = {
  ja: comparisonDatabaseJa,
  en: comparisonDatabaseEn,
  ko: comparisonDatabaseKo,
  es: comparisonDatabaseEs,
  zh: comparisonDatabaseZh,
  ru: comparisonDatabaseRu,
};

const compatibilityOverrides: Record<Locale, Record<string, CompatibilityDetail>> = {
  ja: compatibilityDatabaseJa,
  en: compatibilityDatabaseEn,
  ko: compatibilityDatabaseKo,
  es: compatibilityDatabaseEs,
  zh: compatibilityDatabaseZh,
  ru: compatibilityDatabaseRu,
};

function mergeRecord<T>(base: Record<string, T>, overrides: Record<string, T> | undefined): Record<string, T> {
  if (!overrides || Object.keys(overrides).length === 0) return base;
  const result: Record<string, T> = { ...base };
  for (const [key, value] of Object.entries(overrides)) {
    result[key] = base[key] ? mergeDeep(base[key], value) : value;
  }
  return result;
}

export function getFaqData(locale: Locale): FAQItem[] {
  const overrides = faqOverrides[locale];
  return overrides && overrides.length > 0 ? overrides : faqDataJa;
}

export function getTypeDescriptions(locale: Locale): Record<string, TypeDesc> {
  if (locale === 'ja') return typeDescriptionsJa;
  const overrides = typeDescriptionOverrides[locale] ?? {};
  const result: Record<string, TypeDesc> = {};
  for (const [type, desc] of Object.entries(typeDescriptionsJa)) {
    result[type] = { ...desc, ...(overrides[type] ?? {}) };
  }
  return result;
}

export function getCharacterSeries(locale: Locale): CharacterSeries[] {
  return characterSeriesOverrides[locale];
}

export function getCharacters(locale: Locale): CharacterItem[] {
  return charactersOverrides[locale];
}

type CharacterExample = Pick<CharacterItem, 'name' | 'description'> & { category: string };

export function getCharacterExamples(type: string, locale: Locale) {
  const seriesByKey = new Map(getCharacterSeries(locale).map((series) => [series.key, series]));
  const examples = { real: [] as CharacterExample[], fictional: [] as CharacterExample[] };
  const code = type.toUpperCase();
  for (const { name, description, seriesKey, type: characterType } of getCharacters(locale)) {
    if (!characterType.split('/').some((candidate) => candidate.trim() === code)) continue;
    const series = seriesByKey.get(seriesKey);
    if (!series) continue;
    examples[series.kind === 'real' ? 'real' : 'fictional'].push({ name, description, category: series.label });
  }
  return examples;
}

export function getCareerStats(locale: Locale): CareerStat[] {
  const overrides = careerStatsOverrides[locale];
  return overrides && overrides.length > 0 ? overrides : careerStatsJa;
}

export function getRegionalStats(locale: Locale): RegionalStats {
  return regionalStatsOverrides[locale] ?? regionalStatsJa;
}

export function getCareerCatalog(locale: Locale): CareerCatalogCategory[] {
  const overrides = careerCatalogOverrides[locale];
  return overrides && overrides.length > 0 ? overrides : careerCatalogJa;
}

export function getCareerDatabase(locale: Locale): Record<string, CareerDetail> {
  if (locale === 'ja') return careerDatabaseJa;
  return mergeRecord(careerDatabaseJa, careerOverrides[locale]);
}

export function getComparisonDatabase(locale: Locale): Record<string, TypeComparison> {
  if (locale === 'ja') return comparisonDatabaseJa;
  return mergeRecord(comparisonDatabaseJa, comparisonOverrides[locale]);
}

export function getCompatibilityDatabase(locale: Locale): Record<string, CompatibilityDetail> {
  if (locale === 'ja') return compatibilityDatabaseJa;
  return mergeRecord(compatibilityDatabaseJa, compatibilityOverrides[locale]);
}

export type TypeGridItem = {
  type: string;
  name: string;
  category: string;
  description: string;
  color: string;
};

const typeGridOrder = [
  'INTJ',
  'INTP',
  'ENTJ',
  'ENTP',
  'INFJ',
  'INFP',
  'ENFJ',
  'ENFP',
  'ISTJ',
  'ISFJ',
  'ESTJ',
  'ESFJ',
  'ISTP',
  'ISFP',
  'ESTP',
  'ESFP',
];

const typeGridColors: Record<string, string> = {
  INTJ: 'bg-purple-100 border-purple-300 text-purple-800',
  INTP: 'bg-purple-100 border-purple-300 text-purple-800',
  ENTJ: 'bg-purple-100 border-purple-300 text-purple-800',
  ENTP: 'bg-purple-100 border-purple-300 text-purple-800',
  INFJ: 'bg-green-100 border-green-300 text-green-800',
  INFP: 'bg-green-100 border-green-300 text-green-800',
  ENFJ: 'bg-green-100 border-green-300 text-green-800',
  ENFP: 'bg-green-100 border-green-300 text-green-800',
  ISTJ: 'bg-blue-100 border-blue-300 text-blue-800',
  ISFJ: 'bg-blue-100 border-blue-300 text-blue-800',
  ESTJ: 'bg-blue-100 border-blue-300 text-blue-800',
  ESFJ: 'bg-blue-100 border-blue-300 text-blue-800',
  ISTP: 'bg-orange-100 border-orange-300 text-orange-800',
  ISFP: 'bg-orange-100 border-orange-300 text-orange-800',
  ESTP: 'bg-orange-100 border-orange-300 text-orange-800',
  ESFP: 'bg-orange-100 border-orange-300 text-orange-800',
};

export function getTypeGridData(locale: Locale): TypeGridItem[] {
  const data = getTypeData(locale);
  return typeGridOrder.map((type) => {
    const info = data[type];
    return {
      type,
      name: info?.name ?? type,
      category: info?.category ?? '',
      description: info?.description ?? '',
      color: typeGridColors[type],
    };
  });
}

export { mergeDeep };
