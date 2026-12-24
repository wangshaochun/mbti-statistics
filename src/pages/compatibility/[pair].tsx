import Seo from '../../components/Seo';
import TrustNotice from '../../components/TrustNotice';
import { BreadcrumbStructuredData } from '../../components/StructuredData';
import seoConfig from '../../config/seo.config';
import Link from '../../components/CrawlSafeLink';
import { ArrowLeft, Heart, Users, Briefcase, AlertTriangle, CheckCircle, MessageCircle } from 'lucide-react';
import { getAuthoredPairSlug, getIndexablePairLocales } from '../../lib/compatibilitySeo';
import { isBlogEnabled } from '../../lib/indexing';
import { allTypes } from '../../data/types';
import { getCompatibilityDatabase, getTypeData } from '../../data/localized';
import type { CompatibilityDetail } from '../../data/compatibility_pairs';
import { getPairGuide } from '../../data/pairGuides';
import type { PairGuide } from '../../data/pairGuideTypes';
import { locales, localizedPath, normalizeLocale, type Locale } from '../../i18n/config';
import { useI18n } from '../../i18n';
import { pairDefaultCopy } from '../../i18n/pairDefaults';


// デフォルトの相性データを生成する関数
function getDefaultCompatibility(
  type1: string,
  type2: string,
  locale: Locale
): QualitativeCompatibility {
  const copy = pairDefaultCopy[locale];

  return {
    type1: type1.toUpperCase(),
    type2: type2.toUpperCase(),
    loveCompatibility: {
      strengths: copy.love.strengths,
      challenges: copy.love.challenges,
      advice: copy.love.advice
    },
    friendshipCompatibility: {

      strengths: copy.friendship.strengths,
      challenges: copy.friendship.challenges,
      advice: copy.friendship.advice
    },
    workCompatibility: {

      strengths: copy.work.strengths,
      challenges: copy.work.challenges,
      advice: copy.work.advice
    },
    cognitiveDynamics: copy.cognitive
      .replace(/\{type1\}/g, type1.toUpperCase())
      .replace(/\{type2\}/g, type2.toUpperCase()),
    realLifeExample: copy.realLife
  };
}

type QualitativeCompatibility = Pick<CompatibilityDetail, 'type1' | 'type2' | 'cognitiveDynamics' | 'realLifeExample'>
  & Pick<PairGuide, 'title' | 'conversationPrompts' | 'repairGuide' | 'faq'> & {
  [Key in 'loveCompatibility' | 'friendshipCompatibility' | 'workCompatibility']: Omit<CompatibilityDetail[Key], 'rating'>;
};

type CompatibilityPairPageProps = {
  canonicalPair: string | null;
  summary: string | null;
  compatibility: QualitativeCompatibility;
  typeNames: Record<string, string>;
  availableLocales: Locale[];
};

