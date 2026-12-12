import React from 'react';
import Link from 'next/link';
import type { TypeGridItem } from '../data/localized';

interface TypeGridProps {
  preview?: boolean;
  items: TypeGridItem[];
}

const TypeGrid: React.FC<TypeGridProps> = ({ preview = false, items }) => {
  const displayTypes = React.useMemo(() => (preview ? items.slice(0, 8) : items), [preview, items]);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {displayTypes.map((item) => (
        <Link
          key={item.type}
          href={`/type/${item.type.toLowerCase()}`}
          className={`p-4 rounded-xl border-2 ${item.color} hover:shadow-md transition-all duration-200 group hover:scale-105`}
        >
          <div className="text-center">
            <div className="text-lg font-bold mb-1">{item.type}</div>
            <div className="text-sm font-semibold mb-2">{item.name}</div>
            <div className="text-xs opacity-75 mb-2">{item.category}</div>
            <div className="text-xs leading-tight line-clamp-4">{item.description}</div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default React.memo(TypeGrid);
