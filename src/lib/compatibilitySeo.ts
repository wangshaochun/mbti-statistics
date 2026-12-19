export const authoredPairSlugs = ['infj-enfp', 'intj-entp', 'istj-esfj', 'intp-entj', 'enfp-intj', 'isfp-esfj', 'estp-isfj', 'infp-enfj'];
const authoredPairs = new Set(authoredPairSlugs);

/** Keep the editorial URL order already used by the compatibility hub. */
export function getAuthoredPairSlug(first: string | undefined, second: string): string | undefined {
  if (!first) return;
  const a = first.toLowerCase();
  const b = second.toLowerCase();
  return [`${a}-${b}`, `${b}-${a}`].find((slug) => authoredPairs.has(slug));
}
