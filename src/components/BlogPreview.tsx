import React from 'react';
import Link from './CrawlSafeLink';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
    <section className="pb-16 lg:pb-24">
      <div className="shell">
        {showTitle && (
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="g-eyebrow">Journal</p>
            <h2 className="mt-3 font-heading text-[clamp(1.9rem,3.3vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[var(--ink-strong)]">
              {t('blog.latestTitle')}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-[var(--text-muted)]">
              {t('blog.latestSubtitle')}
            </p>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {latestPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col rounded-2xl border border-[var(--surface-border)] bg-white p-6 shadow-[0_1px_2px_rgba(21,19,18,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--brand-line)] hover:shadow-[0_20px_40px_-24px_rgba(80,34,12,0.22)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--brand-soft)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.03em] text-[var(--brand-dark)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <time
                  dateTime={post.publishDate}
                  className="shrink-0 text-[11px] leading-none text-[var(--text-muted)]"
                >
                  {formatDate(post.publishDate)}
                </time>
              </div>

              <h3 className="mt-5 font-heading text-[17px] font-bold leading-[1.4] tracking-[-0.015em] text-[var(--ink-strong)]">
                <Link
                  href={`/blog/${post.id}`}
                  className="line-clamp-3 transition-colors duration-200 group-hover:text-[var(--brand)]"
                >
                  {post.title}
                </Link>
              </h3>

              <p className="mt-3 line-clamp-3 text-[13px] leading-6 text-[var(--text-muted)]">
                {post.excerpt}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[var(--text-muted)]">
                  <span className="truncate">{post.author}</span>
                  <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-[#c8beb6]" />
                  <span className="shrink-0">{t('common.readTime', { count: post.readTime })}</span>
                </div>
                <Link
                  href={`/blog/${post.id}`}
                  aria-label={`${t('blog.readMore')} · ${post.title}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-soft)] text-[var(--ink-strong)] transition-colors duration-200 group-hover:bg-[var(--brand)] group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {showTitle && (
          <div className="mt-8 flex justify-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--surface-border)] bg-white px-5 py-2.5 text-[13px] font-semibold text-[var(--ink-strong)] shadow-[0_1px_2px_rgba(21,19,18,0.04)] transition-colors duration-200 hover:border-[var(--brand-line)] hover:text-[var(--brand)]"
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
