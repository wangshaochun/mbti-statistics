import React from 'react';
import Link from './CrawlSafeLink';
import { ArrowUpRight } from 'lucide-react';
import type { TypeGridItem } from '../data/localized';

interface TypeGridProps {
  preview?: boolean;
  items: TypeGridItem[];
}

const groupAccent: Record<string, string> = {
  NT: '#974621',
  NF: '#67735d',
  SJ: '#4e6070',
  SP: '#ad8143',
};

const TypeGrid: React.FC<TypeGridProps> = ({ preview = false, items }) => {
  const displayTypes = React.useMemo(() => (preview ? items.slice(0, 8) : items), [preview, items]);

  return (
    <div className="grid grid-cols-2 border-l border-t border-[var(--line)] lg:grid-cols-4">
      {displayTypes.map((item) => {
        const accent = groupAccent[item.type.slice(1, 3)] ?? '#67735d';
        return (
          <Link
            key={item.type}
            href={`/type/${item.type.toLowerCase()}`}
            className="group relative flex min-h-[146px] flex-col border-b border-r border-[var(--line)] bg-transparent p-4 transition-colors duration-300 hover:bg-[#f1e9da] sm:min-h-[190px] sm:p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[9px] uppercase leading-4 tracking-[0.1em] text-[var(--muted)] sm:text-[10px] sm:tracking-[0.13em]">
                {item.category}
              </span>
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: accent }}
              />
            </div>

            <div className="mt-3 font-display text-[2.1rem] leading-none tracking-[-0.03em] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:mt-4 sm:text-[2.5rem]">
              {item.type}
            </div>
            <div className="mt-2 text-[13px] text-[var(--ink)]/80 sm:mt-2.5 sm:text-sm">{item.name}</div>
            <p className="mt-2 hidden line-clamp-2 pr-4 text-[12.5px] leading-6 text-[var(--muted)] sm:block">
              {item.description}
            </p>

            <ArrowUpRight
              aria-hidden="true"
              className="absolute bottom-4 right-4 h-4 w-4 text-[var(--accent)] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 sm:bottom-5 sm:right-5"
            />
          </Link>
        );
      })}
    </div>
  );
};

export default React.memo(TypeGrid);
