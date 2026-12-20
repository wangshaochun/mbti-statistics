import { useState } from 'react';
import Link from './CrawlSafeLink';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Brain,
  ChevronDown,
  Heart,
  Target,
} from 'lucide-react';
import type { TypeGridItem } from '../data/localized';
import { useI18n } from '../i18n';

type QuickStartCardProps = {
  items: TypeGridItem[];
};

const QuickStartCard = ({ items }: QuickStartCardProps) => {
  const { t } = useI18n();
  const fallbackType = items.find((item) => item.type === 'INFP')?.type ?? items[0]?.type ?? 'INFP';
  const [selectedType, setSelectedType] = useState(fallbackType);
  const selected = items.find((item) => item.type === selectedType) ?? items[0];

  const quickLinks = [
    { href: '/diagnostics', label: t('home.heroCtaDiagnostics'), icon: Target },
    { href: '/compatibility', label: t('home.heroCtaCompatibility'), icon: Heart },
    { href: '/statistics', label: t('home.viewAllStats'), icon: BarChart3 },
    { href: '/types', label: t('home.viewAllTypes'), icon: Brain },
  ];

  return (
    <div className="mx-auto w-full max-w-[760px] rounded-2xl border border-[var(--surface-border)] bg-white p-4 text-left shadow-[0_22px_55px_-28px_rgba(80,34,12,0.3),0_1px_2px_rgba(21,19,18,0.04)] sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <p className="font-heading text-[14.5px] font-bold leading-snug tracking-[-0.015em] text-[var(--ink-strong)] sm:text-[15.5px]">
          {t('home.quickStartTitle')}
        </p>
        <div className="mt-1 hidden shrink-0 items-center gap-1.5 sm:flex" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#7b5ce6]" />
          <span className="h-2 w-2 rounded-full bg-[#169c88]" />
          <span className="h-2 w-2 rounded-full bg-[#2f7de1]" />
          <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
        </div>
      </div>

      <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-[#171412] p-2 pl-4 sm:gap-3">
        <div className="relative min-w-0 flex-1">
          <select
            aria-label={t('preview.selectType')}
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
            className="w-full cursor-pointer appearance-none truncate bg-transparent pr-7 font-mono text-[12.5px] font-medium tracking-[-0.01em] text-white outline-none sm:text-[13.5px]"
          >
            {items.map((item) => (
              <option key={item.type} value={item.type} className="text-[var(--ink-strong)]">
                {item.type} · {item.name}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/55"
          />
        </div>
        <Link
          href={`/type/${(selected?.type ?? fallbackType).toLowerCase()}`}
          aria-label={t('home.quickStartButton')}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[10px] bg-[var(--brand)] px-3.5 text-[12.5px] font-heading font-bold text-white transition-colors duration-200 hover:bg-[var(--brand-dark)] sm:h-11 sm:px-4"
        >
          <span className="hidden sm:inline">{t('home.quickStartButton')}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[11px] font-medium text-[var(--text-muted)]">
          {t('home.quickLinks')}
        </span>
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--surface-border)] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[var(--ink-strong)] transition-colors duration-200 hover:border-[var(--brand-line)] hover:bg-[var(--brand-soft)] hover:text-[var(--brand-dark)]"
            >
              <Icon className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{link.label}</span>
              <ArrowUpRight className="h-3 w-3 text-[#b9aea6] transition-colors group-hover:text-[var(--brand)]" />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default QuickStartCard;
