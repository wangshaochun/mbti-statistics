import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogPostMeta } from '../lib/blog';
import { useI18n } from '../i18n';

interface BlogPreviewProps {
  limit?: number;
  showTitle?: boolean;
  posts?: BlogPostMeta[];
}

const BlogPreview: React.FC<BlogPreviewProps> = ({
  limit = 3,
  showTitle = true,
  posts = [],
}) => {
  const { t, formatDate } = useI18n();
  const latestPosts = posts
    .slice()
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, limit);

  return (
    <section className="py-20 lg:py-28">
      <div className="shell">
        {showTitle && (
          <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Journal</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {t('blog.latestTitle')}
              </h2>
            </div>
            <p className="max-w-xl text-[15px] leading-7 text-[var(--muted)]">
              {t('blog.latestSubtitle')}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 border-t border-[var(--line)] md:grid-cols-3">
          {latestPosts.map((post, index) => (
            <article
              key={post.id}
              className="group flex flex-col border-b border-[var(--line)] py-8 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0 lg:px-9"
            >
              <div className="flex items-center justify-between gap-4 text-[11px] text-[var(--muted)]">
                <span className="font-display text-sm leading-none text-[var(--accent)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <time dateTime={post.publishDate} className="tracking-[0.08em]">
                  {formatDate(post.publishDate)}
                </time>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] tracking-[0.04em] text-[var(--muted)]">
                {post.tags.slice(0, 3).map((tag: string) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>

              <h3 className="mt-3 font-display text-[1.55rem] leading-[1.35] tracking-[-0.01em] text-[var(--ink)] lg:text-[1.7rem]">
                <Link
                  href={`/blog/${post.id}`}
                  className="line-clamp-3 transition-colors duration-200 group-hover:text-[var(--accent)]"
                >
                  {post.title}
                </Link>
              </h3>

              <p className="mt-4 line-clamp-3 text-sm leading-7 text-[var(--muted)]">
                {post.excerpt}
              </p>

              <div className="mt-auto pt-8">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--muted)]">
                  <span>{post.author}</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--faint)]" />
                  <span>{t('common.readTime', { count: post.readTime })}</span>
                </div>
                <Link
                  href={`/blog/${post.id}`}
                  className="mt-4 inline-flex items-center gap-2 text-[13px] text-[var(--accent)] transition-colors hover:text-[var(--accent-deep)]"
                >
                  {t('blog.readMore')}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {showTitle && (
          <div className="mt-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-6 py-3 text-[13px] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)] hover:text-[var(--accent)]"
            >
              {t('blog.viewAllPosts')}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPreview;
