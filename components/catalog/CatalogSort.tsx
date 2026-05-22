'use client';

export type SortKey = 'name' | 'popularity' | 'new' | 'price-asc' | 'price-desc' | 'margin-desc';

const opts: { value: SortKey; label: string }[] = [
  { value: 'name',       label: 'За назвою' },
  { value: 'popularity', label: 'Популярні' },
  { value: 'new',        label: 'Нові' },
  { value: 'price-asc',  label: 'Ціна ↑' },
  { value: 'price-desc', label: 'Ціна ↓' },
  { value: 'margin-desc', label: 'Маржа ↓' },
];

export function CatalogSort({ value, onChange }: { value: SortKey; onChange: (v: SortKey) => void }) {
  return (
    <label className="inline-flex items-center gap-2 text-14">
      <span className="text-muted hidden sm:inline">Сортування:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortKey)}
        aria-label="Сортування"
        className="bg-surface border border-line rounded-input h-10 px-3 text-ink font-medium focus:border-accent focus:outline-none"
      >
        {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}