export default function CompatibilityPairPage({ compatibility, typeNames, canonicalPair, summary, availableLocales }: CompatibilityPairPageProps) {
  const { t, locale, localePath } = useI18n();
  const { type1, type2, title, conversationPrompts, repairGuide, faq } = compatibility;
  const type1Name = typeNames[type1] ?? type1;
  const type2Name = typeNames[type2] ?? type2;

  const pairPath = `/compatibility/${canonicalPair ?? `${type1.toLowerCase()}-${type2.toLowerCase()}`}`;

  return (
    <div className="min-h-screen py-12">
      <Seo
        title={title ?? t('pair.seoTitle', { type1, type2 })}
        description={summary ?? (canonicalPair ? t('pair.seoDescription', { type1, type2 }) : t('pair.generalGuide'))}
        canonical={pairPath}
        noIndex={!availableLocales.includes(locale)}
        availableLocales={availableLocales}
      />
      <BreadcrumbStructuredData
        items={[
          { name: t('common.home'), url: `${seoConfig.siteUrl}${localePath('/')}` },
          { name: t('nav.compatibility'), url: `${seoConfig.siteUrl}${localePath('/compatibility')}` },
          {
            name: t('pair.title', { type1, type2 }),
            url: `${seoConfig.siteUrl}${localePath(pairPath)}`,
          },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link href="/compatibility#compare-types" className="flex items-center text-purple-600 hover:text-purple-700 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.backToCompatibility')}
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-4 mb-6">
            <Link href={`/type/${type1.toLowerCase()}`} className="group">
              <div className="w-24 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                <span className="text-2xl font-bold text-white">{type1}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2 group-hover:text-purple-600">{type1Name}</p>
            </Link>

            <Heart className="w-10 h-10 text-pink-500" />

            <Link href={`/type/${type2.toLowerCase()}`} className="group">
              <div className="w-24 h-16 bg-gradient-to-br from-pink-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                <span className="text-2xl font-bold text-white">{type2}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2 group-hover:text-pink-600">{type2Name}</p>
            </Link>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {title ?? t('pair.title', { type1, type2 })}
          </h1>

          {(summary || !canonicalPair) && <p className="max-w-3xl mx-auto text-gray-700">{summary ?? t('pair.generalGuide')}</p>}
          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-purple-700">
            <a href="#love" className="underline">{t('pair.love')}</a>
            <a href="#friendship" className="underline">{t('pair.friendship')}</a>
            <a href="#work" className="underline">{t('pair.work')}</a>
            {repairGuide && <a href="#repair-guide" className="underline">{repairGuide.heading}</a>}
            {faq && <a href="#pair-faq" className="underline">{faq.heading}</a>}
            <a href="#type-profiles" className="underline">{t('pair.viewTypes')}</a>
          </div>
        </div>

        <TrustNotice kind="compatibility" className="mb-8" />

        {canonicalPair && <section className="bg-white rounded-2xl p-8 shadow-lg mb-8 border border-purple-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('pair.communication')}</h2>
          <p className="text-gray-700 leading-relaxed">{compatibility.cognitiveDynamics}</p>
        </section>}

        {conversationPrompts && (
          <section aria-labelledby="conversation-prompts" className="mb-8 rounded-2xl border border-purple-100 bg-purple-50 p-6 sm:p-8">
            <h2 id="conversation-prompts" className="mb-4 text-2xl font-bold text-gray-900">{conversationPrompts.heading}</h2>
            <dl className="grid gap-4 md:grid-cols-3">
              {conversationPrompts.items.map(({ label, prompt }) => (
                <div key={label} className="rounded-xl bg-white p-4">
                  <dt className="font-semibold text-gray-900">{label}</dt>
                  <dd className="mt-2 leading-relaxed text-gray-700">{prompt}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Love Compatibility */}
        <div id="love" className="scroll-mt-24 bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl p-8 shadow-lg mb-8 border border-pink-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-pink-900 flex items-center">
              <Heart className="w-6 h-6 mr-3" />
              {t('pair.love')}
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-green-800 mb-3 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                {t('pair.strengths')}
              </h3>
              <ul className="space-y-2">
                {compatibility.loveCompatibility.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <span className="mr-2 text-green-600">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-orange-800 mb-3 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                {t('pair.challenges')}
              </h3>
              <ul className="space-y-2">
                {compatibility.loveCompatibility.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <span className="mr-2 text-orange-600">!</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-purple-800 mb-3 flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('pair.advice')}
            </h3>
            <ul className="space-y-2">
              {compatibility.loveCompatibility.advice.map((advice, idx) => (
                <li key={idx} className="flex items-start text-sm text-gray-700">
                  <span className="mr-2 text-purple-600">→</span>
                  <span>{advice}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Friendship Compatibility */}
        <div id="friendship" className="scroll-mt-24 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg mb-8 border border-blue-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-blue-900 flex items-center">
              <Users className="w-6 h-6 mr-3" />
              {t('pair.friendship')}
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-green-800 mb-3 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                {t('pair.strengths')}
              </h3>
              <ul className="space-y-2">
                {compatibility.friendshipCompatibility.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <span className="mr-2 text-green-600">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-orange-800 mb-3 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                {t('pair.challenges')}
              </h3>
              <ul className="space-y-2">
                {compatibility.friendshipCompatibility.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <span className="mr-2 text-orange-600">!</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-blue-800 mb-3 flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('pair.advice')}
            </h3>
            <ul className="space-y-2">
              {compatibility.friendshipCompatibility.advice.map((advice, idx) => (
                <li key={idx} className="flex items-start text-sm text-gray-700">
                  <span className="mr-2 text-blue-600">→</span>
                  <span>{advice}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Work Compatibility */}
        <div id="work" className="scroll-mt-24 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 shadow-lg mb-8 border border-purple-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-purple-900 flex items-center">
              <Briefcase className="w-6 h-6 mr-3" />
              {t('pair.work')}
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-green-800 mb-3 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                {t('pair.strengths')}
              </h3>
              <ul className="space-y-2">
                {compatibility.workCompatibility.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <span className="mr-2 text-green-600">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-orange-800 mb-3 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                {t('pair.challenges')}
              </h3>
              <ul className="space-y-2">
                {compatibility.workCompatibility.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <span className="mr-2 text-orange-600">!</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-purple-800 mb-3 flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('pair.advice')}
            </h3>
            <ul className="space-y-2">
              {compatibility.workCompatibility.advice.map((advice, idx) => (
                <li key={idx} className="flex items-start text-sm text-gray-700">
                  <span className="mr-2 text-purple-600">→</span>
                  <span>{advice}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Illustrative scenario */}
        {canonicalPair && compatibility.realLifeExample && (
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8 shadow-lg mb-8 border border-yellow-200">
            <h2 className="text-2xl font-bold text-orange-900 mb-4 flex items-center">
              <Users className="w-6 h-6 mr-3" />
              {t('pair.realLifeExample')}
            </h2>
            <p className="text-gray-700 leading-relaxed">{compatibility.realLifeExample}</p>
          </div>
        )}

        {repairGuide && (
          <section id="repair-guide" aria-labelledby="repair-guide-title" className="scroll-mt-24 mb-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-lg sm:p-8">
            <h2 id="repair-guide-title" className="mb-4 text-2xl font-bold text-gray-900">{repairGuide.heading}</h2>
            <p className="mb-5 leading-relaxed text-gray-700">{repairGuide.intro}</p>
            <ol className="list-decimal space-y-4 pl-6 text-gray-800">
              {repairGuide.steps.map(({ title, text }) => (
                <li key={title} className="pl-1">
                  <h3 className="font-bold text-gray-900">{title}</h3>
                  <p className="mt-1 leading-relaxed text-gray-700">{text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {faq && (
          <section id="pair-faq" aria-labelledby="pair-faq-title" className="scroll-mt-24 mb-8 rounded-2xl border border-purple-100 bg-white p-6 shadow-lg sm:p-8">
            <h2 id="pair-faq-title" className="mb-4 text-2xl font-bold text-gray-900">{faq.heading}</h2>
            <div className="space-y-5">
              {faq.items.map(({ question, answer }) => (
                <div key={question}>
                  <h3 className="font-bold text-gray-900">{question}</h3>
                  <p className="mt-1 leading-relaxed text-gray-700">{answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Links */}
        <div id="type-profiles" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link
            href={`/type/${type1.toLowerCase()}`}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-purple-100"
          >
            <h3 className="font-bold text-purple-900 mb-2">{t('typeDetail.typeDetailLink', { type: type1 })}</h3>
            <p className="text-sm text-gray-600">{type1Name}</p>
          </Link>

          <Link
            href={`/type/${type2.toLowerCase()}`}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-pink-100"
          >
            <h3 className="font-bold text-pink-900 mb-2">{t('typeDetail.typeDetailLink', { type: type2 })}</h3>
            <p className="text-sm text-gray-600">{type2Name}</p>
          </Link>
        </div>

        {canonicalPair && isBlogEnabled(locale) && <p className="mb-8 text-center">
          <Link href="/blog/12" className="font-semibold text-purple-700 underline">{t('compat.rankingsGuide')}</Link>
        </p>}

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">{t('pair.ctaTitle')}</h3>
          <p className="text-purple-100 mb-6">
            {t('pair.ctaSubtitle')}
          </p>
          <Link
            href="/diagnostics"
            className="inline-block px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
          >
            {t('pair.ctaButton')}
          </Link>
        </div>
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  const pairs: { params: { pair: string }; locale: string }[] = [];
  for (const locale of locales) {
    for (let i = 0; i < allTypes.length; i++) {
      for (let j = 0; j < allTypes.length; j++) {
        if (i === j) continue;
        const type1 = allTypes[i];
        const type2 = allTypes[j];
        const pair = `${type1}-${type2}`;
        const authored = getAuthoredPairSlug(type1, type2, locale);
        if (authored && authored !== pair) continue;
        pairs.push({ params: { pair }, locale });
      }
    }
  }
  // Let legacy aliases (but not unknown pairs) return an HTTP redirect on demand.
  return { paths: pairs, fallback: 'blocking' as const };
}

export async function getStaticProps({ params, locale }: { params: { pair: string }; locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const match = /^([a-z]{4})-([a-z]{4})$/.exec(params.pair);
  if (!match || match[1] === match[2] || ![match[1], match[2]].every((type) => allTypes.some((valid) => valid === type))) {
    return { notFound: true as const };
  }
  const [, type1, type2] = match;
  const canonicalPair = getAuthoredPairSlug(type1, type2, activeLocale) ?? null;
  if (canonicalPair && canonicalPair !== params.pair) {
    return { redirect: { destination: localizedPath(`/compatibility/${canonicalPair}`, activeLocale), statusCode: 301 as const } };
  }
  const typeData = getTypeData(activeLocale);
  const guide = canonicalPair ? getPairGuide(activeLocale, canonicalPair) : undefined;
  const compatibility = canonicalPair
    ? guide ?? getCompatibilityDatabase(activeLocale)[canonicalPair]
    : getDefaultCompatibility(type1, type2, activeLocale);

  const typeNames: Record<string, string> = {};
  for (const type of allTypes) {
    typeNames[type.toUpperCase()] = typeData[type.toUpperCase()]?.name ?? type.toUpperCase();
  }

  return {
    props: {
      canonicalPair,
      availableLocales: canonicalPair ? getIndexablePairLocales(canonicalPair) : [],
      summary: guide?.summary ?? null,
      compatibility,
      typeNames,
    },
  };
}
