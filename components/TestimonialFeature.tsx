import Image from 'next/image';
import { Quote } from 'lucide-react';
import { home } from '@/lib/home';
import { Reveal } from '@/components/motion/Reveal';

export function TestimonialFeature() {
  const t = home.socialProof?.testimonial;
  if (!t || !t.body) return null;

  const hasPhoto = Boolean(t.photoSrc);

  return (
    <section id="testimonial" className="py-24 md:py-32 relative" style={{ backgroundColor: '#F2EBDF' }}>
      <Quote
        aria-hidden
        className="absolute top-12 right-12 text-accent/15"
        style={{ width: 180, height: 180 }}
      />

      {hasPhoto ? (
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 items-center">
          <Reveal>
            <div className="relative aspect-[4/3] rounded-card overflow-hidden shadow-hover">
              <Image
                src={t.photoSrc as string}
                alt={`${t.author}, ${t.role}`}
                fill
                sizes="(min-width: 1024px) 720px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-12 uppercase tracking-widest text-muted mb-4">ПАРТНЕР КАЖЕ</p>
            <blockquote className="font-display text-22 md:text-32 leading-[1.3] text-ink mb-6 max-w-xl text-balance">
              «{t.body}»
            </blockquote>
            <p className="text-16 text-ink mb-8">
              <span className="font-semibold">{t.author}</span> · {t.role}
            </p>
            {t.metrics && t.metrics.length > 0 && (
              <div className="bg-surface rounded-card border border-line p-5 inline-flex flex-wrap gap-x-8 gap-y-3">
                {t.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <span className="font-body text-22 font-bold t-num text-ink">{m.value}</span>
                    <span className="text-12 uppercase tracking-widest text-muted">{m.label}</span>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl px-6 text-center relative z-10">
          <Reveal>
            <p className="text-12 uppercase tracking-widest text-muted mb-6">ПАРТНЕР КАЖЕ</p>
            <blockquote
              className="font-display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.25] italic text-ink mb-7 text-balance"
              style={{ fontWeight: 400 }}
            >
              «{t.body}»
            </blockquote>
            <p className="text-16 text-ink mb-10">
              <span className="font-semibold">{t.author}</span> · {t.role}
            </p>
            {t.metrics && t.metrics.length > 0 && (
              <div className="bg-surface rounded-card border border-line p-5 inline-flex flex-wrap justify-center gap-x-10 gap-y-3">
                {t.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col">
                    <span className="font-body text-22 font-bold t-num text-ink">{m.value}</span>
                    <span className="text-12 uppercase tracking-widest text-muted">{m.label}</span>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      )}
    </section>
  );
}
