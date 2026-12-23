import type { CompatibilityDetail } from './compatibility_pairs';
import type { authoredPairSlugs, editorialPairSlugs } from '../lib/compatibilitySeo';

export type PairGuide = {
  title?: string;
  summary: string;
  conversationPrompts?: {
    heading: string;
    items: { label: string; prompt: string }[];
  };
  repairGuide?: {
    heading: string;
    intro: string;
    steps: { title: string; text: string }[];
  };
  faq?: {
    heading: string;
    items: { question: string; answer: string }[];
  };
  cognitiveDynamics: string;
  realLifeExample: string;
} & {
  [Key in 'loveCompatibility' | 'friendshipCompatibility' | 'workCompatibility']: Omit<CompatibilityDetail[Key], 'rating'>;
};

export type PairGuides = Record<(typeof editorialPairSlugs)[number], PairGuide>
  & Partial<Record<(typeof authoredPairSlugs)[number], PairGuide>>;
