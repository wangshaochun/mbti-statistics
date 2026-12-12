import type { AppProps } from 'next/app';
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
      <div className={`min-h-screen bg-gray-50 lang-${locale}`} lang={localeMeta[locale].htmlLang}>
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
    </I18nProvider>
  );
}
