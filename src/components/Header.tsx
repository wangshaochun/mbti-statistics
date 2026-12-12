import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Menu,
  X,
  Brain,
  Heart,
  Users,
  BarChart3,
  Gamepad2,
  TestTube,
  BookOpen,
  Briefcase,
  Globe,
  Check,
} from 'lucide-react';
import { useI18n } from '../i18n';
import { localeMeta, type Locale } from '../i18n/config';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const router = useRouter();
  const { t, locale, locales } = useI18n();

  const navigationItems = [
    { path: '/types', label: t('nav.types'), icon: Brain },
    { path: '/compatibility', label: t('nav.compatibility'), icon: Heart },
    { path: '/statistics', label: t('nav.statistics'), icon: BarChart3 },
    { path: '/characters', label: t('nav.characters'), icon: Gamepad2 },
    { path: '/diagnostics', label: t('nav.diagnostics'), icon: TestTube },
    { path: '/careers', label: t('nav.careers'), icon: Briefcase },
    { path: '/blog', label: t('nav.blog'), icon: BookOpen },
  ];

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

  const LanguageMenu = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? 'mt-3 space-y-1 border-t border-gray-100 pt-3' : 'py-2'}>
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => changeLocale(item)}
          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
            item === locale
              ? 'bg-blue-50 font-semibold text-blue-700'
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <span>{localeMeta[item].label}</span>
          {item === locale ? <Check className="h-4 w-4" /> : null}
        </button>
      ))}
    </div>
  );

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-shrink-0 items-center space-x-2 group">
            <div className="w-12 h-12 bg-[#4FC3F7] border-2 border-gray-900 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center group-hover:-translate-y-1 transition-transform">
              <Users className="w-7 h-7 text-gray-900" />
            </div>
            <div className="hidden sm:block">
              <h4 className="text-lg font-bold leading-tight text-gray-900 whitespace-nowrap">{t('common.brandShort')}</h4>
              <p className="text-[11px] leading-tight text-gray-500 whitespace-nowrap">{t('common.headerTagline')}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-0.5">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className="flex flex-shrink-0 items-center space-x-1 px-2.5 py-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="text-[13px] font-medium whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}

            {/* Language dropdown */}
            <div className="relative ml-2">
              <button
                type="button"
                onClick={() => setIsLanguageOpen((open) => !open)}
                className="flex flex-shrink-0 items-center space-x-1 rounded-lg border border-gray-200 px-2.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
                aria-label={t('common.switchLanguage')}
                aria-expanded={isLanguageOpen}
              >
                <Globe className="h-4 w-4" />
                <span>{localeMeta[locale].shortLabel}</span>
              </button>
              {isLanguageOpen && (
                <>
                  <button
                    type="button"
                    aria-label="close language menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setIsLanguageOpen(false)}
                  />
                  <div className="absolute right-0 z-50 mt-2 w-48 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                    <LanguageMenu />
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="xl:hidden py-4 border-t border-gray-100">
            <nav className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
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
