import Link from './CrawlSafeLink';
import type { TypeGridItem } from '../data/localized';

type TypeTileGridProps = {
  items: TypeGridItem[];
  ariaLabel?: string;
};

const groupTone: Record<string, { badge: string; hover: string }> = {
  NT: {
    badge: 'bg-[#f0ebff] text-[#6a4cde]',
    hover: 'hover:border-[#cfc0ff] hover:shadow-[0_12px_26px_-18px_rgba(106,76,222,0.5)]',
  },
  NF: {
    badge: 'bg-[#e6f6f0] text-[#0e8a72]',
    hover: 'hover:border-[#b9e5d7] hover:shadow-[0_12px_26px_-18px_rgba(14,138,114,0.45)]',
  },
  SJ: {
    badge: 'bg-[#eaf2ff] text-[#256bc9]',
    hover: 'hover:border-[#bfd8ff] hover:shadow-[0_12px_26px_-18px_rgba(37,107,201,0.45)]',
  },
  SP: {
    badge: 'bg-[#fff0e8] text-[#de5429]',
    hover: 'hover:border-[#ffd2bf] hover:shadow-[0_12px_26px_-18px_rgba(222,84,41,0.45)]',
  },
};

const TypeTileGrid = ({ items, ariaLabel }: TypeTileGridProps) => (
  <div
    aria-label={ariaLabel}
    className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8"
  >
    {items.map((item) => {
      const group = item.type.slice(1, 3);
      const tone = groupTone[group] ?? groupTone.NF;
      return (
        <Link
          key={item.type}
          href={`/type/${item.type.toLowerCase()}`}
          title={`${item.type} · ${item.name}`}
          className={`group flex min-w-0 items-center gap-2 rounded-xl border border-[var(--surface-border)] bg-white px-2.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 ${tone.hover}`}
        >
          <span
            aria-hidden="true"
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-heading text-[9.5px] font-extrabold leading-none tracking-[-0.02em] ${tone.badge}`}
          >
            {group}
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-[12.5px] font-bold leading-none tracking-[-0.01em] text-[var(--ink-strong)] transition-colors duration-200 group-hover:text-[var(--brand)]">
              {item.type}
            </span>
            <span className="mt-1.5 block truncate text-[11px] leading-none text-[var(--text-muted)]">
              {item.name}
            </span>
          </span>
        </Link>
      );
    })}
  </div>
);

export default TypeTileGrid;
