import type { Locale } from '../i18n/config';
import { editorialPairSlugs } from '../lib/compatibilitySeo';
import type { PairGuides } from './pairGuideTypes';
import ja from './locales/pairGuides.ja';
import en from './locales/pairGuides.en';
import ko from './locales/pairGuides.ko';
import es from './locales/pairGuides.es';
import zh from './locales/pairGuides.zh';
import ru from './locales/pairGuides.ru';

const guides: Record<Locale, PairGuides> = { ja, en, ko, es, zh, ru };

export function getPairGuide(locale: Locale, slug: string) {
  const key = editorialPairSlugs.find((candidate) => candidate === slug);
  if (!key) return;
  const [first, second] = key.split('-');
  return { type1: first.toUpperCase(), type2: second.toUpperCase(), ...guides[locale][key] };
}
