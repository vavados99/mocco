'use client';
import { home } from '@/lib/home';

const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
const MONO = 'var(--font-mono), JetBrains Mono, ui-monospace, monospace';

export function PartnersSection() {
  const { eyebrow, h2, partners } = home.socialProof;

  if (!partners || partners.length === 0) return null;

  return (
    <section
      id="partners"
      className="bg-bg py-24 md:py-32 fade-from-warm relative"
    >
      <div className="mx-auto max-w-7xl px-6 mb-12">
        <p className="text-14 uppercase tracking-widest text-muted mb-3">{eyebrow}</p>
        <h2
          className="t-display text-ink max-w-3xl text-balance m-0"
          style={{
            fontFamily: SERIF,
            fontWeight: 500,
            letterSpacing: '-0.022em',
            lineHeight: 1.02,
            fontSize: 'clamp(28px, 4vw, 52px)',
          }}
        >
          {h2}
        </h2>
      </div>
      <div className="mx-auto max-w-7xl px-6">
        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0"
          aria-label="Партнери"
        >
          {partners.map((p, i) => {
            const col = i % 4; // for lg only — borders handled via tailwind classes
            return (
              <li
                key={`${p.name}-${i}`}
                className="relative flex flex-col items-start justify-center px-6 py-8 sm:py-9"
                style={{
                  background: 'transparent',
                  borderTop: '1px solid var(--line)',
                  borderBottom: i >= partners.length - 4 ? '1px solid var(--line)' : 'none',
                }}
              >
                <span
                  aria-hidden
                  style={{
                    position: 'absolute',
                    left: 24,
                    top: -1,
                    width: 32,
                    height: 1,
                    background: 'var(--gold)',
                  }}
                />
                <span
                  style={{
                    fontFamily: SERIF,
                    fontStyle: 'italic',
                    fontWeight: 500,
                    fontSize: 'clamp(20px, 1.6vw, 24px)',
                    color: 'var(--ink)',
                    lineHeight: 1.15,
                    letterSpacing: '-0.012em',
                  }}
                >
                  {p.name}
                </span>
                <span
                  className="mt-2 uppercase"
                  style={{
                    fontFamily: MONO,
                    fontSize: 10,
                    letterSpacing: '0.22em',
                    color: 'var(--muted)',
                  }}
                >
                  {p.city}
                </span>
                {/* hide right border on last column item (visual only) */}
                {col !== 3 && (
                  <span
                    aria-hidden
                    className="hidden lg:block"
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: 24,
                      bottom: 24,
                      width: 1,
                      background: 'var(--line)',
                    }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
