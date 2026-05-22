'use client';
interface Bar { label: string; value: number; active?: boolean; }
interface Props { bars: Bar[]; }

export function ProfitChart({ bars }: Props) {
  const max = Math.max(...bars.map((b) => b.value), 1);
  return (
    <div className="grid grid-cols-3 gap-3 items-end h-32">
      {bars.map((b, i) => {
        const h = Math.max(8, (b.value / max) * 100);
        return (
          <div key={i} className="flex flex-col items-center gap-2 h-full justify-end">
            <span className={`text-12 font-semibold t-num ${b.active ? 'text-accent' : 'text-white/60'}`}>
              {Math.round(b.value).toLocaleString('uk-UA').replace(/,/g, ' ')}
            </span>
            <div
              className={`w-full rounded-t transition-all duration-700 ease-out ${b.active ? 'bg-accent' : 'bg-white/15'}`}
              style={{ height: `${h}%` }}
              aria-label={`${b.label}: ${b.value}`}
            />
            <span className={`text-12 ${b.active ? 'text-white' : 'text-white/50'}`}>{b.label}</span>
          </div>
        );
      })}
    </div>
  );
}
