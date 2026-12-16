// React automatic JSX runtime is enabled; no default React import needed
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import TypeGrid from '../components/TypeGrid';
import Seo from '../components/Seo';
import { OrganizationStructuredData, WebPageStructuredData } from '../components/StructuredData';
import CompatibilityPreview from '../components/CompatibilityPreview';
import BlogPreview from '../components/BlogPreview';
import PersonalityPlate from '../components/PersonalityPlate';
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
  const { t, localePath, locale } = useI18n();
  const hasCompactDisplayTitle = locale === 'en' || locale === 'es' || locale === 'ru';

  const keyFeatures = [
    {
      title: t('home.feature.typesTitle'),
      description: t('home.feature.typesDesc'),
      link: '/types',
    },
    {
      title: t('home.feature.compatibilityTitle'),
      description: t('home.feature.compatibilityDesc'),
      link: '/compatibility',
    },
    {
      title: t('home.feature.statisticsTitle'),
      description: t('home.feature.statisticsDesc'),
      link: '/statistics',
    },
    {
      title: t('home.feature.charactersTitle'),
      description: t('home.feature.charactersDesc'),
      link: '/characters',
    },
  ];

  const popularTypes = [
    { type: 'INFP', percentage: '16.44%' },
    { type: 'ENFP', percentage: '13.79%' },
    { type: 'INTP', percentage: '7.19%' },
    { type: 'ISFJ', percentage: '6.81%' },
  ];
  const maxPercentage = Math.max(...popularTypes.map((item) => parseFloat(item.percentage)));

  const featuredTypes = [
    {
      type: 'INFP',
      accent: 'var(--sage)',
      description: t('home.featured.infpDesc'),
    },
    {
      type: 'ENFP',
      accent: 'var(--ochre)',
      description: t('home.featured.enfpDesc'),
    },
    {
      type: 'INTJ',
      accent: 'var(--accent)',
      description: t('home.featured.intjDesc'),
    },
  ];

  return (
    <div className="min-h-screen font-sans text-[var(--ink)]">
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

      {/* Cover */}
      <section className="relative overflow-hidden pb-16 pt-12 lg:pb-24 lg:pt-20">
        <div className="shell">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7 lg:pr-6 xl:pr-10">
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[var(--accent)]" />
                Personality Atlas · 16 Types
              </p>
              <h1
                className={`mt-7 font-display leading-[1.1] tracking-[-0.025em] text-[var(--ink)] [text-wrap:balance] ${
                  hasCompactDisplayTitle
                    ? 'text-[clamp(2.05rem,4vw,3.85rem)]'
                    : 'text-[clamp(2.2rem,5.1vw,4.75rem)]'
                }`}
              >
                <span className="block">{t('home.heroTitle')}</span>
                <span className="mt-2 block text-[var(--accent)]">{t('home.heroTitleAccent')}</span>
              </h1>
              <div className="mt-7 max-w-[34rem] text-[15.5px] leading-[1.95] text-[var(--muted)] sm:text-base">
                <p>{t('home.heroSubtitle1')}</p>
                <p className="mt-1">{t('home.heroSubtitle2')}</p>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  href="/diagnostics"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-3.5 text-sm text-[var(--paper)] transition-colors duration-200 hover:bg-[var(--accent)]"
                >
                  {t('home.heroCtaDiagnostics')}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/compatibility"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-7 py-3.5 text-sm text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)] hover:text-[var(--accent)]"
                >
                  {t('home.heroCtaCompatibility')}
                </Link>
              </div>

              <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[var(--line)] pt-5 text-[10px] uppercase tracking-[0.17em] text-[var(--muted)] sm:text-[11px]">
                <span>
                  <span className="mr-2 font-display text-[1.05rem] tracking-normal text-[var(--ink)]">16</span>
                  Types
                </span>
                <span>
                  <span className="mr-2 font-display text-[1.05rem] tracking-normal text-[var(--ink)]">04</span>
                  Groups
                </span>
                <span>
                  <span className="mr-2 font-display text-[1.05rem] tracking-normal text-[var(--ink)]">06</span>
                  Languages
                </span>
                <span className="hidden items-center gap-2 normal-case tracking-normal sm:inline-flex">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--sage)]" />
                  Free personality test
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PersonalityPlate
                typeName={typeNames.INFP ?? 'INFP'}
                description={t('home.featured.infpDesc')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section id="contents" className="pb-20 pt-2 lg:pb-28 lg:pt-4">
        <div className="shell">
          <div className="grid gap-10 border-t border-[var(--line-strong)] pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Contents</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
                {t('home.featuresTitle')}
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-7 text-[var(--muted)]">
                {t('home.featuresSubtitle')}
              </p>
              <div aria-hidden="true" className="mt-8 hidden h-px w-16 bg-[var(--accent)] lg:block" />
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-[var(--line)]">
                {keyFeatures.map((feature, index) => (
                  <Link
                    key={feature.link}
                    href={feature.link}
                    className="group grid grid-cols-[2rem_1fr_auto] items-start gap-4 border-b border-[var(--line)] py-6 transition-colors duration-200 sm:grid-cols-[3rem_1fr_auto] sm:gap-5 sm:py-7"
                  >
                    <span className="pt-1.5 font-display text-[13px] tracking-[0.08em] text-[var(--accent)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[1.4rem] leading-snug tracking-[-0.01em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-[1.55rem]">
                        {feature.title}
                      </span>
                      <span className="mt-2 block max-w-2xl text-[13.5px] leading-7 text-[var(--muted)]">
                        {feature.description}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--ink)] transition-colors duration-200 group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--paper)] sm:h-10 sm:w-10"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular types ledger */}
      <section className="paper-band border-y border-[var(--line)] py-20 lg:py-24">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="eyebrow">Readers&apos; Choice</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
                {t('home.popularTitle')}
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-7 text-[var(--muted)]">
                {t('home.popularSubtitle')}
              </p>
              <Link
                href="/statistics"
                className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-6 py-3 text-[13px] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)] hover:text-[var(--accent)]"
              >
                {t('home.viewAllStats')}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-[var(--line-strong)]">
                {popularTypes.map((type, index) => {
                  const barWidth = Math.round((parseFloat(type.percentage) / maxPercentage) * 100);
                  return (
                    <Link
                      key={type.type}
                      href={`/type/${type.type.toLowerCase()}`}
                      className="group -mx-4 grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-[var(--line)] px-2 py-6 transition-colors duration-200 hover:bg-[#e5dac7]/60 sm:grid-cols-[2.5rem_minmax(0,9rem)_1fr_auto] sm:gap-6 sm:px-4"
                    >
                      <span className="font-display text-[13px] tracking-[0.06em] text-[var(--accent)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[2.25rem] leading-none tracking-[-0.03em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-[2.6rem]">
                          {type.type}
                        </span>
                        <span className="mt-2 block truncate text-[13px] text-[var(--muted)]">
                          {typeNames[type.type] ?? type.type}
                        </span>
                      </span>
                      <span aria-hidden="true" className="hidden h-[2px] w-full bg-[var(--line)] sm:block">
                        <span
                          className="block h-full bg-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent-deep)]"
                          style={{ width: `${barWidth}%` }}
                        />
                      </span>
                      <span className="text-right font-display text-[1.9rem] leading-none tracking-[-0.02em] text-[var(--ink)] tabular-nums sm:text-[2.3rem]">
                        {type.percentage.replace('%', '')}
                        <span className="ml-0.5 font-sans text-xs text-[var(--muted)]">%</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The sixteen types */}
      <section className="py-20 lg:py-28">
        <div className="shell">
          <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">The Sixteen</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {t('home.gridTitle')}
              </h2>
            </div>
            <p className="max-w-xl text-[15px] leading-7 text-[var(--muted)]">
              {t('home.gridSubtitle')}
            </p>
          </div>

          <TypeGrid preview={true} items={gridTypes} />

          <div className="mt-8 flex justify-end">
            <Link
              href="/types"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-[13px] text-[var(--paper)] transition-colors duration-200 hover:bg-[var(--accent)]"
            >
              {t('home.viewAllTypes')}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Featured close readings */}
          <div className="mt-20 lg:mt-28">
            <div className="mb-10">
              <p className="eyebrow">Close Readings</p>
              <h3 className="mt-3 font-display text-[clamp(1.75rem,2.8vw,2.4rem)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {t('home.featuredTitle')}
              </h3>
            </div>

            <div className="grid grid-cols-1 border-t border-[var(--line-strong)] md:grid-cols-3">
              {featuredTypes.map((item, index) => (
                <Link
                  key={item.type}
                  href={`/type/${item.type.toLowerCase()}`}
                  className="group flex flex-col border-b border-[var(--line)] py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-sm tracking-[0.06em] text-[var(--accent)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: item.accent }}
                      />
                      {item.type}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-[2.2rem] leading-none tracking-[-0.03em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                      {item.type}
                    </span>
                    <span className="font-display text-[1.35rem] leading-tight text-[var(--muted)]">
                      {typeNames[item.type] ?? item.type}
                    </span>
                  </div>

                  <p className="mt-4 text-[14px] leading-7 text-[var(--muted)]">{item.description}</p>

                  <span className="mt-7 inline-flex items-center gap-2 text-[13px] text-[var(--accent)]">
                    {t('common.viewDetails')}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compatibility desk */}
      <section className="paper-band border-y border-[var(--line)] py-20 lg:py-24">
        <div className="shell">
          <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Compatibility</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {t('home.compatibilityTitle')}
              </h2>
            </div>
            <p className="max-w-xl text-[15px] leading-7 text-[var(--muted)]">
              {t('home.compatibilitySubtitle')}
            </p>
          </div>

          <CompatibilityPreview />
        </div>
      </section>

      {/* Journal */}
      <BlogPreview limit={3} showTitle={true} posts={latestPosts} />

      {/* Quiet call to action */}
      <section className="ink-band relative overflow-hidden text-[#f5eee2]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-8 hidden select-none font-display text-[24rem] leading-none text-white/[0.035] lg:block"
        >
          16
        </div>
        <div className="shell relative py-20 lg:py-28">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#d3b18d]">Free Test</p>
            <h2 className="mt-5 font-display text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.15] tracking-[-0.02em] text-[#f5eee2]">
              {t('home.ctaTitle')}
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-8 text-[#cfc4b3] sm:text-base">
              {t('home.ctaSubtitle')}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/diagnostics"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#b4552d] px-7 py-3.5 text-sm text-[#fff8ee] transition-colors duration-200 hover:bg-[#c6653a]"
              >
                {t('home.heroCtaDiagnostics')}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/compatibility"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm text-[#f5eee2] transition-colors duration-200 hover:border-white/60"
              >
                {t('home.heroCtaCompatibility')}
              </Link>
            </div>
          </div>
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
