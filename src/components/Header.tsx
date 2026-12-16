import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, X, Globe, Check, ChevronDown } from 'lucide-react';
import { useI18n } from '../i18n';
import { localeMeta, type Locale } from '../i18n/config';

const Header = () => {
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
    { path: '/blog', label: t('nav.blog') },
  ];

  const isActivePath = (path: string) => {
    if (path === '/types') {
      return router.pathname === '/types' || router.pathname.startsWith('/type/');
    }
    return router.pathname === path || router.pathname.startsWith(`${path}/`);
  };

  const changeLocale = (nextLocale: Locale) => {
    setIsLanguageOpen(false);
    setIsMenuOpen(false);
    if (nextLocale === locale) return;

    // Remember the user's explicit choice for future visits to `/`.
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; samesite=lax`;

    const { pathname, query, asPath } = router;

    // Individual blog posts may not exist in every language yet. Fall back to
    // that language's blog index instead of producing a 404.
    if (pathname.startsWith('/blog/')) {
      const nextData = (
        window as unknown as {
          __NEXT_DATA__?: { props?: { pageProps?: { availableLocales?: string[] } } };
        }
      ).__NEXT_DATA__;
      const availableLocales = nextData?.props?.pageProps?.availableLocales;
      if (!availableLocales || !availableLocales.includes(nextLocale)) {
        void router.push('/blog', undefined, { locale: nextLocale });
        return;
      }
    }

    void router.push({ pathname, query }, asPath, { locale: nextLocale });
  };

  const BrandMark = () => (
    <Link href="/" className="group flex shrink-0 items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--ink)]/65 font-display text-[15px] leading-none tracking-[-0.03em] text-[var(--ink)] transition-colors duration-200 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
        16
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[1.3rem] leading-none tracking-[-0.01em] text-[var(--ink)]">
          {t('common.brandShort')}
        </span>
        <span className="mt-1.5 hidden text-[10px] leading-none tracking-[0.08em] text-[var(--muted)] sm:block">
          {t('common.headerTagline')}
        </span>
      </span>
    </Link>
  );

  const LanguageMenu = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? 'mt-4 space-y-0.5 border-t border-[var(--line)] pt-4' : 'p-2'}>
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => changeLocale(item)}
          className={`flex w-full items-center justify-between rounded-[2px] px-3 py-2 text-left text-sm transition-colors ${
            item === locale
              ? 'bg-[var(--paper-band)] font-medium text-[var(--accent)]'
              : 'text-[var(--ink)]/80 hover:bg-[var(--paper-band)] hover:text-[var(--accent)]'
          }`}
        >
          <span>{localeMeta[item].label}</span>
          {item === locale ? <Check className="h-3.5 w-3.5" /> : null}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-[var(--frame-y)] z-50 border-b border-[var(--line)] bg-[rgba(247,243,232,0.94)] font-sans backdrop-blur-md">
      <div className="shell">
        <div className="flex h-[4.5rem] items-center justify-between gap-5 lg:h-20">
          <BrandMark />

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navigationItems.map((item) => {
              const active = isActivePath(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative whitespace-nowrap py-2 text-[13px] tracking-[0.01em] transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-current after:transition-all after:duration-200 ${
                    active
                      ? 'text-[var(--accent)] after:w-full'
                      : 'text-[var(--ink)]/75 after:w-0 hover:text-[var(--accent)] hover:after:w-full'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Language dropdown */}
            <div className="relative ml-1">
              <button
                type="button"
                onClick={() => setIsLanguageOpen((open) => !open)}
                className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--line-strong)] py-1.5 pl-3 pr-2.5 text-xs font-medium tracking-[0.04em] text-[var(--ink)]/80 transition-colors hover:border-[var(--ink)]/55 hover:text-[var(--accent)]"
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
                <>
                  <button
                    type="button"
                    aria-label="close language menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setIsLanguageOpen(false)}
                  />
                  <div className="absolute right-0 z-50 mt-3 w-52 rounded-[3px] border border-[var(--line-strong)] bg-[var(--paper-soft)] shadow-[0_18px_40px_-24px_rgba(45,35,20,0.5)]">
                    <LanguageMenu />
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="-mr-2 rounded-full p-2 text-[var(--ink)] transition-colors hover:bg-[var(--paper-band)] lg:hidden"
            aria-label="toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <div className="border-t border-[var(--line)] py-5 lg:hidden">
            <nav className="grid grid-cols-2 gap-x-5">
              {navigationItems.map((item) => {
                const active = isActivePath(item.path);
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`border-b border-[var(--line)] py-3 text-sm ${
                      active ? 'text-[var(--accent)]' : 'text-[var(--ink)]/80'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <LanguageMenu mobile />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
