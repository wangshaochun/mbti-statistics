import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Script from 'next/script';
import '../styles/globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { I18nProvider } from '../i18n';
import { localeMeta, normalizeLocale } from '../i18n/config';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const locale = normalizeLocale(router.locale);

  return (
    <I18nProvider>
      <div
        className={`site-stage text-[var(--ink)] lang-${locale}`}
        lang={localeMeta[locale].htmlLang}
      >
        <Head>
          <link rel="preload" as="image" href="/images/site-backdrop.svg" type="image/svg+xml" />
          <meta name="theme-color" content="#d8b183" />
        </Head>
        <div className="site-backdrop" aria-hidden="true" />
        <div className="site-frame app-surface text-[var(--ink)]">
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-7V0CSS09LK"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-7V0CSS09LK');
            `}
          </Script>
          <Header />
          <main>
            <Component {...pageProps} />
          </main>
          <Footer />
        </div>
      </div>
    </I18nProvider>
  );
}
