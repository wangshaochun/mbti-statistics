import Seo from '../../components/Seo';
import TrustNotice from '../../components/TrustNotice';
import { BreadcrumbStructuredData } from '../../components/StructuredData';
import seoConfig from '../../config/seo.config';
import Link from '../../components/CrawlSafeLink';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Compass,
  HeartHandshake,
  Lightbulb,
  MessageCircle,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { allTypes, type MBTIType, type TypeInfo, type TypeOverview } from '../../data/types';
import { getCharacterExamples, getTypeData } from '../../data/localized';
import { japaneseTypeGuides, type JapaneseTypeGuide } from '../../data/typeGuides.ja';
import { typeOverviews } from '../../data/typeOverviews';
import { locales, normalizeLocale } from '../../i18n/config';
import { useI18n } from '../../i18n';
import type { BlogPostMeta } from '../../lib/blog';
import { getIndexablePairSlug, getIndexablePairsForType } from '../../lib/compatibilitySeo';
import { isIndexableBlogPost } from '../../lib/indexing';

type RelatedType = { type: string; name: string; desc: string; color: string };

type TypeDetailProps = {
  type: string;
  data: (TypeInfo & { overview: TypeOverview }) | null;
  relatedBlogs: BlogPostMeta[];
  relatedTypes: RelatedType[];
  characterExamples: ReturnType<typeof getCharacterExamples>;
  guide: JapaneseTypeGuide | null;
};

const typeTones: Record<string, { badge: string; dot: string }> = {
  NT: { badge: 'bg-[#f0ebff] text-[#6a4cde]', dot: 'bg-[#7b5ce6]' },
  NF: { badge: 'bg-[#e6f6f0] text-[#0e8a72]', dot: 'bg-[#169c88]' },
  SJ: { badge: 'bg-[#eaf2ff] text-[#256bc9]', dot: 'bg-[#2f7de1]' },
  SP: { badge: 'bg-[#fff0e8] text-[#de5429]', dot: 'bg-[var(--brand)]' },
};

function getTypeTone(type?: string) {
  return typeTones[(type ?? '').slice(1, 3)] ?? typeTones.NF;
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-9 max-w-2xl text-center lg:mb-10">
      <p className="g-eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold leading-[1.18] tracking-[-0.025em] text-[var(--ink-strong)]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-[14.5px] leading-7 text-[var(--text-muted)]">{subtitle}</p>
      ) : null}
    </div>
  );
}

