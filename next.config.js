import createMDX from '@next/mdx';
import remarkGfm from 'remark-gfm';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  i18n: {
    locales: ['ja', 'en', 'ko', 'es', 'zh', 'ru'],
    defaultLocale: 'ja',
    localeDetection: false,
  },
  async rewrites() {
    return [
      ...['pages', 'types', 'compatibility', 'topics', 'blog'].map((section) => ({
        source: `/sitemap-${section}.xml`,
        destination: `/api/sitemap.xml?section=${section}`,
      })),
      {
        source: '/sitemap-:language(ja|en|ko|es|zh|ru).xml',
        destination: '/api/sitemap.xml?language=:language',
      },
    ];
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
