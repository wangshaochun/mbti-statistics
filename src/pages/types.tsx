// React automatic JSX runtime is enabled; import React for types
import React from 'react';
import Link from '../components/CrawlSafeLink';
import TypeGrid from '../components/TypeGrid';
import { Brain, Users, Lightbulb, Heart, LucideProps } from 'lucide-react';
import Seo from '../components/Seo';
import { useI18n } from '../i18n';
import { normalizeLocale, type Locale } from '../i18n/config';
import { getTypeGridData, type TypeGridItem } from '../data/localized';
import { japaneseTypeGuides } from '../data/typeGuides.ja';

const infpDescriptions: Partial<Record<Locale, string>> = {
  en: 'A poetic, kind-hearted altruist known for creativity and idealism.',
  es: 'Un altruista poético y amable, conocido por su creatividad e idealismo.',
  ru: 'Поэтичный и добрый альтруист, творческий и идеалистичный.',
  zh: '富有诗意、善良的利他主义者，以创造力和理想主义著称。',
};

type TypesOverviewProps = {
  gridTypes: TypeGridItem[];
  guideEntries: { type: string; note: string }[];
};

const TypesOverview = ({ gridTypes, guideEntries }: TypesOverviewProps) => {
  const { locale, t } = useI18n();
  const isJapanese = locale === 'ja';
  const typeNames = Object.fromEntries(gridTypes.map(({ type, name }) => [type, name]));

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
    { type: 'INFP', desc: infpDescriptions[locale] ?? t('types.popular.infpDesc'), color: 'bg-[#66BB6A]' },
    { type: 'ENFP', desc: t('types.popular.enfpDesc'), color: 'bg-[#42A5F5]' },
    { type: 'INTJ', desc: t('types.popular.intjDesc'), color: 'bg-[#AB47BC]' },
    { type: 'ISFJ', desc: t('types.popular.isfjDesc'), color: 'bg-[#FFA726]' },
    { type: 'ENFJ', desc: t('types.popular.enfjDesc'), color: 'bg-[#26A69A]' },
    { type: 'INTP', desc: t('types.popular.intpDesc'), color: 'bg-[#5C6BC0]' },
  ];

  return (
    <div className="min-h-screen py-12 font-sans">
      <Seo
        title={t('types.seoTitle')}
        description={isJapanese
          ? 'MBTIの16タイプを名前と4文字コードから探せます。特徴・強み・注意点を読み比べ、ESFJ、ESFP、ESTJ、ISFP、ISTPは恋愛・仕事の場面と似たタイプとの違いも確認できます。'
          : t('types.seoDescription')}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div id="types-overview" className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 tracking-tight">
            {t('types.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            {isJapanese ? '4文字コードやタイプ名から特徴・強み・注意点を探せます。似たタイプで迷ったら、同じ場面で何に先に気づき、何を基準に選ぶかを比べてみましょう。' : (
              <>
                {t('types.subtitle1')}
                <br className="hidden sm:block" />
                {t('types.subtitle2')}
              </>
            )}
          </p>
          {isJapanese && (
            <nav aria-label="タイプ一覧の読み方" className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-[var(--brand-dark)]">
              <Link href="#all-types" className="underline underline-offset-4">全16タイプから探す</Link>
              <Link href="#type-comparisons" className="underline underline-offset-4">似たタイプを比べる</Link>
              <Link href="/statistics#distribution-chart" className="underline underline-offset-4">タイプ分布の参考値と注意点</Link>
            </nav>
          )}
        </div>

        {isJapanese && (
          <section className="mb-16" aria-labelledby="type-guides-heading">
            <h2 id="type-guides-heading" className="mb-3 text-2xl font-bold text-gray-800">恋愛・仕事の場面から読むタイプガイド</h2>
            <p className="mb-5 text-sm leading-relaxed text-gray-600">
              タイプは、相性や仕事の向き不向きを決めるものではありません。場面例を、自分の好みやすれ違いの理由を言葉にするヒントとして使ってみてください。
            </p>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {guideEntries.map(({ type, note }) => (
                <li key={type} className="flex">
                  <Link href={`/type/${type.toLowerCase()}`} className="group w-full rounded-2xl border-2 border-gray-100 bg-white p-4 hover:border-[var(--brand-line)]">
                    <span className="block font-bold text-[var(--brand-dark)] group-hover:underline">{type}（{typeNames[type]}）</span>
                    <span className="mt-2 block text-sm leading-relaxed text-gray-600">{note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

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
          {isJapanese && (
            <p className="mb-8 text-center text-sm leading-7 text-gray-600">
              4文字の意味をまとめて知りたい方は、<Link href="/blog/819" className="font-semibold text-[var(--brand-dark)] underline underline-offset-4">MBTIの4つの指標ガイド</Link>へ。
              略号や主機能・補助機能の組み合わせは、<Link href="/blog/533" className="font-semibold text-[var(--brand-dark)] underline underline-offset-4">8つの心理機能の早見表</Link>で確認できます。
              T/FのFとFe・Fiの違いは、<Link href="/blog/706" className="font-semibold text-[var(--brand-dark)] underline underline-offset-4">FeとFiの比較</Link>をご覧ください。
              色で探している方は、<Link href="/blog/630" className="font-semibold text-[var(--brand-dark)] underline underline-offset-4">16Personalitiesの4色の対応表</Link>で出典と区分を確認できます。
            </p>
          )}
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
                    {isJapanese && <Link href="/blog/693" className="mt-1 inline-block text-sm font-semibold text-[var(--brand-dark)] underline underline-offset-4">SとNの違いを場面で見る</Link>}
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
        <div id="all-types" className="text-center mb-8 scroll-mt-24">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('types.allTitle')}</h2>
          <p className="text-lg text-gray-600 font-medium">{t('types.allSubtitle')}</p>
        </div>

        <TypeGrid items={gridTypes} />

        {/* Type Comparisons */}
        <div id={isJapanese ? 'type-comparisons' : undefined} className="mb-16 scroll-mt-24">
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
        {!isJapanese && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
              <Heart className="w-6 h-6 mr-2 text-[#FF8A80]" />
              {t('types.popularTitle')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularTypes.map((item) => (
                <Link key={item.type} href={`/type/${item.type.toLowerCase()}`} className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-6 hover:border-[#4FC3F7] hover:-translate-y-1 transition-all group">
                  <div className={`w-12 h-8 ${item.color} rounded-lg flex items-center justify-center mb-4 shadow-sm`}>
                    <span className="text-white text-sm font-black">{item.type}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-[#039BE5] transition-colors">
                    {typeNames[item.type] ?? item.type}
                  </h3>
                  <p className="text-gray-600 text-sm font-medium">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TypesOverview;

export async function getStaticProps({ locale }: { locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const guideEntries = activeLocale === 'ja'
    ? Object.entries(japaneseTypeGuides).map(([type, guide]) => ({ type, note: guide.directoryNote }))
    : [];
  return { props: { gridTypes: getTypeGridData(activeLocale), guideEntries } };
}
