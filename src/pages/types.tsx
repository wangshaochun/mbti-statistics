// React automatic JSX runtime is enabled; import React for types
import React from 'react';
import Link from 'next/link';
import TypeGrid from '../components/TypeGrid';
import { Brain, Users, Lightbulb, Heart, LucideProps } from 'lucide-react';
import Seo from '../components/Seo';
import { useI18n } from '../i18n';
import { normalizeLocale } from '../i18n/config';
import { getTypeData, getTypeGridData, type TypeGridItem } from '../data/localized';

type TypesOverviewProps = {
  gridTypes: TypeGridItem[];
  typeNames: Record<string, string>;
  typePercentages: Record<string, string>;
};

const TypesOverview = ({ gridTypes, typeNames, typePercentages }: TypesOverviewProps) => {
  const { t } = useI18n();

  const categories = [
    {
      name: t('types.category.analyst'),
      description: t('types.category.analystDesc'),
      types: ['INTJ', 'INTP', 'ENTJ', 'ENTP'],
      color: 'from-purple-500 to-indigo-600',
      iconName: 'Brain',
    },
    {
      name: t('types.category.diplomat'),
      description: t('types.category.diplomatDesc'),
      types: ['INFJ', 'INFP', 'ENFJ', 'ENFP'],
      color: 'from-green-500 to-emerald-600',
      iconName: 'Heart',
    },
    {
      name: t('types.category.sentinel'),
      description: t('types.category.sentinelDesc'),
      types: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'],
      color: 'from-blue-500 to-cyan-600',
      iconName: 'Users',
    },
    {
      name: t('types.category.explorer'),
      description: t('types.category.explorerDesc'),
      types: ['ISTP', 'ISFP', 'ESTP', 'ESFP'],
      color: 'from-orange-500 to-red-600',
      iconName: 'Lightbulb',
    },
  ];

  const comparisons = [
    { slug: 'infp-infj', title: 'INFP vs INFJ', desc: t('types.compare.infpInfj') },
    { slug: 'intj-entj', title: 'INTJ vs ENTJ', desc: t('types.compare.intjEntj') },
    { slug: 'enfp-enfj', title: 'ENFP vs ENFJ', desc: t('types.compare.enfpEnfj') },
    { slug: 'istj-isfj', title: 'ISTJ vs ISFJ', desc: t('types.compare.istjIsfj') },
    { slug: 'intp-intj', title: 'INTP vs INTJ', desc: t('types.compare.intpIntj') },
    { slug: 'isfp-infp', title: 'ISFP vs INFP', desc: t('types.compare.isfpInfp') },
  ];

  const popularTypes = [
    { type: 'INFP', percentage: typePercentages.INFP ?? '16.44%', desc: t('types.popular.infpDesc'), color: 'bg-[#66BB6A]', text: 'text-[#43A047]' },
    { type: 'ENFP', percentage: typePercentages.ENFP ?? '13.79%', desc: t('types.popular.enfpDesc'), color: 'bg-[#42A5F5]', text: 'text-[#1E88E5]' },
    { type: 'INTJ', percentage: typePercentages.INTJ ?? '3.69%', desc: t('types.popular.intjDesc'), color: 'bg-[#AB47BC]', text: 'text-[#8E24AA]' },
    { type: 'ISFJ', percentage: typePercentages.ISFJ ?? '6.81%', desc: t('types.popular.isfjDesc'), color: 'bg-[#FFA726]', text: 'text-[#FB8C00]' },
    { type: 'ENFJ', percentage: typePercentages.ENFJ ?? '5.59%', desc: t('types.popular.enfjDesc'), color: 'bg-[#26A69A]', text: 'text-[#00897B]' },
    { type: 'INTP', percentage: typePercentages.INTP ?? '7.19%', desc: t('types.popular.intpDesc'), color: 'bg-[#5C6BC0]', text: 'text-[#3949AB]' },
  ];

  return (
    <div className="min-h-screen py-12 font-sans">
      <Seo title={t('types.seoTitle')} description={t('types.seoDescription')} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div id="types-overview" className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 tracking-tight">
            {t('types.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            {t('types.subtitle1')}
            <br className="hidden sm:block" />
            {t('types.subtitle2')}
          </p>
        </div>

        {/* Categories Overview */}
        <div id="categories" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
            <Users className="w-6 h-6 mr-2 text-[#4FC3F7]" />
            {t('types.categoriesTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const iconMap: Record<string, React.ComponentType<LucideProps>> = {
                Brain,
                Users,
                Lightbulb,
                Heart,
              };
              const Icon = category.iconName ? iconMap[category.iconName] ?? null : null;
              return (
                <div key={index} className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-6 hover:-translate-y-1 transition-transform duration-300">
                  <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mb-4 shadow-md`}>
                    {Icon ? <Icon className="w-6 h-6 text-white" /> : null}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed font-medium">{category.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {category.types.map((type: string) => (
                      <Link
                        key={type}
                        href={`/type/${type.toLowerCase()}`}
                        className="px-3 py-1 bg-[#F0F7F4] text-gray-700 text-xs rounded-lg font-bold border-2 border-gray-200 hover:bg-white hover:border-[#4FC3F7] hover:text-[#0277BD] transition-all"
                      >
                        {type}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MBTI Basics */}
        <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 md:p-10 mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
            <Brain className="w-6 h-6 mr-2 text-[#7E57C2]" />
            {t('types.whatIsTitle')}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <div className="w-2 h-8 bg-[#7E57C2] rounded-full mr-3"></div>
                {t('types.dimensionsTitle')}
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-[#F0F7F4] rounded-2xl border-2 border-gray-100">
                  <div className="w-10 h-10 bg-[#42A5F5] rounded-xl flex items-center justify-center text-white font-black text-sm shadow-[0_4px_0_#1E88E5]">E/I</div>
                  <div>
                    <div className="font-bold text-gray-800">{t('types.dim.ei')}</div>
                    <div className="text-gray-500 text-sm font-medium">{t('types.dim.eiDesc')}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-[#F0F7F4] rounded-2xl border-2 border-gray-100">
                  <div className="w-10 h-10 bg-[#66BB6A] rounded-xl flex items-center justify-center text-white font-black text-sm shadow-[0_4px_0_#388E3C]">S/N</div>
                  <div>
                    <div className="font-bold text-gray-800">{t('types.dim.sn')}</div>
                    <div className="text-gray-500 text-sm font-medium">{t('types.dim.snDesc')}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-[#F0F7F4] rounded-2xl border-2 border-gray-100">
                  <div className="w-10 h-10 bg-[#AB47BC] rounded-xl flex items-center justify-center text-white font-black text-sm shadow-[0_4px_0_#7B1FA2]">T/F</div>
                  <div>
                    <div className="font-bold text-gray-800">{t('types.dim.tf')}</div>
                    <div className="text-gray-500 text-sm font-medium">{t('types.dim.tfDesc')}</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-[#F0F7F4] rounded-2xl border-2 border-gray-100">
                  <div className="w-10 h-10 bg-[#FFA726] rounded-xl flex items-center justify-center text-white font-black text-sm shadow-[0_4px_0_#F57C00]">J/P</div>
                  <div>
                    <div className="font-bold text-gray-800">{t('types.dim.jp')}</div>
                    <div className="text-gray-500 text-sm font-medium">{t('types.dim.jpDesc')}</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <div className="w-2 h-8 bg-[#FF8A80] rounded-full mr-3"></div>
                {t('types.usageTitle')}
              </h3>
              <ul className="space-y-4">
                {([
                  { key: 'types.usage.self', color: 'bg-[#42A5F5]', bg: 'bg-[#FFF3E0]', border: 'border-[#FFE0B2]' },
                  { key: 'types.usage.relationships', color: 'bg-[#66BB6A]', bg: 'bg-[#E8F5E9]', border: 'border-[#C8E6C9]' },
                  { key: 'types.usage.teamwork', color: 'bg-[#AB47BC]', bg: 'bg-[#F3E5F5]', border: 'border-[#E1BEE7]' },
                  { key: 'types.usage.career', color: 'bg-[#FFA726]', bg: 'bg-[#FFF8E1]', border: 'border-[#FFECB3]' },
                  { key: 'types.usage.communication', color: 'bg-[#EF5350]', bg: 'bg-[#FFEBEE]', border: 'border-[#FFCDD2]' },
                ] as const).map((item) => (
                  <li key={item.key} className={`flex items-center space-x-3 p-3 ${item.bg} rounded-xl border-2 ${item.border}`}>
                    <div className={`w-3 h-3 ${item.color} rounded-full shadow-sm`}></div>
                    <span className="font-bold text-gray-700">{t(item.key)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* All Types Grid */}
        <div id="all-types" className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('types.allTitle')}</h2>
          <p className="text-lg text-gray-600 font-medium">{t('types.allSubtitle')}</p>
        </div>

        <TypeGrid items={gridTypes} />

        {/* Type Comparisons */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">{t('types.comparisonsTitle')}</h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            {t('types.comparisonsSubtitle')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {comparisons.map((comparison) => (
              <Link key={comparison.slug} href={`/compare/${comparison.slug}`} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-blue-600">{comparison.title}</h3>
                <p className="text-sm text-gray-600">{comparison.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 mb-16">
          <div className="bg-[#4FC3F7] rounded-3xl p-10 text-white shadow-[0_8px_0_#0288D1] border-2 border-[#0288D1] relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-4 tracking-tight">{t('types.ctaTitle')}</h3>
              <p className="text-white/90 mb-8 text-lg font-bold">{t('types.ctaSubtitle')}</p>
              <Link
                href="/diagnostics"
                className="inline-block px-10 py-4 bg-white text-[#0277BD] font-black rounded-2xl shadow-[0_6px_0_#B3E5FC] border-2 border-[#B3E5FC] hover:bg-gray-50 active:shadow-none active:translate-y-[6px] transition-all text-lg"
              >
                {t('types.ctaButton')}
              </Link>
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-white/10 transform -skew-x-12"></div>
          </div>
        </div>

        {/* Related Type Recommendations */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
            <Heart className="w-6 h-6 mr-2 text-[#FF8A80]" />
            {t('types.popularTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularTypes.map((item) => (
              <Link key={item.type} href={`/type/${item.type.toLowerCase()}`} className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-6 hover:border-[#4FC3F7] hover:-translate-y-1 transition-all group">
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-8 ${item.color} rounded-lg flex items-center justify-center mr-3 shadow-sm`}>
                    <span className="text-white text-sm font-black">{item.type}</span>
                  </div>
                  <div className={`${item.text} text-sm font-bold`}>{item.percentage}</div>
                </div>
                <h4 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-[#039BE5] transition-colors">
                  {typeNames[item.type] ?? item.type}
                </h4>
                <p className="text-gray-600 text-sm font-medium">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypesOverview;

export async function getStaticProps({ locale }: { locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const localizedTypes = getTypeData(activeLocale);
  const typeNames: Record<string, string> = {};
  const typePercentages: Record<string, string> = {};
  for (const type of ['INFP', 'ENFP', 'INTJ', 'ISFJ', 'ENFJ', 'INTP']) {
    typeNames[type] = localizedTypes[type]?.name ?? type;
    typePercentages[type] = localizedTypes[type]?.percentage ?? '';
  }
  return {
    props: {
      gridTypes: getTypeGridData(activeLocale),
      typeNames,
      typePercentages,
    },
  };
}
