'use client';
import { getCatalog } from '@/lib/catalog';

interface Props {
  active: string;
  onChange: (id: string) => void;
}

export function CategoryPills({ active, onChange }: Props) {
  const cats = [
    { id: '', label: 'Усі' },
    ...getCatalog().categories.map((c: any) => ({ id: c.id, label: c.name_ua })),
  ];
  return (
    <div
      role="tablist"
      aria-label="Категорії"
      className="flex flex-wrap justify-center gap-2 mb-2 min-w-0"
    >
      {cats.map((c) => {
        const isActive = c.id === active || (c.id === '' && !active);
        return (
          <button
            key={c.id || 'all'}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => onChange(c.id)}
            className={`px-4 h-9 rounded-pill text-14 font-medium border transition-colors ${
              isActive
                ? 'bg-accent text-white border-accent'
                : 'bg-surface border-line text-ink hover:border-accent'
            }`}
          >
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