function BulletList({
  items,
  dotClass = 'bg-[var(--brand)]',
}: {
  items: string[];
  dotClass?: string;
}) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex gap-2.5 text-[13px] leading-6 text-[var(--text-muted)]">
          <span
            aria-hidden="true"
            className={`mt-[0.55rem] h-1 w-1 shrink-0 rounded-full ${dotClass}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function TypeOverviewCards({ overview }: { overview: TypeOverview }) {
  const { t } = useI18n();
  const sections = [
    {
      title: t('typeDetail.traitsTitle'),
      items: overview.traits,
      tone: 'bg-[#eaf2ff] text-[#2f6fd6]',
    },
    {
      title: t('typeDetail.strengthsTitle'),
      items: overview.strengths,
      tone: 'bg-[#e8f7ef] text-[#16875a]',
    },
    {
      title: t('typeDetail.cautionsTitle'),
      items: overview.weaknesses,
      tone: 'bg-[#fff5e3] text-[#b37314]',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {sections.map(({ title, items, tone }) => (
        <section
          key={title}
          className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)]"
        >
          <div className="flex items-center gap-3">
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${tone}`}>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            </span>
            <h2 className="font-heading text-[15px] font-bold leading-snug tracking-[-0.01em] text-[var(--ink-strong)]">
              {title}
            </h2>
          </div>
          <ul className="mt-5 divide-y divide-[var(--surface-border)]">
            {items.map((item) => (
              <li key={item.title} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-[13.5px] font-semibold leading-6 text-[var(--ink-strong)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-6 text-[var(--text-muted)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const guideLinkClass = 'font-semibold text-[var(--brand-dark)] underline underline-offset-4';

function GuideScenario({ title, example, tip }: JapaneseTypeGuide['love']) {
  return (
    <div className="rounded-xl bg-[var(--surface-soft)] p-5 sm:p-6">
      <h3 className="font-heading text-[15px] font-bold leading-snug text-[var(--ink-strong)]">{title}</h3>
      <p className="mt-3 text-[13.5px] leading-7 text-[var(--text-muted)]">{example}</p>
      <p className="mt-2 text-[13.5px] leading-7 text-[var(--text-muted)]">
        <strong className="text-[var(--ink-strong)]">試してみるなら：</strong>{tip}
      </p>
    </div>
  );
}

export default function TypeDetailPage({
  type,
  data,
  relatedBlogs,
  relatedTypes,
  characterExamples,
  guide,
}: TypeDetailProps) {
  const { t, formatDate, locale, localePath } = useI18n();
  const upperType = type ? type.toUpperCase() : undefined;
  const currentType = data;
  const safeRelatedBlogs = relatedBlogs ?? [];

  if (!currentType) {
    return (
      <div className="min-h-screen py-16">
        <Seo title={t('typeDetail.notFoundSeoTitle')} description={t('common.typeNotFoundDesc')} />
        <div className="shell">
          <div className="mx-auto max-w-xl rounded-2xl border border-[var(--surface-border)] bg-white p-8 text-center shadow-[0_1px_2px_rgba(21,19,18,0.04)]">
            <h1 className="font-heading text-[26px] font-extrabold tracking-[-0.02em] text-[var(--ink-strong)]">
              {t('common.typeNotFound')}
            </h1>
            <Link
              href="/types"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t('common.backToTypes')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tone = getTypeTone(upperType);
  const description = guide?.summary ?? currentType.description;
  const hasCharacterExamples = characterExamples.real.length > 0 || characterExamples.fictional.length > 0;

  const authoredPairs = getIndexablePairsForType(upperType, locale);
  const pairSlug = (partner: string) => getIndexablePairSlug(upperType, partner, locale);
  const compatibilityCards = currentType.compatibility
    ? [
        {
          title: t('typeDetail.excellent'),
          description: t('typeDetail.excellentDesc'),
          items: currentType.compatibility.excellent,
          surface: 'border-[#ccebd9] bg-[#ecf8f1]',
          chip: 'border-[#b9e2cf] bg-white/70 text-[#14704a] hover:bg-white',
          heading: 'text-[#14704a]',
          dot: 'bg-[#1b8f61]',
        },
        {
          title: t('typeDetail.good'),
          description: t('typeDetail.goodDesc'),
          items: currentType.compatibility.good,
          surface: 'border-[#f3dfb8] bg-[#fff7e6]',
          chip: 'border-[#efd6a6] bg-white/70 text-[#95600a] hover:bg-white',
          heading: 'text-[#805208]',
          dot: 'bg-[#d6952b]',
        },
        {
          title: t('typeDetail.challenging'),
          description: t('typeDetail.challengingDesc'),
          items: currentType.compatibility.challenging,
          surface: 'border-[#ffd3c8] bg-[#fff0eb]',
          chip: 'border-[#f6c1b2] bg-white/70 text-[#b93c22] hover:bg-white',
          heading: 'text-[#a3341d]',
          dot: 'bg-[#e05633]',
        },
      ]
    : [];

  const loveGroups = currentType.loveTendencies
    ? [
        { title: t('typeDetail.loveStrengths'), items: currentType.loveTendencies.strengths },
        { title: t('typeDetail.loveChallenges'), items: currentType.loveTendencies.challenges },
        { title: t('typeDetail.loveAdvice'), items: currentType.loveTendencies.advice },
      ]
    : [];

  const stressGroups = currentType.stressResponse
    ? [
        { title: t('typeDetail.stressSigns'), items: currentType.stressResponse.signs },
        { title: t('typeDetail.stressTriggers'), items: currentType.stressResponse.triggers },
        { title: t('typeDetail.stressCoping'), items: currentType.stressResponse.copingStrategies },
        ...(currentType.stressResponse.avoid && currentType.stressResponse.avoid.length > 0
          ? [{ title: t('typeDetail.stressAvoid'), items: currentType.stressResponse.avoid }]
          : []),
      ]
    : [];

  const communicationGroups = currentType.communicationStyle
    ? [
        {
          title: t('typeDetail.commStrengths'),
          items: currentType.communicationStyle.strengths,
        },
        {
          title: t('typeDetail.commChallenges'),
          items: currentType.communicationStyle.challenges,
        },
        {
          title: t('typeDetail.commTipsOthers'),
          items: currentType.communicationStyle.tipsForOthers,
        },
        {
          title: t('typeDetail.commTipsSelf'),
          items: currentType.communicationStyle.tipsForSelf,
        },
      ]
    : [];

  const teamGroups = currentType.teamRole
    ? [
        { title: t('typeDetail.teamRoles'), items: currentType.teamRole.preferredRoles },
        { title: t('typeDetail.teamCollab'), items: currentType.teamRole.collaborationTips },
        ...(currentType.teamRole.leadershipNotes && currentType.teamRole.leadershipNotes.length > 0
          ? [{ title: t('typeDetail.teamLeadershipNotes'), items: currentType.teamRole.leadershipNotes }]
          : []),
      ]
    : [];

  const cognitiveLabels = currentType.cognitiveFunctions
    ? [
        { label: t('typeDetail.cognitive.dominant'), value: currentType.cognitiveFunctions.dominant },
        { label: t('typeDetail.cognitive.auxiliary'), value: currentType.cognitiveFunctions.auxiliary },
        { label: t('typeDetail.cognitive.tertiary'), value: currentType.cognitiveFunctions.tertiary },
        { label: t('typeDetail.cognitive.inferior'), value: currentType.cognitiveFunctions.inferior },
      ]
    : [];

  return (
    <div className="min-h-screen pb-16 pt-8 font-sans text-[var(--ink-strong)] lg:pb-24 lg:pt-10">
      <Seo
        title={t('typeDetail.seoTitle', { name: currentType.name, type: upperType ?? '' })}
        description={description || t('typeDetail.descriptionFallback')}
      />
      <BreadcrumbStructuredData
        items={[
          { name: t('common.home'), url: `${seoConfig.siteUrl}${localePath('/')}` },
          { name: t('nav.types'), url: `${seoConfig.siteUrl}${localePath('/types')}` },
          {
            name: `${currentType.name} (${upperType ?? ''})`,
            url: `${seoConfig.siteUrl}${localePath(`/type/${upperType?.toLowerCase() ?? ''}`)}`,
          },
        ]}
      />

      <div className="shell">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/types"
            className="group inline-flex items-center gap-2 text-[12.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--brand)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            {t('common.backToTypes')}
          </Link>
          <span className="g-eyebrow hidden sm:block">Profile · {upperType}</span>
        </div>

        {/* Type masthead */}
        <header className="mt-8 border-t border-[var(--surface-border)] pt-10 lg:pt-12">
          <p className="g-eyebrow">
            Personality Profile{currentType.category ? ` · ${currentType.category}` : ''}
          </p>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <span
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl font-heading text-[15px] font-extrabold leading-none tracking-[-0.02em] ${tone.badge}`}
            >
              {upperType}
            </span>
            <h1 className="font-heading text-[clamp(2rem,4.3vw,3.6rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--ink-strong)] [text-wrap:balance]">
              {currentType.name} <span className="text-[var(--brand)]">({upperType})</span>
            </h1>
          </div>

          {description && (
            <p className="mt-5 max-w-2xl text-[15.5px] leading-8 text-[var(--text-muted)]">
              {description}
            </p>
          )}

          {guide && (
            <nav aria-label="このタイプガイドの目次" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link href="#similar-types" className={guideLinkClass}>似たタイプとの違い</Link>
              <Link href="#love" className={guideLinkClass}>恋愛の場面例</Link>
              <Link href="#work" className={guideLinkClass}>仕事の場面例</Link>
              {hasCharacterExamples && <Link href="#character-examples" className={guideLinkClass}>人物・キャラクター例</Link>}
            </nav>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {currentType.category && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-white px-3 py-1.5 text-[12px] font-medium text-[var(--text-muted)]">
                <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                {currentType.category}
              </span>
            )}
            <Link href="/statistics#distribution-chart" className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--brand-dark)] underline underline-offset-4">
              {t('nav.statistics')}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <TrustNotice kind="type" compact className="mt-8" />

        {localePath('/') === '/' && upperType === 'INFJ' && (
          <section className="mt-6 rounded-2xl border border-[var(--surface-border)] bg-white p-5 text-sm leading-7 sm:p-6">
            <h2 className="font-heading text-lg font-extrabold">INFJは珍しい？ 割合だけでは分からないこと</h2>
            <p className="mt-2 text-[var(--text-muted)]">
              INFJが最も少ないかどうかは、調査の対象と判定方法を確かめずには言えません。「INFJは2.7%」と見かけたら、<Link href="/blog/666" className={guideLinkClass}>INFJの割合と実際の調査例</Link>で分母や対象を確認できます。16タイプの順位を比較するなら、<Link href="/blog/13" className={guideLinkClass}>MBTI割合とランキングの読み方</Link>も参考にしてください。
            </p>
            <p className="mt-2 text-[var(--text-muted)]">
              職場で話し合いが長引くと、結論の筋道に気を取られて担当や締め切りが曖昧なままになることもあります。「誰が・いつまでに・何をするか」を最後に確認してみましょう。恋人や友人との間では、相手の気持ちに気づいたつもりでも、「今は話を聞いてほしい？」と本人に聞くほうが確かです。いずれも、タイプが能力を決めるという話ではありません。
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/blog/806" className={guideLinkClass}>INFJの4文字の意味</Link>
              <Link href="/blog/2" className={guideLinkClass}>INFJのための伝え方ガイド</Link>
            </div>
          </section>
        )}

        {guide && (
          <section id="similar-types" className="mt-8 scroll-mt-24 rounded-2xl border border-[var(--surface-border)] bg-white p-6 sm:p-8">
            <h2 className="font-heading text-xl font-extrabold leading-snug text-[var(--ink-strong)]">
              {upperType}と似たタイプの違い
            </h2>
            <p className="mt-3 text-[13.5px] leading-7 text-[var(--text-muted)]">
              同じ場面で何に先に目が向くかを比べるための例です。一つの行動だけでタイプは決まりません。
            </p>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {guide.contrasts.map(({ type: otherType, example, comparisonSlug }) => (
                <li key={otherType} className="rounded-xl bg-[var(--surface-soft)] p-5">
                  <h3 className="font-heading text-[15px] font-bold text-[var(--ink-strong)]">{otherType}との違い</h3>
                  <p className="mt-2 text-[13.5px] leading-7 text-[var(--text-muted)]">{example}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    <Link href={`/type/${otherType.toLowerCase()}`} className={guideLinkClass}>{otherType}の特徴を見る</Link>
                    {comparisonSlug && (
                      <Link href={`/compare/${comparisonSlug}`} className={guideLinkClass}>{upperType}と{otherType}の詳しい比較</Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
          <TypeOverviewCards overview={currentType.overview} />

          {authoredPairs.length > 0 && (
            <section>
              <SectionHeader eyebrow={t('nav.compatibility')} title={t('compat.publishedAnalyses')} />
              <ul className="flex flex-wrap gap-3">
                {authoredPairs.map(({ slug, first, second }) => (
                  <li key={slug}>
                    <Link href={`/compatibility/${slug}`} className="inline-flex items-center gap-2 rounded-xl border border-[var(--surface-border)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--brand-dark)] hover:underline">
                      {t('pair.title', { type1: first, type2: second })}
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Compatibility */}
          {compatibilityCards.length > 0 && (
            <section>
              <SectionHeader eyebrow="Compatibility" title={t('typeDetail.compatibilityTitle')} />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {compatibilityCards.map((card) => (
                  <div key={card.title} className={`rounded-2xl border p-6 ${card.surface}`}>
                    <div className="flex items-center gap-2.5">
                      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${card.dot}`} />
                      <h3 className={`font-heading text-[15px] font-bold leading-snug ${card.heading}`}>
                        {card.title}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {card.items.map((item) => (
                        <Link
                          key={item}
                          href={pairSlug(item) ? `/compatibility/${pairSlug(item)}` : `/type/${item.toLowerCase()}`}
                          prefetch={false}
                          className={`rounded-full border px-3 py-1 font-heading text-[12px] font-bold leading-5 transition-colors ${card.chip}`}
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                    <p className="mt-4 text-[12.5px] leading-6 text-[var(--text-muted)]">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pair highlights */}
          {currentType.pairHighlights && currentType.pairHighlights.length > 0 && (
            <section>
              <SectionHeader eyebrow="Pair Notes" title={t('typeDetail.pairHighlightsTitle')} />
              <div className="space-y-4">
                {currentType.pairHighlights.map((pair, index) => (
                  <article
                    key={index}
                    id={`pair-${upperType}-${pair.partner}`}
                    className="scroll-mt-28 rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] sm:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-heading text-[17px] font-bold leading-snug tracking-[-0.015em] text-[var(--ink-strong)]">
                        {pair.title}
                      </h3>
                      <span className="rounded-lg bg-[var(--surface-soft)] px-2.5 py-1 font-heading text-[11px] font-bold tracking-[0.04em] text-[var(--text-muted)]">
                        {upperType} × {pair.partner}
                      </span>
                    </div>
                    <p className="mt-4 whitespace-pre-line text-[13.5px] leading-7 text-[var(--text-muted)]">
                      {pair.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {pairSlug(pair.partner) && (
                        <Link href={`/compatibility/${pairSlug(pair.partner)}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-dark)] underline">
                          {t('pair.title', { type1: upperType ?? '', type2: pair.partner })}
                        </Link>
                      )}
                      <Link
                        href={`/type/${pair.partner.toLowerCase()}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink-strong)] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[var(--brand)]"
                      >
                        {t('typeDetail.typeDetailLink', { type: pair.partner })}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
          {(compatibilityCards.length > 0 || Boolean(currentType.pairHighlights?.length)) && (
            <div className="!mt-6">
              <Link href="/compatibility#compare-types" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--brand-dark)] underline underline-offset-4">
                {t('nav.compatibility')}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {/* Careers */}
          {currentType.careers && currentType.careers.length > 0 && (
            <section id={guide ? 'work' : undefined} className={guide ? 'scroll-mt-24' : undefined}>
              <SectionHeader eyebrow="Career Paths" title={guide ? '仕事での活かし方と職種の例' : t('typeDetail.careersTitle')} />
              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] sm:p-8">
                {guide && (
                  <div className="mb-6">
                    <GuideScenario {...guide.work} />
                  </div>
                )}
                {currentType.careerReasons && (
                  <div className="mb-6 rounded-xl bg-[var(--surface-soft)] p-5 sm:p-6">
                    <h3 className="flex items-center gap-2 font-heading text-[15px] font-bold text-[var(--ink-strong)]">
                      <Star className="h-4 w-4 text-[var(--brand)]" />
                      {t('typeDetail.careerReasonsTitle')}
                    </h3>
                    {currentType.careerReasons.why && (
                      <p className="mt-3 text-[13.5px] leading-7 text-[var(--text-muted)]">
                        {currentType.careerReasons.why}
                      </p>
                    )}
                    {currentType.careerReasons.strengths &&
                      currentType.careerReasons.strengths.length > 0 && (
                        <div className="mt-5">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                            {t('typeDetail.careerStrengths')}
                          </p>
                          <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                            {currentType.careerReasons.strengths.map((strength, idx) => (
                              <li
                                key={idx}
                                className="flex gap-2.5 text-[13px] leading-6 text-[var(--text-muted)]"
                              >
                                <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--brand)]" />
                                <span>{strength}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                  {currentType.careers.map((career, index) => (
                    <div
                      key={index}
                      className="flex min-h-[58px] items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface-soft)] px-3 py-3 text-center text-[12.5px] font-medium leading-5 text-[var(--ink-strong)]"
                    >
                      {career}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-center border-t border-[var(--surface-border)] pt-6">
                  <Link
                    href="/careers"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[var(--ink-strong)] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[var(--brand)]"
                  >
                    <Briefcase className="h-4 w-4" />
                    {t('typeDetail.viewAllCareers')}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </section>
          )}

          {/* Cognitive functions, work environment and leadership */}
          <section>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fff5e3] text-[#b37314]">
                    <Lightbulb className="h-4 w-4" />
                  </span>
                  <h2 className="font-heading text-[15px] font-bold leading-snug text-[var(--ink-strong)]">
                    {t('typeDetail.cognitiveTitle')}
                  </h2>
                </div>
                {cognitiveLabels.length > 0 ? (
                  <dl className="mt-5 divide-y divide-[var(--surface-border)]">
                    {cognitiveLabels.map((item) => (
                      <div key={item.label} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                        <dt className="text-[12.5px] leading-6 text-[var(--text-muted)]">{item.label}</dt>
                        <dd className="text-right text-[13px] font-medium leading-6 text-[var(--ink-strong)]">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-4 text-[13px] leading-6 text-[var(--text-muted)]">
                    {t('typeDetail.noCognitive')}
                  </p>
                )}
                {localePath('/') === '/' && cognitiveLabels.length > 0 && (
                  <p className="mt-3 text-[12.5px] leading-6 text-[var(--text-muted)]">
                    タイプ・ダイナミクス上の配置で、能力の測定結果ではありません。第三機能の内向・外向はここでは固定していません。
                    <Link href="/blog/533" className={`${guideLinkClass} block`}>8つの心理機能と配置の読み方</Link>
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf2ff] text-[#2f6fd6]">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <h2 className="font-heading text-[15px] font-bold leading-snug text-[var(--ink-strong)]">
                    {t('typeDetail.workEnvTitle')}
                  </h2>
                </div>
                {currentType.workEnvironment && currentType.workEnvironment.length > 0 ? (
                  <div className="mt-5">
                    <BulletList items={currentType.workEnvironment} dotClass="bg-[#2f6fd6]" />
                  </div>
                ) : (
                  <p className="mt-4 text-[13px] leading-6 text-[var(--text-muted)]">
                    {t('typeDetail.noWorkEnv')}
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e8f7ef] text-[#16875a]">
                    <Compass className="h-4 w-4" />
                  </span>
                  <h2 className="font-heading text-[15px] font-bold leading-snug text-[var(--ink-strong)]">
                    {t('typeDetail.leadershipTitle')}
                  </h2>
                </div>

                {currentType.leadershipStyle && (
                  <div className="mt-5 rounded-xl bg-[var(--surface-soft)] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                      {t('typeDetail.leadershipLabel')}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-6 text-[var(--ink-strong)]/85">
                      {currentType.leadershipStyle}
                    </p>
                  </div>
                )}

                {currentType.growthTips && currentType.growthTips.length > 0 ? (
                  <div className="mt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                      {t('typeDetail.growthTipsLabel')}
                    </p>
                    <div className="mt-3">
                      <BulletList items={currentType.growthTips} dotClass="bg-[#16875a]" />
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-[13px] leading-6 text-[var(--text-muted)]">
                    {t('typeDetail.noGrowthTips')}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Love tendencies */}
          {currentType.loveTendencies && (
            <section id={guide ? 'love' : undefined} className={guide ? 'scroll-mt-24' : undefined}>
              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fdeef3] text-[#d84374]">
                    <HeartHandshake className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-[clamp(1.3rem,2.2vw,1.65rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-strong)]">
                    {t('typeDetail.loveTitle')}
                  </h2>
                </div>

                {currentType.loveTendencies.approach && (
                  <p className="mt-4 max-w-3xl text-[13.5px] leading-7 text-[var(--text-muted)]">
                    {currentType.loveTendencies.approach}
                  </p>
                )}

                {guide && (
                  <div className="mt-5">
                    <GuideScenario {...guide.love} />
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {loveGroups.map((group) => (
                    <div key={group.title} className="rounded-xl bg-[var(--surface-soft)] p-5">
                      <h3 className="font-heading text-[13px] font-bold leading-snug text-[var(--ink-strong)]">
                        {group.title}
                      </h3>
                      <div className="mt-3">
                        <BulletList items={group.items} dotClass="bg-[#d84374]" />
                      </div>
                    </div>
                  ))}
                </div>

                {currentType.loveTendencies.idealPartnerTraits &&
                  currentType.loveTendencies.idealPartnerTraits.length > 0 && (
                    <div className="mt-6 border-t border-[var(--surface-border)] pt-5">
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                        {t('typeDetail.idealPartnerTraits')}
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {currentType.loveTendencies.idealPartnerTraits.map((trait, idx) => (
                          <span
                            key={idx}
                            className="rounded-full border border-[#f9d5e1] bg-[#fdf0f4] px-3 py-1 text-[12px] font-medium text-[#b83762]"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </section>
          )}

          {/* Stress response */}
          {currentType.stressResponse && (
            <section>
              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0eb] text-[#b93c22]">
                    <AlertTriangle className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-[clamp(1.3rem,2.2vw,1.65rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-strong)]">
                    {t('typeDetail.stressTitle')}
                  </h2>
                </div>

                <div
                  className={`mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                    stressGroups.length > 3 ? 'xl:grid-cols-4' : 'xl:grid-cols-3'
                  }`}
                >
                  {stressGroups.map((group) => (
                    <div key={group.title} className="rounded-xl bg-[var(--surface-soft)] p-5">
                      <h3 className="font-heading text-[13px] font-bold leading-snug text-[var(--ink-strong)]">
                        {group.title}
                      </h3>
                      <div className="mt-3">
                        <BulletList items={group.items} dotClass="bg-[#b93c22]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Communication style */}
          {currentType.communicationStyle && (
            <section>
              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf2ff] text-[#2f6fd6]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-[clamp(1.3rem,2.2vw,1.65rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-strong)]">
                    {t('typeDetail.communicationTitle')}
                  </h2>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {communicationGroups.map((group) => (
                    <div key={group.title} className="rounded-xl bg-[var(--surface-soft)] p-5">
                      <h3 className="font-heading text-[13px] font-bold leading-snug text-[var(--ink-strong)]">
                        {group.title}
                      </h3>
                      <div className="mt-3">
                        <BulletList items={group.items} dotClass="bg-[#2f6fd6]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Team role */}
          {currentType.teamRole && (
            <section>
              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0ebff] text-[#6a4cde]">
                    <Users className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-[clamp(1.3rem,2.2vw,1.65rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-strong)]">
                    {t('typeDetail.teamTitle')}
                  </h2>
                </div>

                <div
                  className={`mt-6 grid grid-cols-1 gap-4 ${
                    teamGroups.length > 2 ? 'md:grid-cols-2 xl:grid-cols-3' : 'md:grid-cols-2'
                  }`}
                >
                  {teamGroups.map((group) => (
                    <div key={group.title} className="rounded-xl bg-[var(--surface-soft)] p-5">
                      <h3 className="font-heading text-[13px] font-bold leading-snug text-[var(--ink-strong)]">
                        {group.title}
                      </h3>
                      <div className="mt-3">
                        <BulletList items={group.items} dotClass="bg-[#7b5ce6]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Famous people */}
          {hasCharacterExamples && (
            <section id={guide ? 'character-examples' : undefined} className={guide ? 'scroll-mt-24' : undefined}>
              <div className="rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff5e3] text-[#b37314]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-[clamp(1.3rem,2.2vw,1.65rem)] font-extrabold leading-tight tracking-[-0.02em] text-[var(--ink-strong)]">
                    {t('typeDetail.famousTitle')}
                  </h2>
                </div>
                <p className="mt-3 text-[12.5px] leading-6 text-[var(--text-muted)]">
                  {t('chars.editorialNote')}
                </p>
                <Link href="/characters#character-grid" className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--brand-dark)] underline underline-offset-4">
                  {t('chars.title')}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {(['real', 'fictional'] as const).map(
                    (kind) =>
                      characterExamples[kind].length > 0 && (
                        <div key={kind} className="rounded-xl bg-[var(--surface-soft)] p-5">
                          <h3 className="font-heading text-[13px] font-bold leading-snug text-[var(--ink-strong)]">
                            {t(kind === 'real' ? 'typeDetail.famousReal' : 'typeDetail.famousFictional')}
                          </h3>
                          <ul className="mt-3 divide-y divide-[var(--surface-border)]">
                            {characterExamples[kind].map(({ name, category, description }) => (
                              <li key={`${category}:${name}`} className="py-3.5 first:pt-0 last:pb-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[13px] font-semibold leading-6 text-[var(--ink-strong)]">
                                    {name}
                                  </span>
                                  {kind === 'fictional' && category && (
                                    <span className="rounded-md border border-[var(--surface-border)] bg-white px-2 py-0.5 text-[10.5px] font-medium leading-4 text-[var(--text-muted)]">
                                      {category}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1.5 text-[12.5px] leading-6 text-[var(--text-muted)]">
                                  {description}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Call to action */}
          <section>
            <div className="relative overflow-hidden rounded-[28px] bg-[#151312] px-6 py-14 text-center sm:px-10 lg:px-16 lg:py-16">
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
                <h2 className="mt-4 font-heading text-[clamp(1.85rem,3.6vw,2.8rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-white [text-wrap:balance]">
                  {t('typeDetail.ctaTitle')}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-7 text-white/65">
                  {t('typeDetail.ctaSubtitle')}
                </p>
                <div className="mt-8 flex justify-center">
                  <Link
                    href="/diagnostics"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--brand-dark)]"
                  >
                    {t('typeDetail.ctaButton')}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Related types */}
          <section>
            <SectionHeader eyebrow="Keep Exploring" title={t('typeDetail.relatedTitle')} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedTypes.map((relatedType) => {
                const relatedTone = getTypeTone(relatedType.type);
                return (
                  <Link
                    key={relatedType.type}
                    href={`/type/${relatedType.type.toLowerCase()}`}
                    className="group flex flex-col rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--brand-line)] hover:shadow-[0_20px_40px_-24px_rgba(80,34,12,0.25)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`flex h-9 min-w-[2.5rem] items-center justify-center rounded-lg px-2 font-heading text-[12px] font-extrabold leading-none ${relatedTone.badge}`}
                      >
                        {relatedType.type}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#c8beb6] transition-colors duration-200 group-hover:text-[var(--brand)]" />
                    </div>
                    <h3 className="mt-5 font-heading text-[17px] font-bold leading-snug tracking-[-0.015em] text-[var(--ink-strong)] transition-colors duration-200 group-hover:text-[var(--brand)]">
                      {relatedType.name}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 flex-1 text-[13px] leading-6 text-[var(--text-muted)]">
                      {relatedType.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--brand)]">
                      {t('common.viewDetails')}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}

              <Link
                href="/types"
                className="group flex flex-col items-center justify-center rounded-2xl border border-[var(--brand-line)] bg-[var(--brand-soft)] p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[var(--brand)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--brand)] shadow-[0_1px_2px_rgba(21,19,18,0.06)]">
                  <Users className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-[17px] font-bold leading-snug text-[var(--ink-strong)]">
                  {t('common.allTypes')}
                </h3>
                <p className="mt-2 text-[12.5px] leading-6 text-[var(--text-muted)]">
                  {t('typeDetail.relatedAllDesc')}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--brand)]">
                  {t('common.viewAll')}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </section>

          {/* Related blogs */}
          {safeRelatedBlogs.length > 0 && (
            <section>
              <SectionHeader eyebrow="Journal" title={t('typeDetail.relatedBlogsTitle')} />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {safeRelatedBlogs.map((post) => (
                  <article
                    key={post.id}
                    className="group flex flex-col rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--brand-line)] hover:shadow-[0_20px_40px_-24px_rgba(80,34,12,0.22)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[var(--brand-soft)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.03em] text-[var(--brand-dark)]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <time
                        dateTime={post.publishDate}
                        className="shrink-0 text-[11px] leading-none text-[var(--text-muted)]"
                      >
                        {formatDate(post.publishDate)}
                      </time>
                    </div>

                    <h3 className="mt-5 font-heading text-[16px] font-bold leading-[1.45] tracking-[-0.015em] text-[var(--ink-strong)]">
                      <Link
                        href={`/blog/${post.id}`}
                        className="line-clamp-3 transition-colors duration-200 group-hover:text-[var(--brand)]"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-3 line-clamp-3 text-[13px] leading-6 text-[var(--text-muted)]">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {t('common.minutesRead', { count: post.readTime })}
                      </span>
                      <Link
                        href={`/blog/${post.id}`}
                        aria-label={`${t('blog.readMore')} · ${post.title}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-soft)] text-[var(--ink-strong)] transition-colors duration-200 group-hover:bg-[var(--brand)] group-hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export async function getStaticPaths() {
  const paths = locales.flatMap((locale) =>
    allTypes.map((type) => ({ params: { type }, locale }))
  );
  return { paths, fallback: false };
}

export async function getStaticProps({ params, locale }: { params: { type: string }; locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  const key = params.type.toUpperCase() as MBTIType;
  const localizedTypes = getTypeData(activeLocale);
  const info = localizedTypes[key];
  const overview = typeOverviews[activeLocale][key];
  const data = info && overview ? { ...info, overview } : null;
  const characterExamples = getCharacterExamples(key, activeLocale);
  const guide = activeLocale === 'ja' ? japaneseTypeGuides[key] ?? null : null;
  const { getAllBlogMetas } = await import('../../lib/blog');
  const relatedBlogs = getAllBlogMetas(activeLocale)
    .filter((post) => isIndexableBlogPost(post.id, activeLocale) && post.tags.some((tag) => tag.toUpperCase() === key))
    .slice(0, 6);

  const palette: Record<string, string> = {
    INFP: 'bg-green-500',
    ENFP: 'bg-blue-500',
    INTJ: 'bg-purple-500',
    ISFJ: 'bg-orange-500',
  };
  const relatedTypes = ['INFP', 'ENFP', 'INTJ', 'ISFJ']
    .filter((type) => type !== key)
    .slice(0, 3)
    .map((type) => ({
      type,
      name: localizedTypes[type]?.name ?? type,
      desc: localizedTypes[type]?.description ?? '',
      color: palette[type] ?? 'bg-gray-500',
    }));

  return { props: { type: params.type, data, relatedBlogs, relatedTypes, characterExamples, guide } };
}
