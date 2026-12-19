import type { CompatibilityDetail } from './compatibility_pairs';
import type { editorialPairSlugs } from '../lib/compatibilitySeo';

export type PairGuide = {
  summary: string;
  cognitiveDynamics: string;
  realLifeExample: string;
} & {
  [Key in 'loveCompatibility' | 'friendshipCompatibility' | 'workCompatibility']: Omit<CompatibilityDetail[Key], 'rating'>;
};

export type PairGuideSlug = (typeof editorialPairSlugs)[number];
export type PairGuides = Record<PairGuideSlug, PairGuide>;
