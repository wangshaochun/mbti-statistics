import React, { useEffect, useState } from 'react';
import Link from '../../components/CrawlSafeLink';
import { useRouter } from 'next/router';
import { Calendar, Clock, User, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import Seo from '../../components/Seo';
import type { BlogPostMeta } from '../../lib/blog';
import { locales, normalizeLocale } from '../../i18n/config';
import { isBlogEnabled, isIndexableBlogPost } from '../../lib/indexing';
import { useI18n } from '../../i18n';

type BlogPageProps = {
  posts: BlogPostMeta[];
  popularTags: string[];
};

export async function getStaticProps({ locale }: { locale?: string }) {
  const activeLocale = normalizeLocale(locale);
  if (!isBlogEnabled(activeLocale)) return { notFound: true } as const;
  const { getAllBlogMetas, getPopularTags } = await import('../../lib/blog');
  const posts = getAllBlogMetas(activeLocale).filter((post) => isIndexableBlogPost(post.id, activeLocale));
  const popularTags = getPopularTags(activeLocale);
  return { props: { posts, popularTags } };
}

const BlogPage = ({ posts, popularTags }: BlogPageProps) => {
  const router = useRouter();
  const { t, formatDate } = useI18n();
  const [selectedTag, setSelectedTag] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const POSTS_PER_PAGE = 30;

  useEffect(() => {
    if (!router.isReady) return;
    const tagFromQuery = typeof router.query.tag === 'string' ? router.query.tag : '';
    setSelectedTag(tagFromQuery);
    setCurrentPage(1);
  }, [router.isReady, router.query.tag]);

  const updateTag = (nextTag: string) => {
    setSelectedTag(nextTag);
    setCurrentPage(1);
    void router.push(
      {
        pathname: '/blog',
        query: nextTag ? { tag: nextTag } : {},
      },
      undefined,
      { shallow: true }
    );
  };

  const filteredPosts = posts
    .filter((post) => {
      const matchesTag = !selectedTag || post.tags.includes(selectedTag);
      return matchesTag;
    })
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Seo
        title={t('blog.seoTitle')}
        description={t('blog.seoDescription')}
        availableLocales={locales.filter(isBlogEnabled)}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ヘッダーセクション */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('blog.title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('blog.subtitle')}
          </p>
        </div>

        {/* タグフィルター */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="text-center mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">{t('blog.tagFilterTitle')}</h3>
            <p className="text-gray-600">{t('blog.tagFilterDesc')}</p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => updateTag('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                !selectedTag
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t('blog.allTags')}
            </button>
            {popularTags.map((tag: string) => (
              <button
                key={tag}
                onClick={() => updateTag(selectedTag === tag ? '' : tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedTag === tag
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* 記事一覧 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* 記事画像 */}
              {post.image && (
                <div className="aspect-video bg-gray-50">
                  <img src={post.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
                </div>
              )}

              <div className="p-6">
                {/* タイトル */}
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  <Link
                    href={`/blog/${post.id}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>

                {/* 概要 */}
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* メタ情報 */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      <span>{t('blog.editorialByline')}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{t('common.readTime', { count: post.readTime })}</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{formatDate(post.publishDate)}</span>
                  </div>
                </div>

                {/* タグ */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 3).map((tag: string) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                  {post.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                      +{post.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* 続きを読むボタン */}
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  {t('blog.readMore')} →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <details className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
          <summary className="cursor-pointer font-semibold">{t('blog.seoTitle')}</summary>
          <ul className="mt-4 grid gap-2 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.id}>
                <Link href={`/blog/${post.id}`} prefetch={false} className="text-sm text-blue-700 hover:underline">{post.title}</Link>
              </li>
            ))}
          </ul>
        </details>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 mt-12">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label={t('blog.prev')}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-10 h-10 rounded-lg border ${
                  currentPage === page
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label={t('blog.next')}
              className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* 検索結果なし */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <Tag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                {t('blog.noPosts')}
              </h3>
              <p className="text-gray-500 mb-4">
                {t('blog.noResultsDesc')}
              </p>
              <button
                onClick={() => updateTag('')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t('blog.showAll')}
              </button>
            </div>
          </div>
        )}

        {/* 記事数表示 */}
        {filteredPosts.length > 0 && (
          <div className="text-center mt-8 text-gray-600">
            {t('blog.resultCount', { count: filteredPosts.length })}
          </div>
        )}
      </div>
    </>
  );
};

export default BlogPage;
