import Seo from '../../components/Seo';
import { BreadcrumbStructuredData } from '../../components/StructuredData';
import Link from 'next/link';
import { ArrowLeft, GitCompare, CheckCircle, XCircle, Brain, Briefcase, Heart, HelpCircle } from 'lucide-react';
import { allComparisonSlugs } from '../../data/comparisons';
import { getComparisonDatabase, getTypeData } from '../../data/localized';
import { locales, normalizeLocale } from '../../i18n/config';
import { useI18n } from '../../i18n';
import { seoConfig } from '../../config/seo.config';
import CognitiveFunctionStack from '../../components/charts/CognitiveFunctionStack';
import type { TypeComparison } from '../../data/comparisons';

type ComparisonPageProps = {
  comparison: TypeComparison;
  typeNames: Record<string, string>;
};

export default function ComparisonPage({ comparison, typeNames }: ComparisonPageProps) {
  const { t, localePath } = useI18n();
  const type1Name = typeNames[comparison.type1] ?? comparison.type1;
  const type2Name = typeNames[comparison.type2] ?? comparison.type2;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-12">
      <Seo
        title={t('compare.seoTitle', { type1: comparison.type1, type2: comparison.type2 })}
        description={t('compare.seoDescription', { type1: comparison.type1, type2: comparison.type2 })}
      />
      <BreadcrumbStructuredData
        items={[
          { name: t('common.home'), url: `${seoConfig.siteUrl}${localePath('/')}` },
          { name: t('types.comparisonsTitle'), url: `${seoConfig.siteUrl}${localePath('/types')}` },
          { name: `${comparison.type1} vs ${comparison.type2}`, url: `${seoConfig.siteUrl}${localePath(`/compare/${comparison.slug}`)}` }
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link href="/types" className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.backToTypes')}
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-green-600 rounded-2xl mb-6">
            <GitCompare className="w-8 h-8 text-white" />
          </div>
          <div className="flex justify-center items-center gap-6 mb-6">
            <Link href={`/type/${comparison.type1.toLowerCase()}`} className="group">
              <div className="w-32 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                <span className="text-3xl font-bold text-white">{comparison.type1}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center group-hover:text-blue-600">{type1Name}</p>
            </Link>

            <div className="text-3xl font-bold text-gray-400">VS</div>

            <Link href={`/type/${comparison.type2.toLowerCase()}`} className="group">
              <div className="w-32 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                <span className="text-3xl font-bold text-white">{comparison.type2}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2 text-center group-hover:text-green-600">{type2Name}</p>
            </Link>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('compare.title', { type1: comparison.type1, type2: comparison.type2 })}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {comparison.summary}
          </p>
        </div>

        {/* Key Differences */}
        <div className="bg-white rounded-2xl shadow-lg mb-8 border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 p-6">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <GitCompare className="w-6 h-6 mr-3" />
              {t('compare.mainDifferences')}
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {comparison.keyDifferences.map((diff, idx) => (
                <div key={idx} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                  <h3 className="font-bold text-gray-900 mb-3">{diff.aspect}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-xl p-4">
                      <div className="text-sm font-bold text-blue-900 mb-2">{comparison.type1}</div>
                      <p className="text-sm text-gray-700">{diff.type1Trait}</p>
                    </div>
                    <div className="bg-green-50 rounded-xl p-4">
                      <div className="text-sm font-bold text-green-900 mb-2">{comparison.type2}</div>
                      <p className="text-sm text-gray-700">{diff.type2Trait}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cognitive Functions */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg mb-8 border border-purple-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Brain className="w-6 h-6 mr-3 text-purple-600" />
            {t('compare.cognitiveStack')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6">
              <CognitiveFunctionStack type={comparison.type1} functions={comparison.cognitiveFunctions.type1Stack} />
            </div>

            <div className="bg-white rounded-xl p-6">
              <CognitiveFunctionStack type={comparison.type2} functions={comparison.cognitiveFunctions.type2Stack} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-purple-900 mb-3">{t('compare.cognitiveAnalysis')}</h3>
            <p className="text-gray-700 leading-relaxed">{comparison.cognitiveFunctions.analysis}</p>
          </div>
        </div>

        {/* Career Differences */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Briefcase className="w-6 h-6 mr-3 text-blue-600" />
            {t('compare.careerDifferences')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-bold text-blue-900 mb-3">{comparison.type1} · {t('typeDetail.careersTitle')}</h3>
              <ul className="space-y-2">
                {comparison.careerDifferences.type1Careers.map((career, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{career}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-green-900 mb-3">{comparison.type2} · {t('typeDetail.careersTitle')}</h3>
              <ul className="space-y-2">
                {comparison.careerDifferences.type2Careers.map((career, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{career}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-bold text-gray-900 mb-3">{t('compare.overlap')}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {comparison.careerDifferences.overlap.map((career, idx) => (
                <span key={idx} className="px-4 py-2 bg-white rounded-lg text-sm text-gray-700 border border-gray-200">
                  {career}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{comparison.careerDifferences.explanation}</p>
          </div>
        </div>

        {/* Relationship Style */}
        <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl p-8 shadow-lg mb-8 border border-pink-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Heart className="w-6 h-6 mr-3 text-pink-600" />
            {t('compare.relationshipStyle')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-blue-900 mb-3">{comparison.type1} · {t('pair.love')}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{comparison.relationshipStyle.type1Style}</p>
            </div>

            <div className="bg-white rounded-xl p-6">
              <h3 className="font-bold text-green-900 mb-3">{comparison.type2} · {t('pair.love')}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{comparison.relationshipStyle.type2Style}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <h3 className="font-bold text-pink-900 mb-3">{t('compare.mainDifferences')}</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{comparison.relationshipStyle.comparison}</p>
          </div>
        </div>

        {/* Common Misconceptions */}
        <div className="bg-yellow-50 rounded-2xl p-8 shadow-lg mb-8 border border-yellow-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <XCircle className="w-6 h-6 mr-3 text-yellow-600" />
            {t('compare.misconceptions')}
          </h2>
          <ul className="space-y-3">
            {comparison.commonMisconceptions.map((misconception, idx) => (
              <li key={idx} className="flex items-start bg-white rounded-lg p-4">
                <div className="w-6 h-6 rounded-full bg-yellow-400 text-white flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0 mt-0.5">
                  !
                </div>
                <span className="text-sm text-gray-700">{misconception}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* How to Distinguish */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <HelpCircle className="w-6 h-6 mr-3 text-blue-600" />
            {t('compare.howToDistinguish')}
          </h2>
          <div className="space-y-6">
            {comparison.howToDistinguish.map((item, idx) => (
              <div key={idx} className="border-b border-gray-100 pb-6 last:border-b-0 last:pb-0">
                <h3 className="font-bold text-gray-900 mb-4">{item.question}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm text-gray-700">{item.type1Answer}</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4">
                    <p className="text-sm text-gray-700">{item.type2Answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link
            href={`/type/${comparison.type1.toLowerCase()}`}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-blue-100"
          >
            <h3 className="font-bold text-blue-900 mb-2">{t('typeDetail.typeDetailLink', { type: comparison.type1 })}</h3>
            <p className="text-sm text-gray-600">{type1Name}</p>
          </Link>

          <Link
            href={`/type/${comparison.type2.toLowerCase()}`}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-green-100"
          >
            <h3 className="font-bold text-green-900 mb-2">{t('typeDetail.typeDetailLink', { type: comparison.type2 })}</h3>
            <p className="text-sm text-gray-600">{type2Name}</p>
          </Link>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">{t('compare.ctaTitle')}</h3>
          <p className="text-blue-100 mb-6">
            {t('compare.ctaSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/diagnostics"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              {t('compare.ctaButton')}
            </Link>
            <Link
              href="/types"
              className="inline-block px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              {t('common.allTypes')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  const paths = locales.flatMap((locale) =>
    allComparisonSlugs.map((slug) => ({ params: { slug }, locale }))
  );
  return { paths, fallback: false };
}

export async function getStaticProps({ params, locale }: { params: { slug: string }; locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const comparison = getComparisonDatabase(activeLocale)[params.slug];

  if (!comparison) {
    return { notFound: true };
  }

  const typeData = getTypeData(activeLocale);
  const typeNames: Record<string, string> = {};
  for (const type of Object.keys(typeData)) {
    typeNames[type] = typeData[type]?.name ?? type;
  }

  return {
    props: {
      comparison,
      typeNames,
    },
  };
}
