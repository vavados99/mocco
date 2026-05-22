'use client';
import { CountUp } from '@/components/motion/CountUp';
import { Reveal } from '@/components/motion/Reveal';

interface StatItem { value: number; label: string; suffix?: string; }

export function StatsRibbon({ stats }: { stats: StatItem[] }) {
  return (
    <section aria-label="Ключові показники" className="bg-surface border-y border-line py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {stats.map((s, i) => {
              // Year-like values (>= 1900) render statically, no count-up
              const isYear = s.value >= 1900;
              return (
                <li key={i} className="text-center md:text-left">
                  <div className="font-display text-32 md:text-56 leading-none text-accent t-num font-bold">
                    {isYear ? (
                      <span>{s.value}{s.suffix ?? ''}</span>
                    ) : (
                      <CountUp end={s.value} suffix={s.suffix ?? ''} duration={1.6} />
                    )}
                  </div>
                  <div className="mt-2 text-12 uppercase tracking-widest text-muted">{s.label}</div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
