// React automatic JSX runtime is enabled; no default React import needed
import Link from '../components/CrawlSafeLink';
import { ArrowRight, ArrowUpRight, BarChart3, Brain, Check, Heart, Users } from 'lucide-react';
import Seo from '../components/Seo';
import { OrganizationStructuredData, WebPageStructuredData } from '../components/StructuredData';
import TrustNotice from '../components/TrustNotice';
import seoConfig from '../config/seo.config';
import CompatibilityPreview from '../components/CompatibilityPreview';
import BlogPreview from '../components/BlogPreview';
import QuickStartCard from '../components/QuickStartCard';
import TypeTileGrid from '../components/TypeTileGrid';
import { useI18n } from '../i18n';
import { getRegionalStats, getTypeData, getTypeGridData, type TypeGridItem } from '../data/localized';
import { normalizeLocale } from '../i18n/config';

import type { BlogPostMeta } from '../lib/blog';

type HomeProps = {
  latestPosts: BlogPostMeta[];
  typeNames: Record<string, string>;
  gridTypes: TypeGridItem[];
  popularTypes: Array<{ type: string; percentage: string }>;
};

const HomePage = ({ latestPosts, typeNames, gridTypes, popularTypes }: HomeProps) => {
  const { t, localePath, locale } = useI18n();
  const hasCompactHeading = locale === 'en' || locale === 'es' || locale === 'ru';

  const keyFeatures = [
    {
      icon: Brain,
      tone: 'bg-[#fff0e9] text-[#e35328]',
      title: t('home.feature.typesTitle'),
      description: t('home.feature.typesDesc'),
      link: '/types',
    },
    {
      icon: Heart,
      tone: 'bg-[#fdeef3] text-[#d84374]',
      title: t('home.feature.compatibilityTitle'),
      description: t('home.feature.compatibilityDesc'),
      link: '/compatibility',
    },
    {
      icon: BarChart3,
      tone: 'bg-[#eaf2ff] text-[#2f6fd6]',
      title: t('home.feature.statisticsTitle'),
      description: t('home.feature.statisticsDesc'),
      link: '/statistics',
    },
    {
      icon: Users,
      tone: 'bg-[#f0ebff] text-[#6b4de6]',
      title: t('home.feature.charactersTitle'),
      description: t('home.feature.charactersDesc'),
      link: '/characters',
    },
  ];

  const maxPercentage = Math.max(...popularTypes.map((item) => parseFloat(item.percentage)));

  const featuredTypes = [
    {
      type: 'INFP',
      accent: '#169c88',
      description: t('home.featured.infpDesc'),
    },
    {
      type: 'ENFP',
      accent: '#e8972c',
      description: t('home.featured.enfpDesc'),
    },
    {
      type: 'INTJ',
      accent: '#7b5ce6',
      description: t('home.featured.intjDesc'),
    },
  ];

  const proofPoints = ['16 Types', '4 Groups', '6 Languages'];

  return (
    <div className="min-h-screen font-sans text-[var(--ink-strong)]">
      <Seo title={t('home.seoTitle')} description={t('home.seoDescription')} />
      <OrganizationStructuredData
        name={t('meta.organizationName')}
        url={seoConfig.siteUrl}
        description={t('meta.organizationDesc')}
      />
      <WebPageStructuredData
        name={t('home.seoTitle')}
        description={t('home.seoDescription')}
        url={`${seoConfig.siteUrl}${localePath('/')}`}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pb-12 pt-14 sm:pt-16 lg:pb-16 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_at_top,_rgba(242,99,57,0.085),_transparent_62%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-5 hidden h-3.5 w-3.5 border-l border-t border-[var(--brand)]/70 sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-5 hidden h-3.5 w-3.5 border-r border-t border-[var(--brand)]/70 sm:block"
        />

        <div className="shell relative">
          <div className="mx-auto max-w-4xl text-center">
            <p className="g-eyebrow">Personality Atlas · 16 Types</p>
            <h1
              className={`mt-5 font-heading font-extrabold leading-[1.08] tracking-[-0.035em] text-[var(--ink-strong)] [text-wrap:balance] ${
                hasCompactHeading
                  ? 'text-[clamp(2.05rem,4.3vw,3.75rem)]'
                  : 'text-[clamp(2.3rem,4.9vw,4.55rem)]'
              }`}
            >
              <span className="block">{t('home.heroTitle')}</span>
              <span className="mt-1.5 block text-[var(--brand)]">{t('home.heroTitleAccent')}</span>
            </h1>

            <div className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[var(--text-muted)] sm:mt-6 sm:text-[16.5px]">
              <p>{t('home.heroSubtitle1')}</p>
              <p>{t('home.heroSubtitle2')}</p>
            </div>

            <div className="mt-8 sm:mt-9">
              <QuickStartCard items={gridTypes} />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {proofPoints.map((point) => (
                <span key={point} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[var(--brand)]" />
                  {point}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The sixteen types */}
      <section className="pb-14 lg:pb-20">
        <div className="shell">
          <div className="mx-auto max-w-6xl">
            <TypeTileGrid items={gridTypes} ariaLabel={t('home.gridTitle')} />
            <div className="mt-5 flex justify-center">
              <Link
                href="/types"
                className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--brand)] transition-colors hover:text-[var(--brand-dark)]"
              >
                {t('home.viewAllTypes')}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="pb-16 lg:pb-24">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="g-eyebrow">Explore</p>
            <h2 className="mt-3 font-heading text-[clamp(1.9rem,3.3vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--ink-strong)]">
              {t('home.featuresTitle')}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[var(--text-muted)]">
              {t('home.featuresSubtitle')}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {keyFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.link}
                  href={feature.link}
                  className="group flex flex-col rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--brand-line)] hover:shadow-[0_20px_40px_-24px_rgba(80,34,12,0.25)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.tone}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--text-muted)] transition-colors duration-200 group-hover:border-[var(--brand-line)] group-hover:bg-[var(--brand-soft)] group-hover:text-[var(--brand)]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-[17px] font-bold leading-snug tracking-[-0.015em] text-[var(--ink-strong)]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13px] leading-6 text-[var(--text-muted)]">
                    {feature.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--brand)]">
                    {t('home.feature.learnMore')}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular types */}
      <section className="pb-16 lg:pb-24">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="g-eyebrow">{t('nav.statistics')}</p>
            <h2 className="mt-3 font-heading text-[clamp(1.9rem,3.3vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--ink-strong)]">
              {t('home.popularTitle')}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[var(--text-muted)]">
              {t('home.popularSubtitle')}
            </p>
          </div>

          <TrustNotice kind="statistics" compact className="mx-auto mt-6 max-w-4xl" />
          <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-[var(--surface-border)] bg-white p-3 shadow-[0_20px_45px_-32px_rgba(80,34,12,0.22),0_1px_2px_rgba(21,19,18,0.04)] sm:p-5">
            <div className="divide-y divide-[var(--surface-border)]">
              {popularTypes.map((type, index) => {
                const barWidth = Math.round((parseFloat(type.percentage) / maxPercentage) * 100);
                return (
                  <Link
                    key={type.type}
                    href={`/type/${type.type.toLowerCase()}`}
                    className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-2.5 py-4 transition-colors duration-200 hover:bg-[var(--app-bg)] sm:grid-cols-[2.25rem_minmax(0,10rem)_minmax(0,1fr)_auto] sm:gap-5 sm:px-4 sm:py-5"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--brand-soft)] font-heading text-[11px] font-bold text-[var(--brand)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-baseline gap-2">
                        <span className="font-heading text-[19px] font-extrabold leading-none tracking-[-0.02em] text-[var(--ink-strong)] transition-colors duration-200 group-hover:text-[var(--brand)]">
                          {type.type}
                        </span>
                        <span className="truncate text-[12px] text-[var(--text-muted)]">
                          {typeNames[type.type] ?? type.type}
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-2 w-full overflow-hidden rounded-full bg-[#f4efea] sm:block"
                    >
                      <span
                        className="block h-full rounded-full bg-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand-dark)]"
                        style={{ width: `${barWidth}%` }}
                      />
                    </span>
                    <span className="text-right font-heading text-[22px] font-extrabold leading-none tracking-[-0.03em] text-[var(--ink-strong)] tabular-nums sm:text-[26px]">
                      {type.percentage.replace('%', '')}
                      <span className="ml-0.5 font-sans text-[11px] font-medium text-[var(--text-muted)]">%</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/statistics"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--surface-border)] bg-white px-5 py-2.5 text-[13px] font-semibold text-[var(--ink-strong)] shadow-[0_1px_2px_rgba(21,19,18,0.04)] transition-colors duration-200 hover:border-[var(--brand-line)] hover:text-[var(--brand)]"
            >
              {t('home.viewAllStats')}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured deep dives */}
      <section className="pb-16 lg:pb-24">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="g-eyebrow">Close Readings</p>
            <h2 className="mt-3 font-heading text-[clamp(1.9rem,3.3vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--ink-strong)]">
              {t('home.featuredTitle')}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {featuredTypes.map((item) => (
              <Link
                key={item.type}
                href={`/type/${item.type.toLowerCase()}`}
                className="group flex flex-col rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--brand-line)] hover:shadow-[0_20px_40px_-24px_rgba(80,34,12,0.25)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.accent }}
                    />
                    <span className="font-heading text-[20px] font-extrabold leading-none tracking-[-0.02em] text-[var(--ink-strong)] transition-colors duration-200 group-hover:text-[var(--brand)]">
                      {item.type}
                    </span>
                  </span>
                  <span className="rounded-lg bg-[var(--surface-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)]">
                    {typeNames[item.type] ?? item.type}
                  </span>
                </div>
                <p className="mt-4 flex-1 text-[13.5px] leading-6 text-[var(--text-muted)]">
                  {item.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--brand)]">
                  {t('common.viewDetails')}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Compatibility preview */}
      <section className="pb-16 lg:pb-24">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="g-eyebrow">Compatibility</p>
            <h2 className="mt-3 font-heading text-[clamp(1.9rem,3.3vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--ink-strong)]">
              {t('home.compatibilityTitle')}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[var(--text-muted)]">
              {t('home.compatibilitySubtitle')}
            </p>
          </div>
          <div className="mt-10">
            <CompatibilityPreview />
          </div>
        </div>
      </section>

      {/* Journal */}
      {latestPosts.length > 0 && <BlogPreview limit={3} showTitle={true} posts={latestPosts} />}

      {/* Final call to action */}
      <section className="pb-16 lg:pb-24">
        <div className="shell">
          <div className="relative overflow-hidden rounded-[28px] bg-[#151312] px-6 py-14 text-center sm:px-10 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(242,99,57,0.3),_transparent_58%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[#f26339]/10 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="g-eyebrow text-[#ff9d7f]">Free Test</p>
              <h2 className="mt-4 font-heading text-[clamp(1.95rem,4vw,3.15rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-white [text-wrap:balance]">
                {t('home.ctaTitle')}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-7 text-white/65">
                {t('home.ctaSubtitle')}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/diagnostics"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--brand-dark)]"
                >
                  {t('home.heroCtaDiagnostics')}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/compatibility"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/10"
                >
                  {t('home.heroCtaCompatibility')}
                </Link>
              </div>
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
  const { isIndexableBlogPost } = await import('../lib/indexing');
  const latestPosts = getAllBlogMetas(activeLocale).filter((post) => isIndexableBlogPost(post.id, activeLocale)).slice(0, 6);
  const localizedTypes = getTypeData(activeLocale);
  const regionalStats = getRegionalStats(activeLocale);
  const popularTypes = regionalStats.countryStats.slice(0, 4).map((item) => ({
    type: item.type,
    percentage: `${item.percentage}%`,
  }));
  const typeNames: Record<string, string> = {};
  for (const code of Object.keys(localizedTypes)) {
    typeNames[code] = localizedTypes[code]?.name ?? code;
  }
  return {
    props: {
      latestPosts,
      typeNames,
      gridTypes: getTypeGridData(activeLocale),
      popularTypes,
    },
  };
}
