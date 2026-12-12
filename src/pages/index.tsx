// React automatic JSX runtime is enabled; no default React import needed
import Link from 'next/link';
import { ArrowRight, Heart, Brain, BarChart3, Users, Sparkles, Target } from 'lucide-react';
import TypeGrid from '../components/TypeGrid';
import Seo from '../components/Seo';
import { OrganizationStructuredData, WebPageStructuredData } from '../components/StructuredData';
import CompatibilityPreview from '../components/CompatibilityPreview';
import BlogPreview from '../components/BlogPreview';
import { useI18n } from '../i18n';
import { getTypeData, getTypeGridData, type TypeGridItem } from '../data/localized';
import { normalizeLocale } from '../i18n/config';

import type { BlogPostMeta } from '../lib/blog';

type HomeProps = {
  latestPosts: BlogPostMeta[];
  typeNames: Record<string, string>;
  gridTypes: TypeGridItem[];
};

const HomePage = ({ latestPosts, typeNames, gridTypes }: HomeProps) => {
  const { t, localePath } = useI18n();

  const keyFeatures = [
    {
      icon: Brain,
      title: t('home.feature.typesTitle'),
      description: t('home.feature.typesDesc'),
      link: '/types',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Heart,
      title: t('home.feature.compatibilityTitle'),
      description: t('home.feature.compatibilityDesc'),
      link: '/compatibility',
      color: 'from-rose-500 to-pink-600',
    },
    {
      icon: BarChart3,
      title: t('home.feature.statisticsTitle'),
      description: t('home.feature.statisticsDesc'),
      link: '/statistics',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: Users,
      title: t('home.feature.charactersTitle'),
      description: t('home.feature.charactersDesc'),
      link: '/characters',
      color: 'from-purple-500 to-indigo-600',
    },
  ];

  const popularTypes = [
    { type: 'INFP', percentage: '16.44%' },
    { type: 'ENFP', percentage: '13.79%' },
    { type: 'INTP', percentage: '7.19%' },
    { type: 'ISFJ', percentage: '6.81%' },
  ];

  return (
    <div className="min-h-screen bg-[#F0F7F4] font-sans">
      <Seo title={t('home.seoTitle')} description={t('home.seoDescription')} />
      <OrganizationStructuredData
        name={t('meta.organizationName')}
        url={`https://mbti-aisho.com${localePath('/')}`}
        description={t('meta.organizationDesc')}
      />
      <WebPageStructuredData
        name={t('meta.webpageName')}
        description={t('meta.webpageDesc')}
        url={`https://mbti-aisho.com${localePath('/')}`}
      />
      {/* Hero Section */}
      <section className="bg-[#F0F7F4] py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-10 right-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-[#4FC3F7] rounded-3xl flex items-center justify-center shadow-[0_8px_0_#0288D1] border-2 border-[#0288D1] transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <Users className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 mb-6 tracking-tight drop-shadow-sm">
              {t('home.heroTitle')}
              <span className="block text-3xl lg:text-5xl text-[#7E57C2] mt-4 font-extrabold">
                {t('home.heroTitleAccent')}
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
              {t('home.heroSubtitle1')}
              <br className="hidden sm:block" />
              {t('home.heroSubtitle2')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/diagnostics"
                className="px-8 py-4 bg-[#FF8A80] text-white font-bold rounded-2xl shadow-[0_6px_0_#D32F2F] border-2 border-[#D32F2F] hover:bg-[#FF5252] active:shadow-none active:translate-y-[6px] transition-all duration-200 flex items-center space-x-2 text-lg"
              >
                <Target className="w-6 h-6" />
                <span>{t('home.heroCtaDiagnostics')}</span>
              </Link>
              <Link
                href="/compatibility"
                className="px-8 py-4 bg-white text-gray-700 font-bold rounded-2xl shadow-[0_6px_0_#E0E0E0] border-2 border-gray-200 hover:bg-gray-50 active:shadow-none active:translate-y-[6px] transition-all duration-200 flex items-center space-x-2 text-lg"
              >
                <Heart className="w-6 h-6 text-[#FF8A80]" />
                <span>{t('home.heroCtaCompatibility')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('home.featuresTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
              {t('home.featuresSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  href={feature.link}
                  className="bg-[#F0F7F4] rounded-3xl p-8 shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 hover:shadow-[0_12px_0_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-gray-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-6 font-medium leading-relaxed">{feature.description}</p>
                  <div className="flex items-center text-[#4FC3F7] font-bold group-hover:text-[#0288D1] transition-colors">
                    <span>{t('home.feature.learnMore')}</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Types in Japan */}
      <section className="py-16 bg-[#F0F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('home.popularTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
              {t('home.popularSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {popularTypes.map((type, index) => (
              <Link
                key={index}
                href={`/type/${type.type.toLowerCase()}`}
                className="bg-white rounded-3xl p-8 text-center shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-white hover:border-[#AED581] transition-all group"
              >
                <div className={`inline-block px-4 py-2 rounded-xl text-sm font-bold bg-[#E8F5E9] text-[#2E7D32] mb-4`}>
                  {type.type}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#AED581] transition-colors">
                  {typeNames[type.type] ?? type.type}
                </h3>
                <div className="text-3xl font-extrabold text-[#AED581] drop-shadow-sm">{type.percentage}</div>
                <p className="text-sm text-gray-400 mt-2 font-bold">{t('common.populationRatio')}</p>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/statistics"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-[#AED581] text-white font-bold rounded-2xl shadow-[0_6px_0_#689F38] border-2 border-[#689F38] hover:bg-[#9CCC65] active:shadow-none active:translate-y-[6px] transition-all"
            >
              <BarChart3 className="w-6 h-6" />
              <span>{t('home.viewAllStats')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Type Grid Preview */}
      <section className="py-16 bg-white rounded-[3rem] my-8 mx-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('home.gridTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
              {t('home.gridSubtitle')}
            </p>
          </div>

          <TypeGrid preview={true} items={gridTypes} />

          {/* Popular Type Cards with Internal Links */}
          <div className="mt-16 mb-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">{t('home.featuredTitle')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Link href="/type/infp" className="bg-[#F0F7F4] rounded-3xl p-8 shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 hover:shadow-[0_12px_0_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all group">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-8 bg-[#AED581] rounded-lg flex items-center justify-center mr-4 shadow-sm">
                    <span className="text-white text-sm font-bold">INFP</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 group-hover:text-[#AED581] transition-colors">
                    {typeNames.INFP ?? 'INFP'}
                  </h4>
                </div>
                <p className="text-gray-600 text-sm font-medium leading-relaxed mb-4">{t('home.featured.infpDesc')}</p>
                <div className="text-[#AED581] text-sm font-bold flex items-center">
                  {t('common.viewDetails')} <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>

              <Link href="/type/enfp" className="bg-[#F0F7F4] rounded-3xl p-8 shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 hover:shadow-[0_12px_0_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all group">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-8 bg-[#4FC3F7] rounded-lg flex items-center justify-center mr-4 shadow-sm">
                    <span className="text-white text-sm font-bold">ENFP</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 group-hover:text-[#4FC3F7] transition-colors">
                    {typeNames.ENFP ?? 'ENFP'}
                  </h4>
                </div>
                <p className="text-gray-600 text-sm font-medium leading-relaxed mb-4">{t('home.featured.enfpDesc')}</p>
                <div className="text-[#4FC3F7] text-sm font-bold flex items-center">
                  {t('common.viewDetails')} <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>

              <Link href="/type/intj" className="bg-[#F0F7F4] rounded-3xl p-8 shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 hover:shadow-[0_12px_0_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all group">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-8 bg-[#7E57C2] rounded-lg flex items-center justify-center mr-4 shadow-sm">
                    <span className="text-white text-sm font-bold">INTJ</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 group-hover:text-[#7E57C2] transition-colors">
                    {typeNames.INTJ ?? 'INTJ'}
                  </h4>
                </div>
                <p className="text-gray-600 text-sm font-medium leading-relaxed mb-4">{t('home.featured.intjDesc')}</p>
                <div className="text-[#7E57C2] text-sm font-bold flex items-center">
                  {t('common.viewDetails')} <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Link>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/types"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-[#7E57C2] text-white font-bold rounded-2xl shadow-[0_6px_0_#5E35B1] border-2 border-[#5E35B1] hover:bg-[#673AB7] active:shadow-none active:translate-y-[6px] transition-all"
            >
              <Brain className="w-6 h-6" />
              <span>{t('home.viewAllTypes')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Compatibility Preview */}
      <section className="py-16 bg-[#F0F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('home.compatibilityTitle')}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
              {t('home.compatibilitySubtitle')}
            </p>
          </div>

          <CompatibilityPreview />
        </div>
      </section>

      {/* Blog Preview */}
      <BlogPreview limit={3} showTitle={true} posts={latestPosts} />

      {/* CTA Section */}
      <section className="py-20 bg-[#FF8A80] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="flex justify-center mb-8">
            <Sparkles className="w-16 h-16 text-[#FFD54F] drop-shadow-md" />
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 drop-shadow-sm">{t('home.ctaTitle')}</h2>
          <p className="text-xl mb-10 text-white font-medium opacity-90">{t('home.ctaSubtitle')}</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

// 显式导出以确保 Next.js 使用静态生成（即使内容全是静态）
export async function getStaticProps({ locale }: { locale?: string }) {
  const { getAllBlogMetas } = await import('../lib/blog');
  const activeLocale = normalizeLocale(locale);
  const latestPosts = getAllBlogMetas(activeLocale).slice(0, 6);
  const localizedTypes = getTypeData(activeLocale);
  const codes = ['INFP', 'ENFP', 'INTP', 'ISFJ', 'INTJ', 'ENFJ'];
  const typeNames: Record<string, string> = {};
  for (const code of codes) {
    typeNames[code] = localizedTypes[code]?.name ?? code;
  }
  return { props: { latestPosts, typeNames, gridTypes: getTypeGridData(activeLocale) } };
}
