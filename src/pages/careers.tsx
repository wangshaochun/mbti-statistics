import Seo from '../components/Seo';
import Link from 'next/link';
import { ArrowLeft, Briefcase, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { allTypes } from '../data/types';
import { getCareerCatalog, getCareerDatabase, getTypeData } from '../data/localized';
import type { CareerCatalogCategory } from '../data/careerCatalog';
import { useI18n } from '../i18n';
import { normalizeLocale } from '../i18n/config';

type CareersProps = {
  catalog: CareerCatalogCategory[];
  typeNames: Record<string, string>;
  detailedCareers: Array<{ slug: string; name: string; category: string }>;
};

export default function CareersPage({ catalog, typeNames, detailedCareers }: CareersProps) {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12">
      <Seo
        title={t('careers.seoTitle')}
        description={t('careers.seoDescription')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link href="/types" className="flex items-center text-purple-600 hover:text-purple-700 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.backToTypes')}
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl mb-6">
            <Briefcase className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('careers.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('careers.subtitle')}
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100">
            <div className="flex items-center mb-3">
              <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
              <h3 className="font-bold text-gray-900">{t('careers.info.bestTitle')}</h3>
            </div>
            <p className="text-sm text-gray-600">
              {t('careers.info.bestDesc')}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100">
            <div className="flex items-center mb-3">
              <Users className="w-6 h-6 text-blue-600 mr-2" />
              <h3 className="font-bold text-gray-900">{t('careers.info.analysisTitle')}</h3>
            </div>
            <p className="text-sm text-gray-600">
              {t('careers.info.analysisDesc')}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100">
            <div className="flex items-center mb-3">
              <AlertCircle className="w-6 h-6 text-orange-600 mr-2" />
              <h3 className="font-bold text-gray-900">{t('careers.info.tipsTitle')}</h3>
            </div>
            <p className="text-sm text-gray-600">
              {t('careers.info.tipsDesc')}
            </p>
          </div>
        </div>

        {/* Career Categories */}
        {catalog.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <div className="w-2 h-8 bg-gradient-to-b from-purple-500 to-blue-600 rounded-full mr-4"></div>
              {category.name}
            </h2>

            <div className="grid grid-cols-1 gap-6">
              {category.careers.map((career, careerIndex) => (
                <div key={careerIndex} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{career.name}</h3>
                      <p className="text-gray-600 mb-4">{career.description}</p>

                      <div className="flex flex-wrap gap-4">
                        <div>
                          <p className="text-sm font-semibold text-green-800 mb-2">{t('careers.bestTypes')}</p>
                          <div className="flex flex-wrap gap-2">
                            {career.bestTypes.map((type, idx) => (
                              <Link
                                key={idx}
                                href={`/type/${type.toLowerCase()}`}
                                className="px-3 py-1 bg-green-100 text-green-800 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
                              >
                                {type}
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-blue-800 mb-2">{t('careers.goodTypes')}</p>
                          <div className="flex flex-wrap gap-2">
                            {career.goodTypes.map((type, idx) => (
                              <Link
                                key={idx}
                                href={`/type/${type.toLowerCase()}`}
                                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
                              >
                                {type}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* MBTI Type Overview */}
        <div className="mt-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl p-8 border border-purple-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            {t('careers.typeOverviewTitle')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {allTypes.map((typeKey) => (
              <Link
                key={typeKey}
                href={`/type/${typeKey}`}
                className="bg-white rounded-lg p-4 text-center hover:shadow-lg transition-all group"
              >
                <div className="text-lg font-bold text-purple-600 group-hover:text-purple-700 mb-1">
                  {typeKey.toUpperCase()}
                </div>
                <div className="text-xs text-gray-600 group-hover:text-gray-700">
                  {typeNames[typeKey.toUpperCase()] || ''}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Detailed Career Pages */}
        <div className="mt-16 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            {t('careers.detailedTitle')}
          </h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            {t('careers.detailedSubtitle')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {detailedCareers.map((career) => (
              <Link
                key={career.slug}
                href={`/career/${career.slug}`}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100 group"
              >
                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600">{career.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{career.category}</p>
                <p className="text-xs text-gray-500">{t('careers.detailedCardDesc')}</p>
              </Link>
            ))}

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-dashed border-blue-300 flex flex-col items-center justify-center">
              <p className="text-sm text-gray-600 text-center mb-2">{t('careers.moreTitle')}</p>
              <p className="text-xs text-gray-500">{t('careers.moreSubtitle')}</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">{t('careers.ctaTitle')}</h3>
            <p className="text-purple-100 mb-6">
              {t('careers.ctaSubtitle')}
            </p>
            <Link
              href="/diagnostics"
              className="inline-block px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              {t('careers.ctaButton')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getStaticProps({ locale }: { locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const typeData = getTypeData(activeLocale);
  const typeNames: Record<string, string> = {};
  for (const type of allTypes) {
    typeNames[type.toUpperCase()] = typeData[type.toUpperCase()]?.name ?? type.toUpperCase();
  }
  const careerDb = getCareerDatabase(activeLocale);
  const detailedCareers = ['software-engineer', 'teacher', 'designer', 'nurse', 'entrepreneur']
    .map((slug) => careerDb[slug])
    .filter(Boolean)
    .map((career) => ({ slug: career.slug, name: career.name, category: career.category }));

  return {
    props: {
      catalog: getCareerCatalog(activeLocale),
      typeNames,
      detailedCareers,
    },
  };
}
