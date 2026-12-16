import Link from 'next/link';
import { useI18n } from '../i18n';
import { trustContent, trustSlugs } from '../data/trustPages';

const Footer = () => {
  const { t, locale } = useI18n();
  const trust = trustContent[locale] ?? trustContent.ja;

  const footerLinks = {
    [t('footer.basics')]: [
      { label: t('footer.basics.types'), path: '/types#types-overview' },
      { label: t('footer.basics.features'), path: '/types#all-types' },
      { label: t('footer.basics.categories'), path: '/types#categories' },
    ],
    [t('footer.love')]: [
      { label: t('footer.love.matrix'), path: '/compatibility#compatibility-matrix' },
      { label: t('footer.love.romance'), path: '/compatibility#popular-pairs' },
      { label: t('footer.love.friendship'), path: '/compatibility#compatibility-tips' },
    ],
    [t('footer.stats')]: [
      { label: t('footer.stats.distribution'), path: '/statistics#distribution-chart' },
      { label: t('footer.stats.ranking'), path: '/statistics#featured-types' },
      { label: t('footer.stats.career'), path: '/statistics#career-stats' },
    ],
    [t('footer.entertainment')]: [
      { label: t('footer.entertainment.anime'), path: '/characters#character-grid' },
      { label: t('footer.entertainment.onepiece'), path: '/characters?series=one-piece#character-grid' },
      { label: t('footer.entertainment.haikyuu'), path: '/characters?series=haikyuu#character-grid' },
    ],
  };

  return (
    <footer className="paper-band border-t border-[var(--line-strong)] font-sans text-[var(--ink)]">
      <div className="shell py-14 lg:py-16">
        <div className="flex flex-col gap-7 border-b border-[var(--line)] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Colophon</p>
            <Link href="/" className="group mt-4 inline-flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--ink)]/65 font-display text-[15px] leading-none tracking-[-0.03em] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                16
              </span>
              <span className="font-display text-[1.65rem] leading-none tracking-[-0.01em]">
                {t('common.footerSiteName')}
              </span>
            </Link>
            <p className="mt-3 text-sm text-[var(--muted)]">{t('common.siteTagline')}</p>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--muted)]">{t('footer.disclaimer')}</p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-10 lg:grid-cols-4">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="border-b border-[var(--line)] pb-3 font-display text-[1.1rem] leading-snug text-[var(--ink)]">
                {category}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.path + link.label}>
                    <Link
                      href={link.path}
                      className="text-[13px] leading-6 text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <nav
          aria-label={trust.footerHeading}
          className="flex flex-col gap-3 border-t border-[var(--line)] py-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="eyebrow">{trust.footerHeading}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {trustSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/${slug}`}
                  className="text-[13px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {trust.pages[slug].navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-2 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.copyright')}</p>
          <p className="tracking-[0.16em] text-[var(--faint)]">MBTI ATLAS · 16 TYPES</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
