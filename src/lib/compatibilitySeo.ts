export const editorialPairSlugs = ['infp-enfp', 'infp-intj'] as const;
export const authoredPairSlugs = [...editorialPairSlugs, 'infj-enfp', 'intj-entp', 'istj-esfj', 'intp-entj', 'enfp-intj', 'isfp-esfj', 'estp-isfj', 'infp-enfj'];
const authoredPairs = new Set(authoredPairSlugs);

/** Keep the editorial URL order already used by the compatibility hub. */
export function getAuthoredPairSlug(first: string | undefined, second: string): string | undefined {
  if (!first) return;
  const a = first.toLowerCase();
  const b = second.toLowerCase();
  return [`${a}-${b}`, `${b}-${a}`].find((slug) => authoredPairs.has(slug));
}

export function getAuthoredPairsForType(type: string | undefined) {
  const code = type?.toLowerCase();
  return authoredPairSlugs.flatMap((slug) => {
    const [first, second] = slug.split('-');
    if (code !== first && code !== second) return [];
    return [{ slug, first: first.toUpperCase(), second: second.toUpperCase() }];
  });
}
