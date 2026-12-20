import Link from './CrawlSafeLink';
import { useI18n } from '../i18n';
import { trustContent, type NoticeKind } from '../data/trustPages';

type Props = {
  kind: NoticeKind;
  className?: string;
  compact?: boolean;
};

/**
 * Shared trust note used by type, compatibility, statistics and diagnostics
 * pages. Styled to sit on the modern warm-white content surface.
 */
export default function TrustNotice({ kind, className = '', compact = false }: Props) {
  const { locale } = useI18n();
  const localeContent = trustContent[locale] ?? trustContent.ja;
  const notice = localeContent.notices[kind];
  const pages = localeContent.pages;

  return (
    <aside
      className={`rounded-2xl border border-[var(--surface-border)] bg-white font-sans shadow-[0_1px_2px_rgba(21,19,18,0.04)] ${
        compact ? 'px-4 py-4 sm:px-5' : 'px-5 py-5 sm:px-6 sm:py-6'
      } ${className}`}
      aria-label={notice.title}
    >
      {!compact && (
        <p className="g-eyebrow flex items-center gap-2">
          <span aria-hidden="true" className="h-px w-5 bg-[var(--brand)]" />
          {notice.eyebrow}
        </p>
      )}
      <h2
        className={`font-heading font-bold text-[var(--ink-strong)] ${
          compact ? 'text-[13.5px] leading-snug' : 'mt-2.5 text-[18px] leading-snug tracking-[-0.015em]'
        }`}
      >
        {notice.title}
      </h2>
      <ul
        className={`text-[12.5px] leading-6 text-[var(--text-muted)] ${
          compact ? 'mt-2 space-y-1.5' : 'mt-3.5 space-y-2.5'
        }`}
      >
        {notice.items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-[var(--brand)]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div
        className={`flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] ${
          compact ? 'mt-3' : 'mt-4 border-t border-[var(--surface-border)] pt-3'
        }`}
      >
        <Link
          href="/sources"
          className="text-[var(--ink-strong)] underline decoration-[var(--brand-line)] underline-offset-4 transition-colors hover:text-[var(--brand)]"
        >
          {pages.sources.navLabel}
        </Link>
        <Link
          href="/disclaimer"
          className="text-[var(--ink-strong)] underline decoration-[var(--brand-line)] underline-offset-4 transition-colors hover:text-[var(--brand)]"
        >
          {pages.disclaimer.navLabel}
        </Link>
      </div>
    </aside>
  );
}
