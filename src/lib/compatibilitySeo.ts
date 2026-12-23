import { locales, type Locale } from '../i18n/config';

export const editorialPairSlugs = ['infp-enfp', 'infp-intj'] as const;
export const sharedAuthoredPairSlugs = [...editorialPairSlugs, 'infj-enfp', 'intj-entp', 'istj-esfj', 'intp-entj', 'enfp-intj', 'isfp-esfj', 'estp-isfj', 'infp-enfj'] as const;
export const jaOnlyAuthoredPairSlugs = [
  'enfp-isfp', 'enfp-entp', 'infp-infj', 'intp-isfp',
  'infp-istp', 'entp-infj', 'enfp-isfj', 'enfp-esfp', 'esfp-istp',
  'infp-isfp', 'infp-entj', 'istj-esfp', 'istp-esfj',
] as const;
export const authoredPairSlugs = [...sharedAuthoredPairSlugs, ...jaOnlyAuthoredPairSlugs] as const;
const authoredPairs = new Set<string>(authoredPairSlugs);
const sharedAuthoredPairs = new Set<string>(sharedAuthoredPairSlugs);
const jaOnlyAuthoredPairs = new Set<string>(jaOnlyAuthoredPairSlugs);

// Index approval is separate from the existence of localized content.
const approvedPairsByLocale: Partial<Record<Locale, ReadonlySet<string>>> = {
  ja: new Set([...sharedAuthoredPairSlugs, ...jaOnlyAuthoredPairSlugs]),
};

export function isIndexableCompatibilityPair(slug: string, locale: Locale): boolean {
  return approvedPairsByLocale[locale]?.has(slug) ?? false;
}

export function getIndexablePairLocales(slug: string): Locale[] {
  return locales.filter((locale) => isIndexableCompatibilityPair(slug, locale));
}

function isAuthoredPairInLocale(slug: string, locale: Locale): boolean {
  return sharedAuthoredPairs.has(slug) || (locale === 'ja' && jaOnlyAuthoredPairs.has(slug));
}

/** Keep the editorial URL order already used by the compatibility hub. */
export function getAuthoredPairSlug(first: string | undefined, second: string, locale: Locale): string | undefined {
  if (!first) return;
  const a = first.toLowerCase();
  const b = second.toLowerCase();
  return [`${a}-${b}`, `${b}-${a}`].find((slug) => authoredPairs.has(slug) && isAuthoredPairInLocale(slug, locale));
}

export function getIndexablePairSlug(first: string | undefined, second: string, locale: Locale): string | undefined {
  const slug = getAuthoredPairSlug(first, second, locale);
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
