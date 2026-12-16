import Seo from '../components/Seo';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  Plus,
  TrendingUp,
  Users,
} from 'lucide-react';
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
  const totalCareers = catalog.reduce((sum, category) => sum + category.careers.length, 0);

  const infoItems = [
    {
      icon: TrendingUp,
      title: t('careers.info.bestTitle'),
      description: t('careers.info.bestDesc'),
    },
    {
      icon: Users,
      title: t('careers.info.analysisTitle'),
      description: t('careers.info.analysisDesc'),
    },
    {
      icon: AlertCircle,
      title: t('careers.info.tipsTitle'),
      description: t('careers.info.tipsDesc'),
    },
  ];

  const stats = [
    { label: 'Fields', value: catalog.length },
    { label: 'Roles', value: totalCareers },
    { label: 'Types', value: allTypes.length },
  ];

  return (
    <div className="min-h-screen pb-16 pt-8 font-sans text-[var(--ink)] lg:pb-24 lg:pt-10">
      <Seo title={t('careers.seoTitle')} description={t('careers.seoDescription')} />

      <div className="shell">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/types"
            className="group inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            {t('common.backToTypes')}
          </Link>
          <span className="eyebrow hidden sm:block">Field Notes · No. 01</span>
        </div>

        {/* Masthead */}
        <div className="mt-8 grid gap-10 border-t border-[var(--line-strong)] pt-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-12">
          <div className="lg:col-span-8">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[var(--accent)]" />
              Work &amp; Calling
            </p>
            <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.1rem,4.5vw,4.1rem)] leading-[1.12] tracking-[-0.025em] text-[var(--ink)] [text-wrap:balance]">
              {t('careers.title')}
            </h1>
            <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.95] text-[var(--muted)] sm:text-base">
              {t('careers.subtitle')}
            </p>
          </div>

          <dl className="grid grid-cols-3 border-t border-[var(--line)] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="eyebrow text-[10px]">{stat.label}</dt>
                <dd className="mt-2.5 font-display text-[2rem] leading-none tracking-[-0.02em] text-[var(--ink)] tabular-nums sm:text-[2.35rem]">
                  {String(stat.value).padStart(2, '0')}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Reading notes */}
        <div className="mt-10 grid border-y border-[var(--line-strong)] sm:grid-cols-3">
          {infoItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex gap-4 border-b border-[var(--line)] py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--accent)]">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="text-[13.5px] font-medium leading-6 text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-6 text-[var(--muted)]">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Field index */}
        <nav aria-label="Career fields" className="mt-12">
          <p className="eyebrow">Index</p>
          <div className="mt-4 grid gap-x-8 border-t border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {catalog.map((category, index) => (
              <a
                key={category.name}
                href={`#field-${String(index + 1).padStart(2, '0')}`}
                className="group flex items-baseline gap-3 border-b border-[var(--line)] py-3 text-[13px] leading-6 text-[var(--ink)]/80 transition-colors hover:text-[var(--accent)]"
              >
                <span className="font-display text-xs text-[var(--accent)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{category.name}</span>
              </a>
            ))}
          </div>
        </nav>
      </div>

      {/* Career fields */}
      <div className="shell mt-16 space-y-16 lg:mt-20 lg:space-y-20">
        {catalog.map((category, categoryIndex) => {
          const fieldId = `field-${String(categoryIndex + 1).padStart(2, '0')}`;
          return (
            <section key={category.name} id={fieldId} className="scroll-mt-32">
              <div className="flex items-end justify-between gap-6 border-b border-[var(--line-strong)] pb-4">
                <div className="flex items-baseline gap-4 sm:gap-5">
                  <span className="font-display text-[13px] tracking-[0.06em] text-[var(--accent)]">
                    {String(categoryIndex + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
                    {category.name}
                  </h2>
                </div>
                <span className="shrink-0 font-display text-sm text-[var(--faint)] tabular-nums">
                  {String(category.careers.length).padStart(2, '0')}
                </span>
              </div>

              <div>
                {category.careers.map((career, careerIndex) => (
                  <div
                    key={career.name}
                    className="group -mx-3 grid gap-4 border-b border-[var(--line)] px-3 py-6 transition-colors duration-200 hover:bg-[#f1e9da]/70 sm:-mx-4 sm:px-4 lg:grid-cols-12 lg:items-start lg:gap-6"
                  >
                    <div className="flex items-start gap-3 sm:gap-4 lg:col-span-5">
                      <span className="w-6 shrink-0 pt-1.5 font-display text-[11px] tracking-[0.08em] text-[var(--faint)]">
                        {String(careerIndex + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[1.3rem] leading-snug tracking-[-0.01em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--accent)] sm:text-[1.4rem]">
                          {career.name}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-6 text-[var(--muted)]">
                          {career.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4 pl-9 sm:grid-cols-2 sm:gap-6 lg:col-span-7 lg:pl-0">
                      <div>
                        <p className="flex items-center gap-2 text-[11px] tracking-[0.06em] text-[var(--muted)]">
                          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage)]" />
                          {t('careers.bestTypes')}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {career.bestTypes.map((type) => (
                            <Link
                              key={type}
                              href={`/type/${type.toLowerCase()}`}
                              className="inline-flex items-center rounded-full border border-[#b3bfa2] bg-[#e4eadc] px-2.5 py-1 font-display text-[12.5px] leading-none tracking-[0.02em] text-[#3c4a33] transition-colors duration-200 hover:border-[var(--sage)] hover:bg-[#d8e0cc]"
                            >
                              {type}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="flex items-center gap-2 text-[11px] tracking-[0.06em] text-[var(--muted)]">
                          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ochre)]" />
                          {t('careers.goodTypes')}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {career.goodTypes.map((type) => (
                            <Link
                              key={type}
                              href={`/type/${type.toLowerCase()}`}
                              className="inline-flex items-center rounded-full border border-[var(--line-strong)] bg-transparent px-2.5 py-1 font-display text-[12.5px] leading-none tracking-[0.02em] text-[var(--ink)]/75 transition-colors duration-200 hover:border-[var(--ink)] hover:text-[var(--accent)]"
                            >
                              {type}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Type overview */}
      <section className="paper-band my-20 border-y border-[var(--line)] py-16 lg:my-24 lg:py-20">
        <div className="shell">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">The Sixteen</p>
              <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.85rem,3.2vw,2.7rem)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {t('careers.typeOverviewTitle')}
              </h2>
            </div>
            <Link
              href="/types"
              className="group inline-flex items-center gap-2 self-start text-[13px] text-[var(--accent)] transition-colors hover:text-[var(--accent-deep)] lg:self-auto"
            >
              {t('common.allTypes')}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 border-l border-t border-[var(--line)] sm:grid-cols-4 lg:grid-cols-8">
            {allTypes.map((typeKey) => (
              <Link
                key={typeKey}
                href={`/type/${typeKey}`}
                className="group flex min-h-[86px] flex-col justify-center border-b border-r border-[var(--line)] px-4 py-4 transition-colors duration-200 hover:bg-[#e5dac8]"
              >
                <span className="font-display text-[1.35rem] leading-none tracking-[-0.01em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                  {typeKey.toUpperCase()}
                </span>
                <span className="mt-2 truncate text-[11px] leading-4 text-[var(--muted)]">
                  {typeNames[typeKey.toUpperCase()] || ''}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="shell">
        {/* Detailed career library */}
        <section className="pb-20 lg:pb-24">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Career Library</p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.7rem)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {t('careers.detailedTitle')}
              </h2>
            </div>
            <p className="max-w-xl text-[15px] leading-7 text-[var(--muted)]">
              {t('careers.detailedSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
            {detailedCareers.map((career, index) => (
              <Link
                key={career.slug}
                href={`/career/${career.slug}`}
                className="group flex min-h-[210px] flex-col border-b border-r border-[var(--line)] p-6 transition-colors duration-200 hover:bg-[#f1e9da] lg:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-sm tracking-[0.06em] text-[var(--accent)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex items-center gap-2 text-right text-[10px] uppercase leading-4 tracking-[0.12em] text-[var(--muted)]">
                    <span aria-hidden="true" className="mt-px h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ochre)]" />
                    {career.category}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[1.55rem] leading-tight tracking-[-0.01em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                  {career.name}
                </h3>
                <p className="mt-3 text-[13px] leading-6 text-[var(--muted)]">
                  {t('careers.detailedCardDesc')}
                </p>

                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[12px] text-[var(--accent)]">
                  {t('careers.viewDetail')}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}

            <div className="paper-band flex min-h-[210px] flex-col justify-between border-b border-r border-[var(--line)] p-6 lg:p-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--accent)]">
                <Plus className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-[1.35rem] leading-snug text-[var(--ink)]">
                  {t('careers.moreTitle')}
                </p>
                <p className="mt-2 text-[12.5px] leading-6 text-[var(--muted)]">
                  {t('careers.moreSubtitle')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet call to action */}
        <section className="ink-band relative overflow-hidden rounded-[3px] text-[#f5eee2]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-4 hidden select-none font-display text-[18rem] leading-none text-white/[0.035] lg:block"
          >
            16
          </div>
          <div className="relative flex flex-col gap-8 px-7 py-12 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:py-16">
            <div className="max-w-2xl">
              <p className="eyebrow text-[#d3b18d]">Free Test</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.18] tracking-[-0.02em] text-[#f5eee2]">
                {t('careers.ctaTitle')}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[#cfc4b3]">{t('careers.ctaSubtitle')}</p>
            </div>
            <Link
              href="/diagnostics"
              className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-[#b4552d] px-7 py-3.5 text-sm text-[#fff8ee] transition-colors duration-200 hover:bg-[#c6653a] lg:self-auto"
            >
              {t('careers.ctaButton')}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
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
