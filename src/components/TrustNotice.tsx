import Link from 'next/link';
import { useI18n } from '../i18n';
import { trustContent, type NoticeKind } from '../data/trustPages';

type Props = {
  kind: NoticeKind;
  className?: string;
};

/**
 * Editorial trust note shared by type, compatibility, statistics and
 * diagnostics pages. Uses the paper/ink design tokens introduced with the
 * homepage restyle so it sits naturally on both old and new layouts.
 */
export default function TrustNotice({ kind, className = '' }: Props) {
  const { locale } = useI18n();
  const localeContent = trustContent[locale] ?? trustContent.ja;
  const notice = localeContent.notices[kind];
  const pages = localeContent.pages;

  return (
    <aside
      className={`paper-card rounded-[3px] border border-[var(--line)] px-5 py-5 font-sans sm:px-6 sm:py-6 ${className}`}
      aria-label={notice.title}
    >
      <p className="eyebrow flex items-center gap-2">
        <span aria-hidden="true" className="h-px w-5 bg-[var(--accent)]" />
        {notice.eyebrow}
      </p>
      <h2 className="mt-2.5 font-display text-[1.15rem] leading-snug tracking-[-0.01em] text-[var(--ink)]">
        {notice.title}
      </h2>
      <ul className="mt-3.5 space-y-2.5 text-[13px] leading-6 text-[var(--muted)]">
        {notice.items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[0.62rem] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-[var(--line)] pt-3 text-xs">
        <Link
          href="/sources"
          className="text-[var(--ink)]/80 underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
        >
          {pages.sources.navLabel}
        </Link>
        <Link
          href="/disclaimer"
          className="text-[var(--ink)]/80 underline decoration-[var(--line-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
        >
          {pages.disclaimer.navLabel}
        </Link>
      </div>
    </aside>
  );
}
