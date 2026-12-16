import Head from 'next/head';
import { useI18n } from '../i18n';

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

type ArticleStructuredDataProps = {
  title: string;
  description: string;
  author: string;
  publishDate: string;
  updatedDate?: string;
  image?: string;
  url: string;
};

export function ArticleStructuredData({
  title,
  description,
  author,
  publishDate,
  updatedDate,
  image,
  url
}: ArticleStructuredDataProps) {
  const { t } = useI18n();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    author: {
      '@type': 'Person',
      name: author
    },
    datePublished: publishDate,
    dateModified: updatedDate || publishDate,
    ...(image && { image: image }),
    publisher: {
      '@type': 'Organization',
      name: t('common.siteName'),
      logo: {
        '@type': 'ImageObject',
        url: 'https://mbti-aisho.com/logo.png' // Update with actual logo URL
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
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
      name: t('common.siteName'),
      url: 'https://mbti-aisho.com' // Update with actual site URL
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

