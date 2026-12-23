import Link from '../components/CrawlSafeLink';
import { BarChart3, Target } from 'lucide-react';
import Seo from '../components/Seo';
import { referenceDataAnchor, statisticsGuidance, trustContent } from '../data/trustPages';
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
  const { t, locale, meta } = useI18n();
  const guidance = statisticsGuidance[locale];
  const percent = new Intl.NumberFormat(meta.dateLocale, { style: 'percent', maximumFractionDigits: 2 });
  const formatPercentage = (value: number) => percent.format(value / 100);
  const sum = (rows: RegionalStats['countryStats']) => rows.reduce((total, row) => total + row.percentage, 0);

  const countryStats = regionalStats.countryStats.map((stat) => ({
    ...stat,
    name: typeNames[stat.type] ?? stat.type,
  }));

  const globalStats = globalStatsData.map((stat) => ({
    ...stat,
    name: typeNames[stat.type] ?? stat.type,
  }));

  const sumMatching = (matcher: RegExp) => sum(countryStats.filter(({ type }) => matcher.test(type)));
  const dimensionRows = [
    { label: t('types.dim.ei'), values: [sumMatching(/^E/), sumMatching(/^I/)] },
    { label: t('types.dim.sn'), values: [sumMatching(/^.S/), sumMatching(/^.N/)] },
    { label: t('types.dim.tf'), values: [sumMatching(/^..T/), sumMatching(/^..F/)] },
    { label: t('types.dim.jp'), values: [sumMatching(/J$/), sumMatching(/P$/)] },
  ];
  const getTypePercentage = (type: string) => {
    const found = countryStats.find((stat) => stat.type === type);
    return found ? formatPercentage(found.percentage) : '';
  };

  const categoryRows = [
    {
      label: t('types.category.diplomat'),
      value: sumMatching(/^.NF/),
      colorClass: 'text-green-600',
    },
    {
      label: t('types.category.explorer'),
      value: sumMatching(/^.S.P$/),
      colorClass: 'text-orange-600',
    },
    {
      label: t('types.category.analyst'),
      value: sumMatching(/^.NT/),
      colorClass: 'text-purple-600',
    },
    {
      label: t('types.category.sentinel'),
      value: sumMatching(/^.S.J$/),
      colorClass: 'text-blue-600',
    },
  ].sort((a, b) => b.value - a.value);

  const distributions = [
    { id: 'distribution-chart', label: guidance.regional, rows: countryStats },
    { id: 'reference-comparison', label: guidance.baseline, rows: globalStats },
  ];

  return (
    <div className="min-h-screen py-12 font-sans">
      <Seo title={guidance.title} description={guidance.note} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 tracking-tight">
            {guidance.title}
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">
            {guidance.note}{' '}
            <Link href={`/sources#${referenceDataAnchor}`} className="underline underline-offset-4">{trustContent[locale].pages.sources.navLabel}</Link>
          </p>
          {locale === 'ja' && (
            <p className="mt-3 text-sm text-gray-600">
              順位を比較する前に、<Link href="/blog/13" className="font-semibold text-blue-700 underline underline-offset-4">MBTI割合とランキングの読み方</Link>で調査の対象と分母を確認してください。「約2.7%はどのタイプ？」と気になる方には、<Link href="/blog/656" className="font-semibold text-blue-700 underline underline-offset-4">割合からタイプを調べるときの見方</Link>もあります。
            </p>
          )}
        </div>

        <nav aria-label={guidance.title} className="mb-12 flex flex-wrap justify-center gap-4 text-sm font-medium text-blue-700">
          {distributions.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="underline underline-offset-4">{label}</a>
          ))}
          <a href="#career-stats" className="underline underline-offset-4">{guidance.career}</a>
        </nav>

        {distributions.map(({ id, label, rows }) => {
          const largest = Math.max(...rows.map(({ percentage }) => percentage));
          return (
            <section key={id} id={id} className="mb-16 scroll-mt-24">
              <h2 className="mb-3 text-center text-2xl font-bold text-gray-800">{label}</h2>
              <p className="mb-6 text-center text-sm text-gray-600">{guidance.totals}: {formatPercentage(sum(rows))}</p>
              <div className="space-y-4 rounded-3xl border-2 border-gray-100 bg-white p-6 sm:p-8">
                {rows.map((stat) => (
                  <div key={stat.type}>
                    <div className="mb-2 flex items-baseline justify-between gap-3">
                      <Link href={`/type/${stat.type.toLowerCase()}`} className="font-bold text-gray-800 underline-offset-4 hover:underline">
                        {stat.type} <span className="ml-1 text-sm font-medium text-gray-600">{stat.name}</span>
                      </Link>
                      <span className="shrink-0 font-bold text-gray-800">{formatPercentage(stat.percentage)}</span>
                    </div>
                    <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-gray-100">
                      <div className={`${stat.color} h-full rounded-full`} style={{ width: `${(stat.percentage / largest) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        <section id="career-stats" className="mb-16 scroll-mt-24">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center">
            <Target className="w-6 h-6 mr-2 text-[#FF8A80]" />
            {guidance.career}
          </h2>
          <p className="mb-6 text-center text-sm text-gray-600">
            {guidance.careerNote}{' '}
            <Link href="/careers" className="underline underline-offset-4">{t('nav.careers')}</Link>
          </p>
          <div className="space-y-6">
            {careerStats.map((item, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 hover:border-[#4FC3F7] transition-colors duration-300">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{item.career}</h3>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.types.map((type) => (
                    <Link key={type} href={`/type/${type.toLowerCase()}`} className="rounded-lg border-2 border-[#B3E5FC] bg-[#E1F5FE] px-3 py-1 text-sm font-bold text-[#0277BD] hover:underline">
                      {type}
                    </Link>
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed font-medium">{item.reason}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Analysis */}
        <div className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">{guidance.regional} · {t('stats.detailedTitle')}</h2>
          <div className="bg-white rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.05)] border-2 border-gray-100 p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <div className="w-2 h-8 bg-[#4FC3F7] rounded-full mr-3"></div>
                  {t('stats.personalityTitle')}
                </h3>
                <div className="space-y-4">
                  {dimensionRows.map(({ label, values }) => (
                    <div key={label} className="flex justify-between gap-4 rounded-2xl border-2 border-gray-100 bg-[#F0F7F4] p-4">
                      <span className="font-bold text-gray-700">{label}</span>
                      <span className="shrink-0 font-bold text-gray-800">{values.map(formatPercentage).join(' : ')}</span>
                    </div>
                  ))}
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
                      <span className={`font-semibold ${row.colorClass}`}>{formatPercentage(row.value)}</span>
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
              { type: 'INFP', percentage: getTypePercentage('INFP'), color: 'bg-green-500', text: 'text-green-600' },
              { type: 'ENFP', percentage: getTypePercentage('ENFP'), color: 'bg-blue-500', text: 'text-blue-600' },
              { type: 'INTJ', percentage: getTypePercentage('INTJ'), color: 'bg-purple-500', text: 'text-purple-600' },
              { type: 'ISFJ', percentage: getTypePercentage('ISFJ'), color: 'bg-orange-500', text: 'text-orange-600' },
            ].map((item) => (
              <Link key={item.type} href={`/type/${item.type.toLowerCase()}`} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-lg transition-all group">
                <div className="flex items-center mb-3">
                  <div className={`w-12 h-8 ${item.color} rounded-lg flex items-center justify-center mr-3`}>
                    <span className="text-white text-sm font-bold">{item.type}</span>
                  </div>
                  <div className={`${item.text} font-bold text-lg`}>{item.percentage}</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {typeNames[item.type] ?? item.type}
                </h3>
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
