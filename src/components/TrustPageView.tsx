import Link from './CrawlSafeLink';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Seo from './Seo';
import { BreadcrumbStructuredData, WebPageStructuredData } from './StructuredData';
import { useI18n } from '../i18n';
import seoConfig from '../config/seo.config';
import {
  trustContent,
  trustSlugs,
  type TrustSection,
  type TrustSlug,
} from '../data/trustPages';

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="border-b border-[var(--line)] pb-3 font-display text-[1.4rem] leading-[1.35] tracking-[-0.015em] text-[var(--ink)] sm:text-[1.55rem]">
      {children}
    </h2>
  );
}

function renderSection(section: TrustSection, index: number) {
  const heading = section.heading ? <SectionHeading>{section.heading}</SectionHeading> : null;

  if (section.kind === 'paragraphs') {
    return (
      <section key={`${section.kind}-${index}`} id={section.id} className="scroll-mt-24 space-y-5">
        {heading}
        <div className="space-y-4 text-[15px] leading-[1.95] text-[var(--ink-soft)]/90">
          {section.paragraphs.map((paragraph) => typeof paragraph === 'string' ? (
            <p key={paragraph}>{paragraph}</p>
          ) : (
            <p key={paragraph.reference.url}>
              {paragraph.before}
              <a href={paragraph.reference.url} className="underline underline-offset-4">
                {paragraph.reference.label}
              </a>
              {paragraph.after}
            </p>
          ))}
        </div>
      </section>
    );
  }

  if (section.kind === 'bullets') {
    return (
      <section key={`${section.kind}-${index}`} className="space-y-5">
        {heading}
        <ul className="space-y-3 text-[15px] leading-[1.85] text-[var(--ink-soft)]/90">
          {section.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.72rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (section.kind === 'numbered') {
    return (
      <section key={`${section.kind}-${index}`} className="space-y-5">
        {heading}
        <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {section.items.map((item, itemIndex) => (
            <li key={item.title} className="grid grid-cols-[2.25rem_1fr] gap-4 py-5 sm:grid-cols-[3rem_1fr]">
              <span className="font-display text-[1.35rem] leading-none text-[var(--accent)]">
                {String(itemIndex + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-sans text-[15px] font-semibold leading-7 text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-[1.9] text-[var(--muted)]">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (section.kind === 'table') {
    return (
      <section key={`${section.kind}-${index}`} className="space-y-5">
        {heading}
        <div className="paper-card overflow-x-auto rounded-[3px] border border-[var(--line)]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--line-strong)]">
                {section.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--muted)] sm:px-5"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row) => (
                <tr key={row[0]} className="border-b border-[var(--line)] align-top last:border-b-0">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cell}
                      className={`px-4 py-4 leading-[1.8] sm:px-5 ${
                        cellIndex === 0
                          ? 'font-medium text-[var(--ink)]'
                          : 'text-[var(--muted)]'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {section.note ? (
          <p className="text-xs leading-6 text-[var(--faint)]">{section.note}</p>
        ) : null}
      </section>
    );
  }

  return (
    <section key={`${section.kind}-${index}`} className="space-y-5">
      {heading}
      <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {section.items.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-4 text-[15px] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              <span>{item.label}</span>
              <span className="flex items-center gap-2 text-xs text-[var(--muted)]">
                {item.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function TrustPageView({ slug }: { slug: TrustSlug }) {
  const { t, locale, formatDate, localePath } = useI18n();
  const localeContent = trustContent[locale] ?? trustContent.ja;
  const page = localeContent.pages[slug];
  const url = `${seoConfig.siteUrl}${localePath(`/${slug}`)}`;
  const otherSlugs = trustSlugs.filter((item) => item !== slug);

  return (
    <div className="min-h-screen pb-20 font-sans text-[var(--ink)]">
      <Seo title={page.seoTitle} description={page.seoDescription} />
      <BreadcrumbStructuredData
        items={[
          { name: t('common.home'), url: `${seoConfig.siteUrl}${localePath('/')}` },
          { name: page.navLabel, url },
        ]}
      />
      <WebPageStructuredData
        name={page.title}
        description={page.seoDescription}
        url={url}
        dateModified={new Date(page.updated).toISOString()}
      />

      <article>
        <header className="border-b border-[var(--line)] pb-10 pt-12 lg:pb-12 lg:pt-16">
          <div className="shell">
            <div className="mx-auto max-w-3xl">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {t('common.backHome')}
              </Link>
              <p className="eyebrow mt-8 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[var(--accent)]" />
                {page.eyebrow}
              </p>
              <h1 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.05rem)] leading-[1.15] tracking-[-0.02em] text-[var(--ink)] [text-wrap:balance]">
                {page.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.9] text-[var(--muted)]">
                {page.lead}
              </p>
              <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-[var(--faint)]">
                {localeContent.updatedLabel} · {formatDate(page.updated)}
              </p>
            </div>
          </div>
        </header>

        <div className="shell pt-10 lg:pt-14">
          <div className="mx-auto max-w-3xl space-y-12">
            {page.sections.map((section, index) => renderSection(section, index))}
          </div>

          <nav className="mx-auto mt-16 max-w-3xl border-t border-[var(--line-strong)] pt-8" aria-label={localeContent.relatedHeading}>
            <p className="eyebrow">{localeContent.relatedHeading}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {otherSlugs.map((other) => (
                <Link
                  key={other}
                  href={`/${other}`}
                  className="paper-card group flex items-center justify-between gap-3 rounded-[3px] border border-[var(--line)] px-4 py-4 transition-colors duration-200 hover:border-[var(--ink)]/55"
                >
                  <span className="font-display text-[1.05rem] leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {localeContent.pages[other].navLabel}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]" />
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </article>
    </div>
  );
}
