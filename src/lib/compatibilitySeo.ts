import { locales, type Locale } from '../i18n/config';

export const editorialPairSlugs = ['infp-enfp', 'infp-intj'] as const;
export const authoredPairSlugs = [...editorialPairSlugs, 'infj-enfp', 'intj-entp', 'istj-esfj', 'intp-entj', 'enfp-intj', 'isfp-esfj', 'estp-isfj', 'infp-enfj'];
const authoredPairs = new Set(authoredPairSlugs);

// Index approval is separate from the existence of localized content.
const approvedPairsByLocale: Partial<Record<Locale, ReadonlySet<string>>> = {
  ja: new Set(['infp-enfp', 'infp-intj', 'infj-enfp', 'intj-entp', 'istj-esfj', 'intp-entj', 'enfp-intj', 'isfp-esfj', 'estp-isfj', 'infp-enfj']),
};

export function isIndexableCompatibilityPair(slug: string, locale: Locale): boolean {
  return approvedPairsByLocale[locale]?.has(slug) ?? false;
}

export function getIndexablePairLocales(slug: string): Locale[] {
  return locales.filter((locale) => isIndexableCompatibilityPair(slug, locale));
}

/** Keep the editorial URL order already used by the compatibility hub. */
export function getAuthoredPairSlug(first: string | undefined, second: string): string | undefined {
  if (!first) return;
  const a = first.toLowerCase();
  const b = second.toLowerCase();
  return [`${a}-${b}`, `${b}-${a}`].find((slug) => authoredPairs.has(slug));
}

export function getIndexablePairSlug(first: string | undefined, second: string, locale: Locale): string | undefined {
  const slug = getAuthoredPairSlug(first, second);
  return slug && isIndexableCompatibilityPair(slug, locale) ? slug : undefined;
}

export function getIndexablePairsForType(type: string | undefined, locale: Locale) {
  const code = type?.toLowerCase();
  return authoredPairSlugs.flatMap((slug) => {
    const [first, second] = slug.split('-');
    if (!isIndexableCompatibilityPair(slug, locale) || (code !== first && code !== second)) return [];
    return [{ slug, first: first.toUpperCase(), second: second.toUpperCase() }];
  });
}
