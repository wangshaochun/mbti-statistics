import Link from './CrawlSafeLink';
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
      { label: t('footer.entertainment.overview'), path: '/characters#character-grid' },
      { label: t('footer.entertainment.people'), path: '/characters?series=public-figures#character-grid' },
      ...(locale === 'ja'
        ? [
            { label: t('footer.entertainment.onepiece'), path: '/characters?series=one-piece#character-grid' },
            { label: t('footer.entertainment.haikyuu'), path: '/characters?series=haikyuu#character-grid' },
          ]
        : []),
    ],
  };

  return (
    <footer className="border-t border-[var(--surface-border)] bg-[#fffdfb] font-sans text-[var(--ink-strong)]">
      <div className="shell py-12 lg:py-16">
        <div className="flex flex-col gap-6 border-b border-[var(--surface-border)] pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5"
              aria-label={t('common.siteName')}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--brand)] font-heading text-[12px] font-extrabold leading-none tracking-[-0.03em] text-white">
                16
              </span>
              <span className="font-heading text-[19px] font-bold leading-none tracking-[-0.03em] text-[var(--ink-strong)]">
                {t('common.footerSiteName')}
                <span className="text-[var(--brand)]">.</span>
              </span>
            </Link>
            <p className="mt-4 text-[13px] leading-6 text-[var(--text-muted)]">
              {t('common.siteTagline')}
            </p>
          </div>
          <p className="max-w-md text-[12.5px] leading-6 text-[var(--text-muted)]">
            {t('footer.disclaimer')}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-9 py-10 lg:grid-cols-4">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-heading text-[13.5px] font-bold leading-snug tracking-[-0.01em] text-[var(--ink-strong)]">
                {category}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.path + link.label}>
                    <Link
                      href={link.path}
                      className="text-[13px] leading-6 text-[var(--text-muted)] transition-colors hover:text-[var(--brand)]"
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
          className="flex flex-col gap-3 border-t border-[var(--surface-border)] py-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="g-eyebrow text-[var(--text-muted)]">{trust.footerHeading}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {trustSlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/${slug}`}
                  className="text-[12.5px] text-[var(--text-muted)] transition-colors hover:text-[var(--brand)]"
                >
                  {trust.pages[slug].navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-2 border-t border-[var(--surface-border)] pt-6 text-[12px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.copyright')}</p>
          <p className="font-medium tracking-[0.12em] text-[#a39a93]">MBTI ATLAS · 16 TYPES</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
