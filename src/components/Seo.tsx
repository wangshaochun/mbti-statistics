import Head from 'next/head';
import React from 'react';
import { useRouter } from 'next/router';
import seoConfig from '../config/seo.config';
import { useI18n } from '../i18n';
import { localeMeta, localizedPath, stripLocalePrefix, type Locale } from '../i18n/config';

type Props = {
  title?: string;
  description?: string;
  noIndex?: boolean;
  canonical?: string;
  image?: string;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    tags?: string[];
  };
  type?: 'website' | 'article';
  /** Limit hreflang alternates to locales where this page actually exists. */
  availableLocales?: Locale[];
};

const Seo: React.FC<Props> = ({
  title,
  description,
  noIndex,
  canonical,
  image,
  article,
  type = 'website',
  availableLocales,
}) => {
  const router = useRouter();
  const { locale, t } = useI18n();

  const siteName = t('common.siteName');
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | ${t('common.siteTagline')}`;
  const metaDescription = description || t('home.seoDescription');
  const ogImage = image ? `${seoConfig.siteUrl}${image}` : `${seoConfig.siteUrl}${seoConfig.defaultImage}`;

  // Canonical: keep the same path across locales, drop query/hash for stable SEO URLs.
  const asPath = router.asPath.split('#')[0].split('?')[0];
  const pathFromAsPath = stripLocalePrefix(asPath);
  let basePath = pathFromAsPath;
  if (canonical) {
    try {
      const canonicalUrl = new URL(canonical, seoConfig.siteUrl);
      basePath = stripLocalePrefix(canonicalUrl.pathname);
    } catch {
      basePath = stripLocalePrefix(canonical);
    }
  }
  if (!basePath.startsWith('/')) basePath = `/${basePath}`;

  const url = `${seoConfig.siteUrl}${localizedPath(basePath, locale)}`;
  const alternates = (availableLocales ?? (Object.keys(localeMeta) as Locale[])).slice();

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={t('meta.keywords').split(',').join(', ')} />
      <meta name="author" content={article?.author || t('meta.author')} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={localeMeta[locale].ogLocale} />
      {alternates
        .filter((item) => item !== locale)
        .map((item) => (
          <meta key={item} property="og:locale:alternate" content={localeMeta[item].ogLocale} />
        ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={seoConfig.twitter} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* hreflang */}
      {alternates.map((item) => (
        <link
          key={item}
          rel="alternate"
          hrefLang={localeMeta[item].htmlLang}
          href={`${seoConfig.siteUrl}${localizedPath(basePath, item)}`}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={`${seoConfig.siteUrl}${localizedPath(basePath, 'ja')}`}
      />

      {/* Article specific meta tags */}
      {type === 'article' && article && (
        <>
          {article.publishedTime && (
            <meta property="article:published_time" content={article.publishedTime} />
          )}
          {article.modifiedTime && (
            <meta property="article:modified_time" content={article.modifiedTime} />
          )}
          {article.author && <meta property="article:author" content={article.author} />}
          {article.tags &&
            article.tags.map((tag, index) => (
              <meta key={index} property="article:tag" content={tag} />
            ))}
        </>
      )}

      {/* JSON-LD Structured Data for Articles */}
      {type === 'article' && article && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: title,
              description: metaDescription,
              image: ogImage,
              author: {
                '@type': 'Person',
                name: article.author || t('meta.author'),
              },
              publisher: {
                '@type': 'Organization',
                name: siteName,
                logo: {
                  '@type': 'ImageObject',
                  url: `${seoConfig.siteUrl}/favicon.ico`,
                },
              },
              datePublished: article.publishedTime,
              dateModified: article.modifiedTime || article.publishedTime,
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': url,
              },
              inLanguage: localeMeta[locale].htmlLang,
            }),
          }}
        />
      )}

      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
    </Head>
  );
};

export default React.memo(Seo);
