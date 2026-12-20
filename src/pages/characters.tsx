import { useEffect, useMemo, useState } from 'react';
import Link from '../components/CrawlSafeLink';
import { useRouter } from 'next/router';
import { Gamepad2, Tv, Star, Search } from 'lucide-react';
import Seo from '../components/Seo';
import { getCharacterSeries, getCharacters } from '../data/localized';
import type { CharacterItem, CharacterSeries } from '../data/characters';
import { normalizeLocale } from '../i18n/config';
import { useI18n } from '../i18n';

type CharactersPageProps = {
  series: CharacterSeries[];
  characters: CharacterItem[];
};

const CharacterAnalysis = ({ series, characters }: CharactersPageProps) => {
  const { t } = useI18n();
  const router = useRouter();
  const [selectedSeries, setSelectedSeries] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    if (!router.isReady) return;
    const requested = router.query.series;
    setSelectedSeries(typeof requested === 'string' && series.some(({ key }) => key === requested) ? requested : 'all');
  }, [router.isReady, router.query.series, series]);

  const seriesHref = (key: string) => ({
    pathname: '/characters',
    query: key === 'all' ? {} : { series: key },
    hash: 'character-grid',
  });

  const seriesLabel = useMemo(() => {
    const map: Record<string, string> = {};
    for (const item of series) map[item.key] = item.label;
    return map;
  }, [series]);

  const query = searchTerm.trim().toLowerCase();
  const filteredCharacters = characters.filter(character => {
    const matchesSeries = selectedSeries === 'all' || character.seriesKey === selectedSeries;
    const matchesSearch = [character.name, character.type, character.description, seriesLabel[character.seriesKey]]
      .some((value) => value?.toLowerCase().includes(query));
    return matchesSeries && matchesSearch;
  });

  const getTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      ENFP: 'bg-[#E8F5E9] border-[#A5D6A7] text-[#2E7D32]',
      ENFJ: 'bg-[#E8F5E9] border-[#A5D6A7] text-[#2E7D32]',
      INFP: 'bg-[#E8F5E9] border-[#A5D6A7] text-[#2E7D32]',
      INFJ: 'bg-[#E8F5E9] border-[#A5D6A7] text-[#2E7D32]',
      ENTJ: 'bg-[#F3E5F5] border-[#CE93D8] text-[#7B1FA2]',
      INTJ: 'bg-[#F3E5F5] border-[#CE93D8] text-[#7B1FA2]',
      ENTP: 'bg-[#F3E5F5] border-[#CE93D8] text-[#7B1FA2]',
      INTP: 'bg-[#F3E5F5] border-[#CE93D8] text-[#7B1FA2]',
      ESTJ: 'bg-[#E1F5FE] border-[#81D4FA] text-[#0277BD]',
      ISTJ: 'bg-[#E1F5FE] border-[#81D4FA] text-[#0277BD]',
      ESFJ: 'bg-[#E1F5FE] border-[#81D4FA] text-[#0277BD]',
      ISFJ: 'bg-[#E1F5FE] border-[#81D4FA] text-[#0277BD]',
      ESTP: 'bg-[#FFF3E0] border-[#FFCC80] text-[#EF6C00]',
      ISTP: 'bg-[#FFF3E0] border-[#FFCC80] text-[#EF6C00]',
      ESFP: 'bg-[#FFF3E0] border-[#FFCC80] text-[#EF6C00]',
      ISFP: 'bg-[#FFF3E0] border-[#FFCC80] text-[#EF6C00]',
    };
    return colors[type] || 'bg-gray-100 border-gray-300 text-gray-800';
  };

  const seriesOptions = series.filter((item) => item.key !== 'all');
  const popularSeries = seriesOptions.map((item) => {
    const count = characters.filter((character) => character.seriesKey === item.key).length;
    const emoji = characters.find((character) => character.seriesKey === item.key)?.image ?? '🎬';
    return { ...item, count, emoji };
  });

  return (
    <div className="min-h-screen py-12 font-sans">
      <Seo title={t('chars.seoTitle')} description={t('chars.seoDescription')} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 tracking-tight">
            {t('chars.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            {t('chars.subtitle1')}
            <br className="hidden sm:block" />
            {t('chars.subtitle2')}
          </p>
          <p className="mt-4 text-sm text-gray-600 max-w-2xl mx-auto">{t('chars.editorialNote')}</p>
        </div>

        {/* Filters */}
        <div id="character-grid" className="mb-12 scroll-mt-24">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-center">
            {/* Series Filter */}
            <div className="flex items-center space-x-3 bg-white p-2 rounded-2xl border-2 border-gray-200 shadow-[0_4px_0_#E0E0E0]">
              <Tv className="w-6 h-6 text-[#4FC3F7] ml-2" />
              <select
                value={selectedSeries}
                onChange={(e) => { void router.push(seriesHref(e.target.value), undefined, { shallow: true, scroll: false }); }}
                className="px-4 py-2 border-none bg-transparent focus:ring-0 text-gray-700 font-bold cursor-pointer"
                aria-label={t('chars.filterSeries')}
              >
                {series.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-auto">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder={t('chars.searchPlaceholder')}
                aria-label={t('chars.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-6 py-3 border-2 border-gray-200 rounded-2xl focus:border-[#4FC3F7] focus:ring-0 focus:outline-none w-full sm:w-80 shadow-[0_4px_0_#E0E0E0] font-medium"
              />
            </div>
          </div>
        </div>

        {/* Character Grid */}
        <p className="mb-4 text-center text-sm font-medium text-gray-600" role="status">
          {t('chars.charactersCount', { count: filteredCharacters.length })}
        </p>
        {filteredCharacters.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border-2 border-gray-100 mb-16">
            <p className="text-gray-600 font-medium">{t('chars.noResults')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {filteredCharacters.map((character) => (
              <div key={`${character.seriesKey}:${character.name}`} className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-6 hover:border-[#4FC3F7] hover:-translate-y-1 transition-all duration-300 group">
                <div className="text-center mb-4">
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{character.image}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{character.name}</h3>
                  <div className="text-sm text-gray-500 mb-3 font-medium">{seriesLabel[character.seriesKey]}</div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {character.type.split('/').map((item) => item.trim()).map((type) => (
                      <Link key={type} href={`/type/${type.toLowerCase()}`} className={`rounded-lg border-2 px-3 py-1 text-sm font-bold underline-offset-2 hover:underline focus-visible:underline ${getTypeColor(type)}`}>
                        {type}
                      </Link>
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 text-sm text-center leading-relaxed font-medium">{character.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Popular Series */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
            <Star className="w-6 h-6 mr-2 text-[#FFD54F]" />
            {t('chars.popularSeries')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularSeries.map((item) => (
              <Link
                key={item.key}
                href={seriesHref(item.key)}
                shallow
                aria-current={selectedSeries === item.key ? 'true' : undefined}
                className="bg-white rounded-3xl p-4 shadow-[0_6px_0_#E0E0E0] border-2 border-gray-200 hover:-translate-y-1 active:translate-y-[2px] active:shadow-none transition-all text-center group"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{item.emoji}</div>
                <div className="font-bold text-gray-800 text-sm">{item.label}</div>
                <div className="text-xs text-gray-500 font-medium">{t('chars.charactersCount', { count: item.count })}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Type Distribution */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">{t('chars.distributionTitle')}</h2>
          <p className="mb-6 text-sm text-gray-600 text-center">{t('chars.distributionNote')}</p>
          <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {Array.from(new Set(characters.flatMap(c => c.type.split('/').map(type => type.trim())))).map((type) => {
                const count = characters.filter(c => c.type.split('/').map(item => item.trim()).includes(type)).length;
                return (
                  <Link key={type} href={`/type/${type.toLowerCase()}`} className={`p-3 rounded-2xl border-2 text-center hover:underline focus-visible:underline ${getTypeColor(type)}`}>
                    <div className="font-black text-lg">{type}</div>
                    <div className="text-xs font-bold opacity-80">{t('chars.charactersCount', { count })}</div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Character Insights */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('chars.insightsTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 text-center hover:-translate-y-1 transition-transform duration-300">
              <Star className="w-12 h-12 mx-auto mb-4 text-[#FFD54F]" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">{t('chars.insight1Title')}</h3>
              <p className="text-gray-600 text-sm font-medium leading-relaxed">
                {t('chars.insight1Desc')}
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 text-center hover:-translate-y-1 transition-transform duration-300">
              <Gamepad2 className="w-12 h-12 mx-auto mb-4 text-[#4FC3F7]" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">{t('chars.insight2Title')}</h3>
              <p className="text-gray-600 text-sm font-medium leading-relaxed">
                {t('chars.insight2Desc')}
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 text-center hover:-translate-y-1 transition-transform duration-300">
              <Tv className="w-12 h-12 mx-auto mb-4 text-[#AED581]" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">{t('chars.insight3Title')}</h3>
              <p className="text-gray-600 text-sm font-medium leading-relaxed">
                {t('chars.insight3Desc')}
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-[#7E57C2] rounded-3xl p-10 text-white shadow-[0_8px_0_#512DA8] border-2 border-[#512DA8] relative overflow-hidden">
            <div className="relative z-10">
              <Gamepad2 className="w-16 h-16 mx-auto mb-4 text-[#D1C4E9]" />
              <h3 className="text-3xl font-black mb-4 tracking-tight">{t('chars.ctaTitle2')}</h3>
              <p className="text-[#D1C4E9] mb-8 max-w-2xl mx-auto text-lg font-bold">
                {t('chars.ctaSubtitle2')}
              </p>
              <Link
                href="/diagnostics"
                className="inline-block px-10 py-4 bg-white text-[#7E57C2] font-black rounded-2xl shadow-[0_6px_0_#D1C4E9] border-2 border-[#D1C4E9] hover:bg-gray-50 active:shadow-none active:translate-y-[6px] transition-all text-lg"
              >
                {t('chars.ctaButton2')}
              </Link>
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-white/5 transform skew-y-6"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterAnalysis;

export async function getStaticProps({ locale }: { locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  return {
    props: {
      series: getCharacterSeries(activeLocale),
      characters: getCharacters(activeLocale),
    },
  };
}
