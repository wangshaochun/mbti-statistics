// (file defines Statistics component below)
import { useState } from 'react';
import Link from 'next/link';
import { BarChart3, Users, TrendingUp, Globe, Target, Award, Sparkles } from 'lucide-react';
import Seo from '../components/Seo';
import TrustNotice from '../components/TrustNotice';
import { useI18n } from '../i18n';
import { getCareerStats, getRegionalStats, getTypeData } from '../data/localized';
import { normalizeLocale } from '../i18n/config';
import { globalStatsData, type CareerStat, type RegionalStats } from '../data/statistics';

type StatisticsProps = {
  typeNames: Record<string, string>;
  careerStats: CareerStat[];
  regionalStats: RegionalStats;
};

const Statistics = ({ typeNames, careerStats, regionalStats }: StatisticsProps) => {
  const { t } = useI18n();
  const [selectedView, setSelectedView] = useState<'japan' | 'global' | 'age' | 'career'>('japan');

  const countryStats = regionalStats.countryStats.map((stat) => ({
    ...stat,
    name: typeNames[stat.type] ?? stat.type,
  }));

  const globalStats = globalStatsData.map((stat) => ({
    ...stat,
    name: typeNames[stat.type] ?? stat.type,
  }));

  const getCurrentStats = () => {
    switch (selectedView) {
      case 'japan':
        return countryStats;
      case 'global':
        return globalStats;
      default:
        return countryStats;
    }
  };

  const getTypePercentage = (type: string) => {
    const found = regionalStats.countryStats.find((s) => s.type === type);
    return found ? `${found.percentage}%` : '';
  };

  const categoryRows = [
    {
      label: t('types.category.diplomat'),
      value: regionalStats.categories.diplomat,
      colorClass: 'text-green-600',
    },
    {
      label: t('types.category.explorer'),
      value: regionalStats.categories.explorer,
      colorClass: 'text-orange-600',
    },
    {
      label: t('types.category.analyst'),
      value: regionalStats.categories.analyst,
      colorClass: 'text-purple-600',
    },
    {
      label: t('types.category.sentinel'),
      value: regionalStats.categories.sentinel,
      colorClass: 'text-blue-600',
    },
  ].sort((a, b) => parseFloat(b.value) - parseFloat(a.value));

  const viewOptions = [
    { key: 'japan' as const, label: t('stats.japan'), icon: Globe, description: t('stats.japanDesc') },
    { key: 'global' as const, label: t('stats.global'), icon: Users, description: t('stats.globalDesc') },
    { key: 'career' as const, label: t('stats.career'), icon: Target, description: t('stats.careerDesc') },
  ];

  return (
    <div className="min-h-screen py-12 font-sans">
      <Seo title={t('stats.seoTitle')} description={t('stats.seoDescription')} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 tracking-tight">
            {t('stats.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            {t('stats.subtitle1')}
            <br className="hidden sm:block" />
            {t('stats.subtitle2')}
          </p>
        </div>

        <TrustNotice kind="statistics" className="mb-12" />

        {/* View Selection */}
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {viewOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = selectedView === option.key;
              return (
                <button
                  key={option.key}
                  onClick={() => setSelectedView(option.key)}
                  className={`p-6 rounded-3xl border-2 transition-all text-left group ${
                    isSelected
                      ? 'bg-[#E1F5FE] border-[#4FC3F7] shadow-[0_4px_0_#0288D1] translate-y-[2px]'
                      : 'bg-white border-gray-200 shadow-[0_4px_0_#E0E0E0] hover:-translate-y-1 active:translate-y-[2px] active:shadow-none'
                  }`}
                >
                  <Icon className={`w-8 h-8 mb-3 ${isSelected ? 'text-[#039BE5]' : 'text-gray-400 group-hover:text-[#4FC3F7] transition-colors'}`} />
                  <h3 className={`text-lg font-bold mb-2 ${isSelected ? 'text-[#0277BD]' : 'text-gray-700'}`}>
                    {option.label}
                  </h3>
                  <p className={`text-sm font-medium ${isSelected ? 'text-[#0288D1]' : 'text-gray-500'}`}>{option.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Statistics Display */}
        {selectedView === 'career' ? (
          /* Career Statistics */
          <div id="career-stats" className="mb-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
              <Target className="w-6 h-6 mr-2 text-[#FF8A80]" />
              {t('stats.careerTitle')}
            </h2>
            <div className="space-y-6">
              {careerStats.map((item, index) => (
                <div key={index} className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 hover:border-[#4FC3F7] transition-colors duration-300">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{item.career}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <div className="text-sm font-bold text-gray-500 mr-3 flex items-center">{t('stats.tendencyTypes')}</div>
                    {item.types.map((type) => (
                      <span key={type} className="px-3 py-1 bg-[#E1F5FE] text-[#0277BD] rounded-lg text-sm font-bold border-2 border-[#B3E5FC]">
                        {type}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed font-medium">{item.reason}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Type Distribution */
          <div id="distribution-chart" className="mb-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
              <BarChart3 className="w-6 h-6 mr-2 text-[#4FC3F7]" />
              {selectedView === 'japan' ? t('stats.distributionJapan') : t('stats.distributionGlobal')}
            </h2>
            <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 md:p-10">
              <div className="space-y-6">
                {getCurrentStats().map((stat, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="w-8 text-sm font-bold text-gray-400">#{index + 1}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <Link
                            href={`/type/${stat.type.toLowerCase()}`}
                            className="text-lg font-bold text-gray-800 hover:text-[#4FC3F7] transition-colors"
                          >
                            {stat.type}
                          </Link>
                          <span className="text-sm font-medium text-gray-500 ml-2">{stat.name}</span>
                        </div>
                        <div className="text-xl font-black text-gray-800">{stat.percentage}%</div>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-4 border-2 border-gray-100 overflow-hidden">
                        <div
                          className={`${stat.color} h-full rounded-full transition-all duration-1000 ease-out shadow-[0_2px_0_rgba(0,0,0,0.1)]`}
                          style={{ width: `${(stat.percentage / Math.max(...getCurrentStats().map(s => s.percentage))) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Key Insights (data-driven) */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
            <Sparkles className="w-6 h-6 mr-2 text-[#FFD54F]" />
            {t('stats.insightsTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Most common in current view */}
            <div className="bg-[#E8F5E9] rounded-3xl p-6 border-2 border-[#A5D6A7] shadow-[0_6px_0_#A5D6A7] hover:-translate-y-1 transition-transform duration-300">
              <TrendingUp className="w-10 h-10 text-[#43A047] mb-4" />
              <h3 className="text-lg font-bold text-[#2E7D32] mb-2">{t('stats.mostCommonLabel')}</h3>
              <p className="text-[#388E3C] text-sm font-medium">
                {(() => {
                  const stats = getCurrentStats();
                  const top = stats.reduce((a, b) => (a.percentage > b.percentage ? a : b), stats[0]);
                  return t('stats.mostCommonText', {
                    type: top.type,
                    name: top.name,
                    percentage: top.percentage,
                  });
                })()}
              </p>
            </div>

            {/* Country vs Global highlight */}
            <div className="bg-[#E1F5FE] rounded-3xl p-6 border-2 border-[#81D4FA] shadow-[0_6px_0_#81D4FA] hover:-translate-y-1 transition-transform duration-300">
              <BarChart3 className="w-10 h-10 text-[#039BE5] mb-4" />
              <h3 className="text-lg font-bold text-[#0277BD] mb-2">{t('stats.diffLabel')}</h3>
              <p className="text-[#0288D1] text-sm font-medium">
                {(() => {
                  const local = countryStats.find(s => s.type === regionalStats.diffHighlightType);
                  const gl = globalStats.find(s => s.type === regionalStats.diffHighlightType);
                  if (local && gl) {
                    return t('stats.diffText', { jp: local.percentage, global: gl.percentage });
                  }
                  return t('stats.diffFallback');
                })()}
              </p>
            </div>

            {/* Rare types */}
            <div className="bg-[#F3E5F5] rounded-3xl p-6 border-2 border-[#CE93D8] shadow-[0_6px_0_#CE93D8] hover:-translate-y-1 transition-transform duration-300">
              <Award className="w-10 h-10 text-[#8E24AA] mb-4" />
              <h3 className="text-lg font-bold text-[#7B1FA2] mb-2">{t('stats.rareLabel')}</h3>
              <p className="text-[#8E24AA] text-sm font-medium">
                {(() => {
                  const rares = countryStats
                    .filter(s => s.percentage < regionalStats.rareThreshold)
                    .map(s => s.type);
                  if (rares.length) return t('stats.rareText', { types: rares.join(', ') });
                  return t('stats.rareNone');
                })()}
              </p>
            </div>

            {/* Career insight */}
            <div className="bg-[#FFF3E0] rounded-3xl p-6 border-2 border-[#FFCC80] shadow-[0_6px_0_#FFCC80] hover:-translate-y-1 transition-transform duration-300">
              <Target className="w-10 h-10 text-[#FB8C00] mb-4" />
              <h3 className="text-lg font-bold text-[#EF6C00] mb-2">{t('stats.careerInsightLabel')}</h3>
              <p className="text-[#F57C00] text-sm font-medium">
                {(() => {
                  const topCareer = careerStats[0];
                  return t('stats.careerInsightText', {
                    career: topCareer.career,
                    types: topCareer.types.slice(0, 2).join(', '),
                  });
                })()}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('stats.detailedTitle')}</h2>
          <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <div className="w-2 h-8 bg-[#4FC3F7] rounded-full mr-3"></div>
                  {t('stats.personalityTitle')}
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-[#F0F7F4] rounded-2xl border-2 border-gray-100">
                    <span className="text-gray-700 font-bold">{t('types.dim.ei')}</span>
                    <span className="font-black text-[#4FC3F7]">{regionalStats.dimensions.ei}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-[#F0F7F4] rounded-2xl border-2 border-gray-100">
                    <span className="text-gray-700 font-bold">{t('types.dim.sn')}</span>
                    <span className="font-black text-[#FF8A80]">{regionalStats.dimensions.sn}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-[#F0F7F4] rounded-2xl border-2 border-gray-100">
                    <span className="text-gray-700 font-bold">{t('types.dim.tf')}</span>
                    <span className="font-black text-[#AED581]">{regionalStats.dimensions.tf}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-[#F0F7F4] rounded-2xl border-2 border-gray-100">
                    <span className="text-gray-700 font-bold">{t('types.dim.jp')}</span>
                    <span className="font-black text-[#FFD54F]">{regionalStats.dimensions.jp}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <div className="w-2 h-8 bg-[#FF8A80] rounded-full mr-3"></div>
                  {t('stats.categoryTitle')}
                </h3>
                <div className="space-y-3">
                  {categoryRows.map((row) => (
                    <div key={row.label} className="flex justify-between items-center">
                      <span className="text-gray-700">{row.label}</span>
                      <span className={`font-semibold ${row.colorClass}`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <BarChart3 className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">{t('stats.ctaTitle')}</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              {t('stats.ctaSubtitle')}
            </p>
            <Link
              href="/diagnostics"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              {t('stats.ctaButton')}
            </Link>
          </div>
        </div>

        {/* Featured Type Analysis */}
        <div id="featured-types" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{t('stats.featuredTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { type: 'INFP', percentage: getTypePercentage('INFP'), color: 'bg-green-500', text: 'text-green-600', desc: t('stats.featured.infpDesc') },
              { type: 'ENFP', percentage: getTypePercentage('ENFP'), color: 'bg-blue-500', text: 'text-blue-600', desc: t('stats.featured.enfpDesc') },
              { type: 'INTJ', percentage: getTypePercentage('INTJ'), color: 'bg-purple-500', text: 'text-purple-600', desc: t('stats.featured.intjDesc') },
              { type: 'ISFJ', percentage: getTypePercentage('ISFJ'), color: 'bg-orange-500', text: 'text-orange-600', desc: t('stats.featured.isfjDesc') },
            ].map((item) => (
              <Link key={item.type} href={`/type/${item.type.toLowerCase()}`} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-lg transition-all group">
                <div className="flex items-center mb-3">
                  <div className={`w-12 h-8 ${item.color} rounded-lg flex items-center justify-center mr-3`}>
                    <span className="text-white text-sm font-bold">{item.type}</span>
                  </div>
                  <div className={`${item.text} font-bold text-lg`}>{item.percentage}</div>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {typeNames[item.type] ?? item.type}
                </h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;

export async function getStaticProps({ locale }: { locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const typeData = getTypeData(activeLocale);
  const typeNames: Record<string, string> = {};
  for (const type of Object.keys(typeData)) {
    typeNames[type] = typeData[type]?.name ?? type;
  }
  return {
    props: {
      typeNames,
      careerStats: getCareerStats(activeLocale),
      regionalStats: getRegionalStats(activeLocale),
    },
  };
}
