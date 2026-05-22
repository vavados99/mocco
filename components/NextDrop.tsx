import { nextDrop } from '@/lib/nextDrop';
import { Reveal } from '@/components/motion/Reveal';

export function NextDrop() {
  if (!nextDrop.length) return null;
  return (
    <section id="next-drop" className="bg-bg py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-12 uppercase tracking-widest text-muted mb-3">НАСТУПНІ НОВИНКИ</p>
          <h2 className="font-display text-32 md:text-56 leading-[1.05] text-ink mb-12 max-w-2xl text-balance">
            Що вже на тестуванні і скоро у вітрині
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {nextDrop.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.08}>
              <article className="bg-surface rounded-card border border-line shadow-sm overflow-hidden h-full flex flex-col">
                <div className="aspect-[4/3] bg-line/40 grid place-items-center text-12 uppercase tracking-widest text-muted">
                  {d.imageSrc ? null : 'Очікуємо фото'}
                </div>
                <div className="p-5">
                  <span className="text-12 uppercase tracking-widest text-accent font-bold">{d.status === 'test' ? 'НА ТЕСТІ' : d.status === 'seasonal' ? 'СЕЗОННИЙ' : 'ПЕРЕДЗАМОВЛЕННЯ'}</span>
                  <h3 className="font-display text-22 font-semibold text-ink mt-1 mb-1">{d.title}</h3>
                  <p className="text-14 text-muted mb-3">{d.subtitle}</p>
                  <p className="text-12 text-muted t-num">{d.date}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
