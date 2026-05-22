'use client';
import { home } from '@/lib/home';
import { kharkivDistricts } from '@/lib/kharkivMap';
import { ColdChainWidget } from '@/components/ColdChainWidget';
import { Reveal } from '@/components/motion/Reveal';
import { MapKharkiv } from '@/components/logistics/MapKharkiv';
import { Eyebrow } from '@/components/ui/Eyebrow';

export function LogisticsSection() {
  const { eyebrow, h2, sla } = home.logistics;

  return (
    <section id="logistics" className="bg-dark text-white py-24 md:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(212, 82, 30, 0.2) 0%, transparent 60%)',
        }}
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-6 relative">
        <Reveal>
          <Eyebrow className="mb-3 text-accent-soft">{eyebrow}</Eyebrow>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <h2 className="font-display text-32 md:text-56 leading-[1.05] text-white max-w-2xl text-balance">
              {h2}
            </h2>
            <ColdChainWidget temp={4.2} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 items-start">
          <Reveal>
            <div className="bg-white/5 backdrop-blur-sm rounded-card border border-white/10 p-6">
              <span className="text-12 uppercase tracking-widest text-white/60 block mb-4">
                КАРТА ХАРКОВА · 9 РАЙОНІВ
              </span>
              <MapKharkiv />

              {/* Desktop legend */}
              <div className="mt-5 hidden md:grid grid-cols-2 gap-x-6 gap-y-2 text-14">
                {kharkivDistricts.map((d) => {
                  const has = d.partnerCount > 0;
                  return (
                    <div key={d.id} className="flex items-center justify-between border-b border-white/10 pb-2">
                      <span className="text-white/85 inline-flex items-center gap-2">
                        <span className={`h-1.5 w-1.5 rounded-pill ${has ? 'bg-accent' : 'bg-white/20'}`} aria-hidden />
                        {d.label}
                      </span>
                      <span className="font-semibold t-num text-white/85">+{d.fee} ₴</span>
                    </div>
                  );
                })}
                <div className="flex items-center justify-between border-b border-white/10 pb-2 col-span-2 mt-2">
                  <span className="text-white/85">Область (≤70 км)</span>
                  <span className="font-semibold t-num text-white/85">+50 ₴</span>
                </div>
              </div>

              {/* Mobile chips scroll */}
              <div className="md:hidden -mx-2 mt-5 overflow-x-auto" aria-label="Райони">
                <div className="flex gap-2 px-2 pb-2">
                  {kharkivDistricts.map((d) => {
                    const has = d.partnerCount > 0;
                    return (
                      <span
                        key={d.id}
                        className={`shrink-0 inline-flex items-center gap-2 px-3 h-8 rounded-pill text-12 border ${
                          has ? 'bg-accent/20 border-accent/40 text-white' : 'bg-white/5 border-white/15 text-white/80'
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-pill ${has ? 'bg-accent' : 'bg-white/40'}`} aria-hidden />
                        {d.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-6">
              <article className="bg-white/5 backdrop-blur-sm rounded-card border border-white/10 overflow-hidden">
                <div className="aspect-[4/3] relative bg-white/5 grid place-items-center">
                  <span className="text-12 uppercase tracking-widest text-white/50">очікуємо реальне фото</span>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-2 px-3 h-7 rounded-pill bg-dark/70 text-white text-12 font-semibold border border-white/20 shadow-sm">
                    <span className="relative flex h-2 w-2" aria-hidden>
                      <span className="absolute inline-flex h-full w-full rounded-pill bg-emerald-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex rounded-pill h-2 w-2 bg-emerald-400" />
                    </span>
                    4.2 °C
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-14 text-white/85">
                    Логер температури в авто. Лог на сервері 30 днів. <strong className="font-semibold text-white">&gt; 8 °C довше 30 хв = заміна партії за наш рахунок.</strong>
                  </p>
                </div>
              </article>
              <ul className="space-y-3">
                {sla.map((line, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="mt-1 h-2 w-2 rounded-pill bg-accent shrink-0" aria-hidden />
                    <span className="text-16 text-white/90">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
