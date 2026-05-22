'use client';
import { Slider } from '@/components/ui/slider';

export interface Filters {
  category: string;
  priceMin: number;
  priceMax: number;
  shelfLifeMin: number;
  freshOnly: boolean;
}

const cats = [
  { id: '',                     label: 'Усі' },
  { id: 'trifle',               label: 'Трайфли' },
  { id: 'cheesecake-portion',   label: 'Чизкейки порц.' },
  { id: 'cheesecake-whole',     label: 'Чизкейки цілі' },
  { id: 'cake',                 label: 'Торти-трайфли' },
  { id: 'pastry',               label: 'Тістечка' },
  { id: 'pie',                  label: 'Пироги' },
  { id: 'mix',                  label: 'Мікси' },
];

interface Props {
  value: Filters;
  onChange: (v: Filters) => void;
  onReset: () => void;
}

export function CatalogFilters({ value, onChange, onReset }: Props) {
  const set = (patch: Partial<Filters>) => onChange({ ...value, ...patch });
  return (
    <div className="space-y-7 bg-surface rounded-card border border-line p-5">
      <div>
        <span className="text-12 uppercase tracking-widest text-muted block mb-3">КАТЕГОРІЯ</span>
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => {
            const active = c.id === value.category || (c.id === '' && !value.category);
            return (
              <button
                key={c.id || 'all'}
                type="button"
                onClick={() => set({ category: c.id })}
                className={`px-3 h-8 rounded-pill text-14 font-medium border transition-colors ${
                  active ? 'bg-accent text-white border-accent' : 'bg-bg border-line text-ink hover:border-accent'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-3">
          <span className="text-12 uppercase tracking-widest text-muted">ЦІНА, ₴</span>
          <span className="text-14 font-semibold t-num text-ink">{value.priceMin}–{value.priceMax}</span>
        </div>
        <Slider
          min={0} max={1000} step={10}
          value={[value.priceMin, value.priceMax]}
          onValueChange={([min, max]) => set({ priceMin: min, priceMax: max })}
        />
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-3">
          <span className="text-12 uppercase tracking-widest text-muted">ТЕРМІН СВІЖИЙ ≥</span>
          <span className="text-14 font-semibold t-num text-ink">{value.shelfLifeMin} діб</span>
        </div>
        <Slider min={0} max={10} step={1} value={[value.shelfLifeMin]} onValueChange={([v]) => set({ shelfLifeMin: v })} />
      </div>

      <button
        type="button"
        onClick={onReset}
        className="w-full text-14 text-muted hover:text-accent transition-colors"
      >
        Скинути фільтри
      </button>
    </div>
  );
}
