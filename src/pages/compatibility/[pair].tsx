import Seo from '../../components/Seo';
import TrustNotice from '../../components/TrustNotice';
import { BreadcrumbStructuredData } from '../../components/StructuredData';
import seoConfig from '../../config/seo.config';
import Link from 'next/link';
import { ArrowLeft, Heart, Users, Briefcase, AlertTriangle, CheckCircle, TrendingUp, MessageCircle } from 'lucide-react';
import { allTypes } from '../../data/types';
import { getCompatibilityDatabase, getTypeData } from '../../data/localized';
import { CompatibilityDetail } from '../../data/compatibility_pairs';
import { locales, normalizeLocale, type Locale } from '../../i18n/config';
import { useI18n } from '../../i18n';
import { pairDefaultCopy } from '../../i18n/pairDefaults';
import CompatibilityRadar from '../../components/charts/CompatibilityRadar';
import type { TypeInfo } from '../../data/types';

// デフォルトの相性データを生成する関数
function getDefaultCompatibility(
  type1: string,
  type2: string,
  typeData: Record<string, TypeInfo>,
  locale: Locale
): CompatibilityDetail {
  const copy = pairDefaultCopy[locale];
  const t1Data = typeData[type1.toUpperCase()];

  // 相性レベルを判定（タイプコードのみを利用。言語非依存）
  let overallRating = 70;
  let loveRating = 70;
  let friendshipRating = 70;
  let workRating = 70;

  if (t1Data?.compatibility?.excellent.includes(type2.toUpperCase())) {
    overallRating = 90;
    loveRating = 92;
    friendshipRating = 90;
    workRating = 88;
  } else if (t1Data?.compatibility?.good.includes(type2.toUpperCase())) {
    overallRating = 75;
    loveRating = 78;
    friendshipRating = 75;
    workRating = 73;
  } else if (t1Data?.compatibility?.challenging.includes(type2.toUpperCase())) {
    overallRating = 55;
    loveRating = 55;
    friendshipRating = 58;
    workRating = 60;
  }

  return {
    type1: type1.toUpperCase(),
    type2: type2.toUpperCase(),
    overallRating,
    loveCompatibility: {
      rating: loveRating,
      strengths: copy.love.strengths,
      challenges: copy.love.challenges,
      advice: copy.love.advice
    },
    friendshipCompatibility: {
      rating: friendshipRating,
      strengths: copy.friendship.strengths,
      challenges: copy.friendship.challenges,
      advice: copy.friendship.advice
    },
    workCompatibility: {
      rating: workRating,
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

type CompatibilityPairPageProps = {
  pair: string;
  compatibility: CompatibilityDetail;
  typeNames: Record<string, string>;
};

export default function CompatibilityPairPage({ compatibility, typeNames }: CompatibilityPairPageProps) {
  const { t, localePath } = useI18n();
  const { type1, type2 } = compatibility;
  const type1Name = typeNames[type1] ?? type1;
  const type2Name = typeNames[type2] ?? type2;

  const getRatingColor = (rating: number) => {
    if (rating >= 90) return 'text-green-600 bg-green-50 border-green-200';
    if (rating >= 75) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (rating >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getRatingLabel = (rating: number) => {
    if (rating >= 90) return t('typeDetail.excellent');
    if (rating >= 75) return t('typeDetail.good');
    if (rating >= 60) return t('typeDetail.challenging');
    return t('pair.challenges');
  };

  return (
    <div className="min-h-screen py-12">
      <Seo
        title={t('pair.seoTitle', { type1, type2 })}
        description={t('pair.seoDescription', { type1, type2 })}
      />
      <BreadcrumbStructuredData
        items={[
          { name: t('common.home'), url: `${seoConfig.siteUrl}${localePath('/')}` },
          { name: t('nav.compatibility'), url: `${seoConfig.siteUrl}${localePath('/compatibility')}` },
          {
            name: t('pair.title', { type1, type2 }),
            url: `${seoConfig.siteUrl}${localePath(`/compatibility/${type1.toLowerCase()}-${type2.toLowerCase()}`)}`,
          },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link href="/compatibility" className="flex items-center text-purple-600 hover:text-purple-700 transition-colors">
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
            {t('pair.title', { type1, type2 })}
          </h1>

          <div className={`inline-flex items-center px-6 py-3 rounded-full border-2 ${getRatingColor(compatibility.overallRating)}`}>
            <TrendingUp className="w-5 h-5 mr-2" />
            <span className="font-bold">{t('pair.overallRating')}: {compatibility.overallRating}%</span>
          </div>
        </div>

        <TrustNotice kind="compatibility" className="mb-8" />

        {/* Overall Rating */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8 border border-purple-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {getRatingLabel(compatibility.overallRating)}
          </h2>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full transition-all duration-1000"
              style={{ width: `${compatibility.overallRating}%` }}
            />
          </div>
          <div className="flex flex-col md:flex-row items-center gap-8 mt-6">
            <div className="flex-1">
              {compatibility.cognitiveDynamics && (
                <p className="text-gray-700 leading-relaxed">{compatibility.cognitiveDynamics}</p>
              )}
            </div>
            <div className="flex-shrink-0">
              <CompatibilityRadar
                love={compatibility.loveCompatibility.rating}
                friendship={compatibility.friendshipCompatibility.rating}
                work={compatibility.workCompatibility.rating}
                type1={compatibility.type1}
                type2={compatibility.type2}
              />
            </div>
          </div>
        </div>

        {/* Love Compatibility */}
        <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl p-8 shadow-lg mb-8 border border-pink-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-pink-900 flex items-center">
              <Heart className="w-6 h-6 mr-3" />
              {t('pair.love')}
            </h2>
            <div className={`px-4 py-2 rounded-lg border-2 ${getRatingColor(compatibility.loveCompatibility.rating)}`}>
              <span className="font-bold">{compatibility.loveCompatibility.rating}%</span>
            </div>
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
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg mb-8 border border-blue-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-blue-900 flex items-center">
              <Users className="w-6 h-6 mr-3" />
              {t('pair.friendship')}
            </h2>
            <div className={`px-4 py-2 rounded-lg border-2 ${getRatingColor(compatibility.friendshipCompatibility.rating)}`}>
              <span className="font-bold">{compatibility.friendshipCompatibility.rating}%</span>
            </div>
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
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 shadow-lg mb-8 border border-purple-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-purple-900 flex items-center">
              <Briefcase className="w-6 h-6 mr-3" />
              {t('pair.work')}
            </h2>
            <div className={`px-4 py-2 rounded-lg border-2 ${getRatingColor(compatibility.workCompatibility.rating)}`}>
              <span className="font-bold">{compatibility.workCompatibility.rating}%</span>
            </div>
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

        {/* Real Life Example */}
        {compatibility.realLifeExample && (
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8 shadow-lg mb-8 border border-yellow-200">
            <h2 className="text-2xl font-bold text-orange-900 mb-4 flex items-center">
              <Users className="w-6 h-6 mr-3" />
              {t('pair.realLifeExample')}
            </h2>
            <p className="text-gray-700 leading-relaxed">{compatibility.realLifeExample}</p>
          </div>
        )}

        {/* Related Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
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
        pairs.push({ params: { pair: `${type1.toLowerCase()}-${type2.toLowerCase()}` }, locale });
      }
    }
  }
  return { paths: pairs, fallback: false };
}

export async function getStaticProps({ params, locale }: { params: { pair: string }; locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const [type1, type2] = params.pair.split('-');

  const database = getCompatibilityDatabase(activeLocale);
  const key1 = `${type1}-${type2}`;
  const key2 = `${type2}-${type1}`;

  const typeData = getTypeData(activeLocale);
  let compatibility = database[key1] || database[key2];

  if (!compatibility) {
    compatibility = getDefaultCompatibility(type1, type2, typeData, activeLocale);
  }

  const typeNames: Record<string, string> = {};
  for (const type of allTypes) {
    typeNames[type.toUpperCase()] = typeData[type.toUpperCase()]?.name ?? type.toUpperCase();
  }

  return {
    props: {
      pair: params.pair,
      compatibility,
      typeNames,
    },
  };
}
