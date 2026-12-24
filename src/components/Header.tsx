import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, X, Globe, Check, ChevronDown, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { localeMeta, localizedPath, stripLocalePrefix, type Locale } from '../i18n/config';
import { isBlogEnabled, isIndexablePath } from '../lib/indexing';

const Header = ({ availableLocales }: { availableLocales?: Locale[] }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const router = useRouter();
  const { t, locale, locales } = useI18n();

  const navigationItems = [
    { path: '/types', label: t('nav.types') },
    { path: '/compatibility', label: t('nav.compatibility') },
    { path: '/statistics', label: t('nav.statistics') },
    { path: '/characters', label: t('nav.characters') },
    { path: '/diagnostics', label: t('nav.diagnostics') },
    { path: '/careers', label: t('nav.careers') },
    ...(isBlogEnabled(locale) ? [{ path: '/blog', label: t('nav.blog') }] : []),
  ];

  const isActivePath = (path: string) => {
    if (path === '/types') {
      return router.pathname === '/types' || router.pathname.startsWith('/type/');
    }
    return router.pathname === path || router.pathname.startsWith(`${path}/`);
  };

  function languageTarget(nextLocale: Locale) {
    if (router.pathname === '/404') return '/';
    if ((router.pathname === '/blog' || router.pathname === '/blog/[id]') && !isBlogEnabled(nextLocale)) return '/';
    if (router.pathname === '/blog/[id]' && !availableLocales?.includes(nextLocale)) return '/blog';
    if (router.pathname === '/compatibility/[pair]' && !availableLocales?.includes(nextLocale)) return '/compatibility#compare-types';
    return router.asPath.split(/[?#]/, 1)[0];
  }

  const navigateWithoutCrawlLink = (path: string) => {
    void router.push(path);
  };

  const BrandMark = () => (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-2.5"
      aria-label={t('common.siteName')}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--brand)] font-heading text-[12px] font-extrabold leading-none tracking-[-0.03em] text-white shadow-[0_6px_14px_-6px_rgba(242,99,57,0.65)] transition-transform duration-200 group-hover:-translate-y-0.5">
        16
      </span>
      <span className="whitespace-nowrap font-heading text-[18px] font-bold leading-none tracking-[-0.03em] text-[var(--ink-strong)] sm:text-[19px]">
        {t('common.brandShort')}
        <span className="text-[var(--brand)]">.</span>
      </span>
    </Link>
  );

  const LanguageMenu = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? 'grid grid-cols-2 gap-1' : 'space-y-0.5'}>
      {locales.map((item) => {
        const target = languageTarget(item);
        const targetPath = target.split(/[?#]/, 1)[0] || '/';
        const suffix = target.slice(targetPath.length);
        const unlocalizedTarget = stripLocalePrefix(targetPath);
        const indexable = isIndexablePath(unlocalizedTarget, item);
        const className = `flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
          item === locale
            ? 'bg-[var(--brand-soft)] font-semibold text-[var(--brand-dark)]'
            : 'text-[var(--text-muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink-strong)]'
        }`;
        if (indexable || item === locale) {
          return (
            <Link
              key={item}
              href={`${unlocalizedTarget}${suffix}`}
              locale={item}
              lang={localeMeta[item].htmlLang}
              prefetch={false}
              aria-current={item === locale ? 'page' : undefined}
              onClick={() => { setIsLanguageOpen(false); setIsMenuOpen(false); }}
              className={className}
            >
              <span>{localeMeta[item].label}</span>
              {item === locale ? <Check className="h-3.5 w-3.5" /> : null}
            </Link>
          );
        }
        const destination = `${localizedPath(unlocalizedTarget, item)}${suffix}`;
        return (
          <button
            key={item}
            type="button"
            lang={localeMeta[item].htmlLang}
            aria-current={item === locale ? 'page' : undefined}
            onClick={() => {
              setIsLanguageOpen(false);
              setIsMenuOpen(false);
              window.location.assign(destination);
            }}
            className={className}
          >
            <span>{localeMeta[item].label}</span>
            {item === locale ? <Check className="h-3.5 w-3.5" /> : null}
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="sticky top-[var(--frame-y)] z-50 border-b border-[var(--surface-border)] bg-[rgba(255,250,246,0.93)] font-sans backdrop-blur-xl">
      <div className="shell">
        <div className="flex h-16 items-center justify-between gap-4">
          <BrandMark />

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {navigationItems.map((item) => {
              const active = isActivePath(item.path);
              const className = `whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium tracking-[-0.005em] transition-colors duration-200 xl:px-3 xl:text-[13.5px] ${
                active
                  ? 'bg-[var(--surface-soft)] text-[var(--ink-strong)]'
                  : 'text-[var(--text-muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink-strong)]'
              }`;
              return isIndexablePath(item.path, locale) ? (
                <Link key={item.path} href={item.path} className={className}>
                  {item.label}
                </Link>
              ) : (
                <button key={item.path} type="button" onClick={() => navigateWithoutCrawlLink(item.path)} className={className}>
                  {item.label}
                </button>
              );
            })}

            {/* Language dropdown */}
            <div className="relative ml-1">
              <button
                type="button"
                onClick={() => setIsLanguageOpen((open) => !open)}
                className="flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--ink-strong)]"
                aria-label={t('common.switchLanguage')}
                aria-expanded={isLanguageOpen}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{localeMeta[locale].shortLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${isLanguageOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isLanguageOpen && (
                  <button
                    type="button"
                    aria-label="close language menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setIsLanguageOpen(false)}
                  />
              )}
              <div hidden={!isLanguageOpen} className="absolute right-0 z-50 mt-2 w-52 rounded-xl border border-[var(--surface-border)] bg-white p-1.5 shadow-[0_18px_45px_-20px_rgba(21,19,18,0.35)]">
                <LanguageMenu />
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-1.5">
            {isIndexablePath('/diagnostics', locale) ? (
              <Link
                href="/diagnostics"
                className="hidden items-center gap-1.5 rounded-xl bg-[var(--ink-strong)] px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[var(--brand)] xl:inline-flex"
              >
                {t('home.heroCtaDiagnostics')}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => navigateWithoutCrawlLink('/diagnostics')}
                className="hidden items-center gap-1.5 rounded-xl bg-[var(--ink-strong)] px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-200 hover:bg-[var(--brand)] xl:inline-flex"
              >
                {t('home.heroCtaDiagnostics')}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="-mr-1 rounded-lg p-2 text-[var(--ink-strong)] transition-colors hover:bg-[var(--surface-soft)] lg:hidden"
              aria-label="toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <div className="border-t border-[var(--surface-border)] pb-5 pt-4 lg:hidden">
            <nav className="grid grid-cols-2 gap-1">
              {navigationItems.map((item) => {
                const active = isActivePath(item.path);
                const className = `rounded-lg px-3 py-2.5 text-[13.5px] font-medium ${
                  active
                    ? 'bg-[var(--brand-soft)] text-[var(--brand-dark)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--surface-soft)]'
                }`;
                return isIndexablePath(item.path, locale) ? (
                  <Link key={item.path} href={item.path} onClick={() => setIsMenuOpen(false)} className={className}>
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      navigateWithoutCrawlLink(item.path);
                    }}
                    className={className}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {isIndexablePath('/diagnostics', locale) ? (
              <Link
                href="/diagnostics"
                onClick={() => setIsMenuOpen(false)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--ink-strong)] px-4 py-3 text-[13.5px] font-semibold text-white"
              >
                {t('home.heroCtaDiagnostics')}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  navigateWithoutCrawlLink('/diagnostics');
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--ink-strong)] px-4 py-3 text-[13.5px] font-semibold text-white"
              >
                {t('home.heroCtaDiagnostics')}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <div className="mt-4 border-t border-[var(--surface-border)] pt-3">
              <p className="g-eyebrow mb-2 px-1 text-[var(--text-muted)]">{t('common.language')}</p>
              <LanguageMenu mobile />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
