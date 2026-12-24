import React, { useState } from 'react';
import Link from '../components/CrawlSafeLink';
import { Heart, Users, Briefcase, Star, Shield, Zap, Brain, Sparkles, Activity, Flower } from 'lucide-react';
import Seo from '../components/Seo';
import TrustNotice from '../components/TrustNotice';
import { authoredPairSlugs, getAuthoredPairSlug, getIndexablePairSlug, isIndexableCompatibilityPair } from '../lib/compatibilitySeo';
import { getCompatibilityDatabase } from '../data/localized';
import { getPairGuide } from '../data/pairGuides';
import { normalizeLocale } from '../i18n/config';
import { isBlogEnabled } from '../lib/indexing';
import { pairDefaultCopy } from '../i18n/pairDefaults';
import { useI18n } from '../i18n';

type PopularPair = {
  slug: string;
  types: string;
  first: string;
  second: string;
  summary: string;
  details: { love: string; friendship: string; work: string };
  advice: Record<'love' | 'friendship' | 'work', string[]>;
};

type CompatibilityOverviewProps = {
  popularPairs: PopularPair[];
};

const CompatibilityOverview = ({ popularPairs }: CompatibilityOverviewProps) => {
  const { t, locale } = useI18n();
  const [selectedContext, setSelectedContext] = useState<'love' | 'friendship' | 'work'>('love');
  const [selectedType, setSelectedType] = useState<string>('INFJ');
  const [firstType, setFirstType] = useState('INFP');
  const [secondType, setSecondType] = useState('ENFP');

  const compatibilityMatrix = {
    love: {
      ISTJ: { excellent: ['ESFJ', 'ISFJ'], good: ['ESTJ', 'ISTP'], challenging: ['ENFP', 'ENTP'] },
      ISFJ: { excellent: ['ESFJ', 'ISTJ'], good: ['ESTJ', 'ISFP'], challenging: ['ENTP', 'INTP'] },
      ESTJ: { excellent: ['ISFJ', 'ISTJ'], good: ['ESFJ', 'ESTP'], challenging: ['INFP', 'INTP'] },
      ESFJ: { excellent: ['ISTJ', 'ISFJ'], good: ['ESTJ', 'ESFP'], challenging: ['INTP', 'ISTP'] },
      ISTP: { excellent: ['ESTJ', 'ESFJ'], good: ['ISTJ', 'ISFP'], challenging: ['ENFJ', 'ENFJ'] },
      ISFP: { excellent: ['ESFJ', 'ESTJ'], good: ['ISFJ', 'ISTP'], challenging: ['ENTJ', 'ENTP'] },
      ESTP: { excellent: ['ISFJ', 'ISTJ'], good: ['ESFJ', 'ESTJ'], challenging: ['INFJ', 'INTJ'] },
      ESFP: { excellent: ['ISFJ', 'ISTJ'], good: ['ESFJ', 'ESTJ'], challenging: ['INTJ', 'INTP'] },
      INFJ: { excellent: ['ENFP', 'ENTP'], good: ['INFP', 'INTJ'], challenging: ['ESTP', 'ESFP'] },
      INFP: { excellent: ['ENFJ', 'ENTJ'], good: ['INFJ', 'INTP'], challenging: ['ESTJ', 'ESTP'] },
      INTJ: { excellent: ['ENFP', 'ENTP'], good: ['INFJ', 'INTP'], challenging: ['ESFP', 'ESFJ'] },
      INTP: { excellent: ['ENTJ', 'ENFJ'], good: ['INTJ', 'INFP'], challenging: ['ESFJ', 'ESTJ'] },
      ENFP: { excellent: ['INFJ', 'INTJ'], good: ['ENFJ', 'ENTP'], challenging: ['ISTJ', 'ISFJ'] },
      ENFJ: { excellent: ['INFP', 'INTP'], good: ['ENFP', 'INFJ'], challenging: ['ISTP', 'ISTJ'] },
      ENTJ: { excellent: ['INFP', 'INTP'], good: ['INTJ', 'ENTP'], challenging: ['ISFP', 'ISFJ'] },
      ENTP: { excellent: ['INFJ', 'INTJ'], good: ['ENFP', 'INTP'], challenging: ['ISFJ', 'ISTJ'] }
    },
    friendship: {
      ISTJ: { excellent: ['ESTJ', 'ISFJ'], good: ['ISTP', 'ESFJ'], challenging: ['ENFP', 'ENTP'] },
      ISFJ: { excellent: ['ESFJ', 'ISTJ'], good: ['ISFP', 'ESTJ'], challenging: ['ENTP', 'INTP'] },
      ESTJ: { excellent: ['ISTJ', 'ESFJ'], good: ['ESTP', 'ENTJ'], challenging: ['INFP', 'INTP'] },
      ESFJ: { excellent: ['ISFJ', 'ESTJ'], good: ['ESFP', 'ENFJ'], challenging: ['INTJ', 'INTP'] },
      ISTP: { excellent: ['ESTP', 'ISFP'], good: ['ISTJ', 'INTP'], challenging: ['ENFJ', 'INFJ'] },
      ISFP: { excellent: ['ESFP', 'ISTP'], good: ['ISFJ', 'INFP'], challenging: ['ENTJ', 'ESTJ'] },
      ESTP: { excellent: ['ISTP', 'ESFP'], good: ['ESTJ', 'ENTP'], challenging: ['INFJ', 'INTJ'] },
      ESFP: { excellent: ['ISFP', 'ESTP'], good: ['ESFJ', 'ENFP'], challenging: ['INTJ', 'INFJ'] },
      INFJ: { excellent: ['ENFJ', 'INFP'], good: ['INTJ', 'ENFP'], challenging: ['ESTP', 'ESFP'] },
      INFP: { excellent: ['ENFP', 'INFJ'], good: ['INTP', 'ISFP'], challenging: ['ESTJ', 'ENTJ'] },
      INTJ: { excellent: ['ENTJ', 'INTP'], good: ['INFJ', 'ENTP'], challenging: ['ESFP', 'ESFJ'] },
      INTP: { excellent: ['ENTP', 'INTJ'], good: ['INFP', 'ISTP'], challenging: ['ESFJ', 'ESTJ'] },
      ENFP: { excellent: ['INFP', 'ENTP'], good: ['ENFJ', 'INFJ'], challenging: ['ISTJ', 'ISTP'] },
      ENFJ: { excellent: ['INFJ', 'ENFP'], good: ['ESFJ', 'INFP'], challenging: ['ISTP', 'ISTJ'] },
      ENTJ: { excellent: ['INTJ', 'ENTP'], good: ['ESTJ', 'INTP'], challenging: ['ISFP', 'ISFJ'] },
      ENTP: { excellent: ['INTP', 'ENFP'], good: ['INTJ', 'ENTJ'], challenging: ['ISFJ', 'ISFP'] }
    },
    work: {
      ISTJ: { excellent: ['ENFP', 'ENTJ'], good: ['ESTJ', 'ISFJ'], challenging: ['INFP', 'ENTP'] },
      ISFJ: { excellent: ['ENTP', 'ENFJ'], good: ['ESFJ', 'ISTJ'], challenging: ['INTP', 'ENTJ'] },
      ESTJ: { excellent: ['INFP', 'INTP'], good: ['ISTJ', 'ENTJ'], challenging: ['ENFP', 'INFJ'] },
      ESFJ: { excellent: ['INTJ', 'INTP'], good: ['ISFJ', 'ENFJ'], challenging: ['ENTJ', 'ISTP'] },
      ISTP: { excellent: ['ENFJ', 'ESFJ'], good: ['ESTP', 'ISFP'], challenging: ['INFJ', 'ENFP'] },
      ISFP: { excellent: ['ENTJ', 'ESTJ'], good: ['ESFP', 'INFP'], challenging: ['INTJ', 'ENTJ'] },
      ESTP: { excellent: ['INFJ', 'INTJ'], good: ['ISTP', 'ESFP'], challenging: ['INFP', 'ISFJ'] },
      ESFP: { excellent: ['INTJ', 'INFJ'], good: ['ESTP', 'ENFJ'], challenging: ['ISTJ', 'INTP'] },
      INFJ: { excellent: ['ESTP', 'ESFP'], good: ['ENFJ', 'INFP'], challenging: ['ESTJ', 'ISTP'] },
      INFP: { excellent: ['ESTJ', 'ENTJ'], good: ['ENFP', 'INFJ'], challenging: ['ESTP', 'ISTJ'] },
      INTJ: { excellent: ['ESFP', 'ESFJ'], good: ['ENTJ', 'INTP'], challenging: ['ESFJ', 'ISFP'] },
      INTP: { excellent: ['ESFJ', 'ENTJ'], good: ['INTJ', 'ENTP'], challenging: ['ESFP', 'ISFJ'] },
      ENFP: { excellent: ['ISTJ', 'ISFJ'], good: ['ENTP', 'INFJ'], challenging: ['ISTJ', 'ESTJ'] },
      ENFJ: { excellent: ['ISTP', 'INTP'], good: ['ENFP', 'INFJ'], challenging: ['ISTP', 'ISTJ'] },
      ENTJ: { excellent: ['ISFP', 'INFP'], good: ['INTJ', 'ESTJ'], challenging: ['ISFP', 'ISFJ'] },
      ENTP: { excellent: ['ISFJ', 'ISTJ'], good: ['INTP', 'INTJ'], challenging: ['ISFJ', 'ESFJ'] }
    }
  };

  const contexts = [
    { key: 'love' as const, label: t('compat.love'), icon: Heart, color: 'bg-[#FF8A80] border-[#D32F2F] shadow-[#D32F2F]' },
    { key: 'friendship' as const, label: t('compat.friendship'), icon: Users, color: 'bg-[#4FC3F7] border-[#0288D1] shadow-[#0288D1]' },
    { key: 'work' as const, label: t('compat.work'), icon: Briefcase, color: 'bg-[#AED581] border-[#689F38] shadow-[#689F38]' }
  ];

  type Level = 'excellent' | 'good' | 'challenging';
  const getCompatibilityColor = (level: Level): string => {
    switch (level) {
      case 'excellent': return 'bg-[#E8F5E9] border-2 border-[#81C784] text-[#2E7D32] shadow-[0_4px_0_#81C784]';
      case 'good': return 'bg-[#E3F2FD] border-2 border-[#64B5F6] text-[#1565C0] shadow-[0_4px_0_#64B5F6]';
      case 'challenging': return 'bg-[#FFF3E0] border-2 border-[#FFB74D] text-[#EF6C00] shadow-[0_4px_0_#FFB74D]';
    }
  };

  const compatibilityTips = {
    love: [t('compat.tip.love.1'), t('compat.tip.love.2'), t('compat.tip.love.3'), t('compat.tip.love.4')],
    friendship: [t('compat.tip.friendship.1'), t('compat.tip.friendship.2'), t('compat.tip.friendship.3'), t('compat.tip.friendship.4')],
    work: [t('compat.tip.work.1'), t('compat.tip.work.2'), t('compat.tip.work.3'), t('compat.tip.work.4')]
  };

  const compatibilityAnalyses = {
    love: t('compat.analysis.love'),
    friendship: t('compat.analysis.friendship'),
    work: t('compat.analysis.work')
  };

  const allTypes = ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP', 'INFJ', 'INFP', 'INTJ', 'INTP', 'ENFP', 'ENFJ', 'ENTJ', 'ENTP'];

  const pairIcons = [Star, Shield, Zap, Brain, Sparkles, Flower, Activity, Heart];
  const pairGradients = [
    'from-pink-400 to-rose-500',
    'from-green-400 to-teal-500',
    'from-yellow-400 to-orange-500',
    'from-blue-400 to-indigo-500',
    'from-purple-400 to-pink-500',
    'from-red-300 to-pink-400',
    'from-orange-400 to-red-500',
    'from-indigo-400 to-purple-500'
  ];

  const currentContext = contexts.find(c => c.key === selectedContext);
  const distinctTypes = firstType !== secondType;
  const approvedSlug = getIndexablePairSlug(firstType, secondType, locale);
  const selectedPair = popularPairs.find((pair) => pair.slug === getAuthoredPairSlug(firstType, secondType, locale));
  const pickerLinkClass = 'inline-block rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800';

  function selectPair(first: string, second: string) {
    setFirstType(first.toUpperCase());
    setSecondType(second.toUpperCase());
    document.getElementById('compare-types-heading')?.focus();
  }

  return (
    <div className="min-h-screen py-12 font-sans">
      <Seo title={t('compat.seoTitle')} description={t('compat.seoDescription')} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 drop-shadow-sm tracking-tight">
            {t('compat.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            {t('compat.subtitle1')}
            <br className="hidden sm:block" />
            {t('compat.subtitle2')}
          </p>
          <p className="mt-4 text-sm text-gray-700">{t('compat.editorialNote')}</p>
          {locale === 'en' && (
            <Link href="/blog/817" className="mt-4 mr-4 inline-block font-semibold text-purple-700 underline">
              Read the 16-type compatibility chart
            </Link>
          )}
          {isBlogEnabled(locale) && (
            <Link href="/blog/12" className="mt-4 inline-block font-semibold text-purple-700 underline">
              {t('compat.rankingsGuide')}
            </Link>
          )}
        </div>

        <section id="compare-types" aria-labelledby="compare-types-heading" className="mx-auto mb-12 max-w-3xl scroll-mt-24 rounded-3xl border border-purple-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 id="compare-types-heading" tabIndex={-1} className="text-2xl font-bold text-gray-900">{t('compat.pickerTitle')}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {([
              { id: 'first-type', label: t('compat.firstType'), value: firstType, update: setFirstType },
              { id: 'second-type', label: t('compat.secondType'), value: secondType, update: setSecondType },
            ]).map(({ id, label, value, update }) => (
              <label key={id} htmlFor={id} className="flex flex-col gap-2 text-sm font-semibold text-gray-700">
                {label}
                <select id={id} value={value} onChange={(event) => update(event.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900">
                  {allTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </label>
            ))}
          </div>
          <div className="mt-5" aria-live="polite">
            {!distinctTypes ? <p className="text-sm text-gray-700">{t('compat.pickerDistinct')}</p> : approvedSlug ? (
              <Link href={`/compatibility/${approvedSlug}`} prefetch={false} className={pickerLinkClass}>
                {t('pair.title', { type1: firstType, type2: secondType })} — {t('compat.pickerOpenAnalysis')}
              </Link>
            ) : (
              <div data-pair-result className="rounded-xl bg-purple-50 p-4 text-sm text-gray-700">
                <h3 className="font-bold text-gray-900">{t('pair.title', { type1: firstType, type2: secondType })}</h3>
                <p className="mt-2">{selectedPair?.summary ?? t('pair.generalGuide')}</p>
                {contexts.map(({ key, label }) => (
                  <div key={key} className="mt-4">
                    <h4 className="font-semibold">{label}</h4>
                    <ul className="list-disc space-y-1 pl-5">
                      {(selectedPair?.advice[key] ?? pairDefaultCopy[locale][key].advice).map((tip) => <li key={tip}>{tip}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <TrustNotice kind="compatibility" compact className="mb-10" />

        {/* Context Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('compat.contextSelection')}</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            {contexts.map((context) => {
              const Icon = context.icon;
              const isSelected = selectedContext === context.key;
              return (
                <button
                  key={context.key}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedContext(context.key)}
                  className={`flex items-center space-x-3 px-8 py-5 rounded-2xl font-bold text-lg transition-all transform border-2 ${
                    isSelected
                      ? `${context.color} text-white shadow-[0_6px_0_rgba(0,0,0,0.2)] translate-y-[-4px]`
                      : 'bg-white text-gray-600 border-gray-200 shadow-[0_6px_0_#E5E7EB] hover:bg-gray-50'
                  } active:shadow-none active:translate-y-[2px]`}
                >
                  <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-gray-400'}`} />
                  <span>{context.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compatibility Matrix Sample */}
        <div id="compatibility-matrix" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            {t('compat.matrixFor', { context: currentContext?.label ?? '' })}
          </h2>

          {/* Type Selector */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-gray-700 mb-6 text-center">{t('compat.selectTypePrompt')}</h3>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3 max-w-4xl mx-auto">
              {allTypes.map((type) => (
                <button
                  key={type}
                  aria-pressed={selectedType === type}
                  onClick={() => setSelectedType(type)}
                  className={`px-2 py-3 rounded-xl font-bold text-sm transition-all border-2 ${
                    selectedType === type
                      ? 'bg-[#FFD54F] border-[#FFA000] text-gray-900 shadow-[0_4px_0_#FFA000] translate-y-[-2px]'
                      : 'bg-white border-gray-200 text-gray-600 shadow-[0_4px_0_#E5E7EB] hover:bg-gray-50'
                  } active:shadow-none active:translate-y-[2px]`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border-2 border-white p-8">
            <div className="max-w-4xl mx-auto">
              {/* Selected Type Compatibility */}
              <div className="mb-8">
                <div className="flex flex-col md:flex-row items-center justify-center mb-8 gap-4">
                  <div className="w-24 h-16 bg-[#4DB6AC] rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-[0_4px_0_#00897B] border-2 border-[#00897B]">
                    {selectedType}
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold text-gray-800">
                      {t('compat.typePartnerTitle', {
                        type: selectedType,
                        context: selectedContext === 'love'
                          ? t('compat.partnerLove')
                          : selectedContext === 'friendship'
                            ? t('compat.partnerFriendship')
                            : t('compat.partnerWork')
                      })}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.entries(compatibilityMatrix[selectedContext][selectedType as keyof typeof compatibilityMatrix.love]).map(([level, types]) => (
                    <div key={level} className={`p-6 rounded-2xl ${getCompatibilityColor(level as Level)} transition-transform hover:scale-[1.02]`}>
                      <h4 className="font-bold mb-4 text-center text-lg">
                        {level === 'excellent' ? t('typeDetail.excellent') :
                         level === 'good' ? t('typeDetail.good') : t('typeDetail.challenging')}
                      </h4>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {[...new Set(types)].map((compatibleType) => {
                          const className = 'px-4 py-2 bg-white/60 rounded-lg text-sm font-bold hover:bg-white/90 transition-all shadow-sm';
                          const slug = getIndexablePairSlug(selectedType, compatibleType, locale);
                          const href = compatibleType === selectedType ? `/type/${compatibleType.toLowerCase()}`
                            : slug ? `/compatibility/${slug}#${selectedContext}` : undefined;
                          const label = compatibleType === selectedType ? undefined : t('pair.title', { type1: selectedType, type2: compatibleType });
                          return href ? (
                            <Link key={compatibleType} href={href} prefetch={false} aria-label={label} className={className}>{compatibleType}</Link>
                          ) : (
                            <button key={compatibleType} type="button" onClick={() => selectPair(selectedType, compatibleType)} aria-label={label} className={className}>{compatibleType}</button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compatibility Tips */}
        <div id="compatibility-tips" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            {t('compat.tipsFor', { context: currentContext?.label ?? '' })}
          </h2>
          <div className="bg-[#E0F2F1] rounded-3xl p-8 border-2 border-[#B2DFDB] shadow-[0_8px_0_#B2DFDB]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {compatibilityTips[selectedContext].map((tip, index) => (
                <div key={index} className="flex items-start space-x-4 bg-white/50 p-4 rounded-xl">
                  <div className="w-10 h-10 bg-[#26A69A] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-md">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 font-medium text-lg leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Compatibility Analyses */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            {t('compat.analysisFor', { context: currentContext?.label ?? '' })}
          </h2>
          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border-2 border-gray-100 p-8">
            <p className="text-gray-700 whitespace-pre-line leading-loose font-medium">{compatibilityAnalyses[selectedContext]}</p>
          </div>
        </div>

        {/* Popular Compatibility Insights */}
        <div id="popular-pairs" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('compat.popularPatterns')}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {popularPairs.map((pair, index) => {
              const Icon = pairIcons[index % pairIcons.length];
              const gradient = pairGradients[index % pairGradients.length];
              return (
                <div
                  key={pair.slug}
                  className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 overflow-hidden transform transition-all hover:-translate-y-2 hover:shadow-[0_12px_0_rgba(0,0,0,0.05)]"
                >
                  <div className={`w-full h-4 bg-gradient-to-r ${gradient}`}></div>
                  <div className="p-8">
                    <div className="flex items-center mb-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white mr-4 bg-gradient-to-br ${gradient} shadow-md`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-gray-800">{pair.types}</div>
                        <h3 className="text-sm font-bold text-gray-500">{t('compat.popularTitle')}</h3>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-6 font-medium leading-relaxed line-clamp-4">{pair.summary}</p>

                    <div className="mt-6 space-y-4 border-t border-gray-100 pt-6">
                      <div className="bg-rose-50 p-3 rounded-xl">
                        <div className="flex items-center mb-1">
                          <Heart className="w-4 h-4 text-rose-500 mr-2" />
                          <span className="font-bold text-xs text-rose-700">{t('compat.loveShort')}</span>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2">{pair.details.love}</p>
                      </div>

                      <div className="bg-blue-50 p-3 rounded-xl">
                        <div className="flex items-center mb-1">
                          <Users className="w-4 h-4 text-blue-500 mr-2" />
                          <span className="font-bold text-xs text-blue-700">{t('compat.friendshipShort')}</span>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2">{pair.details.friendship}</p>
                      </div>

                      <div className="bg-green-50 p-3 rounded-xl">
                        <div className="flex items-center mb-1">
                          <Briefcase className="w-4 h-4 text-green-500 mr-2" />
                          <span className="font-bold text-xs text-green-700">{t('compat.workShort')}</span>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2">{pair.details.work}</p>
                      </div>
                    </div>

                    <div className="mt-6 text-center">
                      {isIndexableCompatibilityPair(pair.slug, locale) ? (
                        <Link href={`/compatibility/${pair.slug}`} className={pickerLinkClass}>
                          {pair.types} — {t('compat.viewDetailAnalysis')}
                        </Link>
                      ) : (
                        <button type="button" onClick={() => selectPair(pair.first, pair.second)} className={pickerLinkClass}>
                          {pair.types} — {t('compat.pickerTitle')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link href="/types" className="inline-flex items-center px-8 py-4 bg-[#7E57C2] text-white font-bold rounded-2xl shadow-[0_6px_0_#5E35B1] hover:bg-[#673AB7] active:shadow-none active:translate-y-[6px] transition-all border-2 border-[#5E35B1]">
              {t('compat.viewAllPatterns')}
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </Link>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center pb-12">
          <div className="bg-[#FF8A80] rounded-3xl p-10 text-white shadow-[0_10px_0_#D32F2F] border-2 border-[#D32F2F] max-w-4xl mx-auto transform rotate-1 hover:rotate-0 transition-transform">
            <Heart className="w-20 h-20 mx-auto mb-6 text-white drop-shadow-md" />
            <h3 className="text-3xl font-bold mb-6 drop-shadow-sm">{t('compat.ctaTitle2')}</h3>
            <p className="text-white mb-8 max-w-2xl mx-auto text-lg font-medium opacity-90">
              {t('compat.ctaSubtitle2')}
            </p>
            <Link
              href="/diagnostics"
              className="inline-block px-10 py-4 bg-white text-[#D32F2F] font-bold rounded-2xl shadow-[0_6px_0_rgba(0,0,0,0.1)] hover:bg-gray-50 active:shadow-none active:translate-y-[6px] transition-all text-lg"
            >
              {t('compat.ctaButton2')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompatibilityOverview;

export async function getStaticProps({ locale }: { locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const database = getCompatibilityDatabase(activeLocale);
  const popularPairs = authoredPairSlugs
    .map((slug): PopularPair | null => {
      const guide = getPairGuide(activeLocale, slug);
      const data = guide ?? database[slug];
      if (!data) return null;
      return {
        slug,
        types: `${data.type1} × ${data.type2}`,
        first: data.type1,
        second: data.type2,
        summary: guide?.summary ?? data.cognitiveDynamics,
        details: {
          love: data.loveCompatibility.strengths[0] ?? '',
          friendship: data.friendshipCompatibility.strengths[0] ?? '',
          work: data.workCompatibility.strengths[0] ?? '',
        },
        advice: {
          love: data.loveCompatibility.advice,
          friendship: data.friendshipCompatibility.advice,
          work: data.workCompatibility.advice,
        },
      };
    })
    .filter((item): item is PopularPair => item !== null);

  return { props: { popularPairs } };
}
