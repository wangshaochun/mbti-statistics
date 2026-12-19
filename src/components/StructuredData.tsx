import Head from 'next/head';
import { useI18n } from '../i18n';
import seoConfig from '../config/seo.config';

type FAQStructuredDataProps = {
  faqs: Array<{
    question: string;
    answer: string;
  }>;
};

export function FAQStructuredData({ faqs }: FAQStructuredDataProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}


type BreadcrumbStructuredDataProps = {
  items: Array<{
    name: string;
    url: string;
  }>;
};

export function BreadcrumbStructuredData({ items }: BreadcrumbStructuredDataProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}

type OrganizationStructuredDataProps = {
  name: string;
  url: string;
  logo?: string;
  description?: string;
  sameAs?: string[];
};

export function OrganizationStructuredData({
  name,
  url,
  logo,
  description,
  sameAs
}: OrganizationStructuredDataProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${seoConfig.siteUrl}/#organization`,
    name: name,
    url: url,
    ...(logo && { logo: logo }),
    ...(description && { description: description }),
    ...(sameAs && { sameAs: sameAs })
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}

type WebPageStructuredDataProps = {
  name: string;
  description: string;
  url: string;
  dateModified?: string;
};

export function WebPageStructuredData({ name, description, url, dateModified }: WebPageStructuredDataProps) {
  const { t } = useI18n();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: name,
    description: description,
    url: url,
    ...(dateModified && { dateModified }),
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${seoConfig.siteUrl}/#website`,
      name: t('common.siteName'),
      url: `${seoConfig.siteUrl}/`
    }
  };

  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </Head>
  );
}

