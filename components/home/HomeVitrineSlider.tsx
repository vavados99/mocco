'use client';
// HomeVitrineSlider v3 — Vintage Patisserie.
// Cards: ✦ corners + double hairline + serif italic name + price-stamp box +
// outline ДОДАТИ В КОШИК with invert hover.
// Nav: VitrinaNav with Mono counter + thin progress + outline arrows.

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProducts, getFocalPoint, type Product } from '@/lib/catalog';
import { useCart, type CartLine } from '@/stores/cart';

const CATEGORY_NAMES: Record<string, string> = {
  trifle:             'ТРАЙФЛ',
  'cheesecake-whole': 'ЧІЗКЕЙК',
  shu:                'ШУ',
  pie:                'ПИРІГ',
  mix:                'МІКС',
  biscuit:            'ПЕЧИВО',
};

export function HomeVitrineSlider() {
  const top10 = useMemo(
    () =>
      [...getProducts()]
        .sort((a, b) => (b.popularity_score ?? 0) - (a.popularity_score ?? 0))
        .slice(0, 10),
    [],
  );

  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // ── Manual scroll wires ──
  const scrollToIdx = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    const cardWidth = card?.offsetWidth ?? 320;
    const gap = 24;
    el.scrollTo({ left: idx * (cardWidth + gap), behavior: 'smooth' });
  };
  const prev = () => {
    const next = Math.max(0, active - 1);
    setActive(next);
    scrollToIdx(next);
  };
  const next = () => {
    const n = Math.min(top10.length - 1, active + 1);
    setActive(n);
    scrollToIdx(n);
  };

  // ── Sync active on scroll (debounced) ──
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const card = el.querySelector<HTMLElement>('[data-card]');
        if (!card) return;
        const step = card.offsetWidth + 24;
        const idx = Math.round(el.scrollLeft / step);
        if (idx !== active) setActive(idx);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [active]);

  return (
    <section
      className="vitrina-fullwidth"
      aria-label="Топ продажів Mocco"
      style={{ padding: '5rem 0 4rem' }}
    >
      {/* Header — constrained to container */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
            flexWrap: 'wrap',
            marginBottom: '2rem',
          }}
        >
          <div>
            <p
              className="font-mono uppercase"
              style={{
                fontSize: 10,
                letterSpacing: 'var(--tracking-mono)',
                color: 'var(--c-gold-mute)',
                fontWeight: 500,
                margin: '0 0 0.75rem',
              }}
            >
              ✦ 10 ХІТІВ · ТОП ПРОДАЖІВ
            </p>
            <h2
              className="font-serif"
              style={{
                fontStyle: 'italic',
                fontSize: 'clamp(2.25rem, 5vw, 4rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.01em',
                color: 'var(--c-cream-light)',
                margin: 0,
                fontWeight: 400,
              }}
            >
              Вітрина, що зупиняє погляд.
            </h2>
            <p
              style={{
                maxWidth: 620,
                margin: '1rem 0 0',
                color: 'rgba(242, 235, 221, 0.72)',
                fontFamily:
                  'var(--font-serif), Cormorant Garamond, Georgia, serif',
                fontSize: 'clamp(1rem, 1.55vw, 1.18rem)',
                lineHeight: 1.55,
                fontStyle: 'italic',
              }}
            >
              Автопідбірка десертів, які найчастіше беруть до кави: трайфли,
              чизкейки і сезонні хіти для першої полиці.
            </p>
          </div>

          {/* Auto-scroll hint replaces progress nav (marquee + pause-on-hover) */}
          <span className="vitrina-hint">
            <span aria-hidden className="vitrina-hint__dot" />
            наведіть для паузи
          </span>
        </div>
      </div>

      {/* Marquee — infinite auto-scroll with pause-on-hover */}
      <div className="vitrina-marquee" aria-label="Рухома вітрина топових десертів">
        <div ref={trackRef} className="vitrina-marquee__track vitrina-rail-3d">
          {top10.map((p, i) => (
            <VitrinaCard key={`a-${p.id}`} product={p} idx={i} total={top10.length} />
          ))}
          {top10.map((p, i) => (
            <VitrinaCard key={`b-${p.id}`} product={p} idx={i} total={top10.length} decorative />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// CARD
// ─────────────────────────────────────────────
function VitrinaCard({
  product,
  idx,
  total,
  decorative = false,
}: {
  product: Product;
  idx: number;
  total: number;
  decorative?: boolean;
}) {
  const img = product.images.find((i) => i.primary) ?? product.images[0];
  const fp = getFocalPoint(product);
  const variant = product.variants[0];
  const price = variant?.price_uah ?? 0;
  const weight = variant?.weight_g;
  const sku = product.id;
  const variantId = variant?.id ?? 'default';

  const category =
    CATEGORY_NAMES[product.category_id] ?? product.category_id.toUpperCase();

  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    const line: CartLine = {
      sku,
      variant: variantId,
      qty: 1,
      price_uah: price,
    };
    add(line);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article
      data-card
      aria-hidden={decorative || undefined}
      className="vitrina-card vitrina-card-3d vitrina-card--premium group"
      style={{
        position: 'relative',
        background:
          'linear-gradient(180deg, #FAF5EA 0%, #F2EBDD 100%)',
        border: '1px solid rgba(184,129,75,0.32)',
        borderRadius: 6,
        padding: '14px 14px 16px',
        boxShadow:
          '0 1px 0 rgba(255,255,255,0.6) inset, 0 12px 32px rgba(26,17,9,0.22)',
        display: 'flex',
        flexDirection: 'column',
        transition:
          'transform 240ms cubic-bezier(.22,1,.36,1), box-shadow 240ms cubic-bezier(.22,1,.36,1), border-color 240ms cubic-bezier(.22,1,.36,1)',
        scrollSnapAlign: 'start',
        flexShrink: 0,
        width: 'clamp(240px, 22vw, 296px)',
      }}
    >
      {/* Inner hairline */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: 6,
          border: '1px solid rgba(184,129,75,0.14)',
          borderRadius: 3,
          pointerEvents: 'none',
        }}
      />

      {/* Header */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '4px 8px 11px',
          fontFamily:
            'var(--font-mono-modern), Space Grotesk, monospace',
          fontSize: 9.5,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'var(--c-gold-mute)',
          fontWeight: 500,
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'baseline',
            gap: 6,
          }}
        >
          <span
            aria-hidden
            style={{
              fontFamily: 'var(--font-display), Fraunces, Georgia, serif',
              fontStyle: 'italic',
              fontSize: 10,
              letterSpacing: 0,
              lineHeight: 1,
              color: 'var(--accent-caramel)',
            }}
          >
            ✦
          </span>
          {category}
        </span>
        <span
          style={{
            fontVariantNumeric: 'tabular-nums',
            color: 'rgba(107,74,43,0.55)',
          }}
        >
          {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </header>

      {/* Photo */}
      <Link
        href={`/catalog/${product.slug}`}
        aria-label={product.name.ua}
        tabIndex={decorative ? -1 : undefined}
        className="vitrina-plate"
        style={{
          display: 'block',
          aspectRatio: '4 / 3.4',
          overflow: 'hidden',
          background: 'var(--c-cream-100)',
          border: '1px solid rgba(58,40,24,0.14)',
          borderRadius: 3,
          padding: 6,
        }}
      >
        {img && (
          <Image
            src={img.src}
            alt={img.alt?.ua ?? product.name.ua}
            width={400}
            height={400}
            sizes="280px"
            className="vitrina-photo"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: `${fp.x}% ${fp.y}%`,
              border: '1px solid rgba(250,245,234,0.7)',
              transition: 'transform 600ms cubic-bezier(.22,1,.36,1)',
            }}
          />
        )}
      </Link>

      <hr
        style={{
          height: 1,
          border: 0,
          background: 'rgba(184,129,75,0.14)',
          margin: '0.85rem 0 0.75rem',
        }}
      />

      {/* Body */}
      <div style={{ padding: '0 4px' }}>
        <h3
          style={{
            margin: '12px 0 14px',
            fontFamily: 'var(--font-display), Fraunces, Georgia, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(1.2rem, 1.3vw, 1.4rem)',
            fontWeight: 400,
            lineHeight: 1.1,
            color: 'var(--c-ink)',
            fontVariationSettings: "'opsz' 80, 'SOFT' 90, 'WONK' 1",
            minHeight: '2.4em',
          }}
        >
          <Link
            href={`/catalog/${product.slug}`}
            tabIndex={decorative ? -1 : undefined}
            style={{
              color: 'inherit',
              textDecoration: 'none',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
            className="vitrina-name-link"
          >
            {product.name.ua}
          </Link>
        </h3>

        {/* Price row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 10,
            borderBottom: '1px solid rgba(184,129,75,0.18)',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'baseline',
              gap: 4,
              padding: '4px 0',
              border: 0,
              background: 'transparent',
              color: 'var(--c-brown-700)',
              fontFamily:
                'var(--font-display), Fraunces, Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 500,
              fontVariantNumeric: 'lining-nums tabular-nums',
              fontVariationSettings: "'opsz' 80, 'SOFT' 100, 'WONK' 1",
            }}
          >
            <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{price}</span>
            <span
              style={{
                fontSize: '0.85rem',
                lineHeight: 1,
                opacity: 0.85,
                color: 'var(--accent-caramel)',
                fontStyle: 'italic',
              }}
            >
              ₴
            </span>
          </span>
          {weight ? (
            <span
              className="font-mono uppercase"
              style={{
                fontFamily:
                  'var(--font-mono-modern), Space Grotesk, monospace',
                fontSize: 10,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--c-ink-mute)',
                fontWeight: 500,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {weight} г
            </span>
          ) : null}
        </div>
      </div>

      {/* CTA */}
      <button
        type="button"
        onClick={onAdd}
        tabIndex={decorative ? -1 : undefined}
        className="vitrina-cta"
        style={{
          appearance: 'none',
          width: '100%',
          marginTop: '0.85rem',
          padding: '12px 14px',
          background: added ? 'var(--c-brown-700)' : 'var(--accent-caramel)',
          border: `1px solid ${added ? 'var(--c-brown-700)' : 'var(--accent-caramel)'}`,
          borderRadius: 999,
          color: '#FAF5EA',
          fontFamily:
            'var(--font-mono-modern), Space Grotesk, monospace',
          fontSize: 10,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          transition: 'all 220ms cubic-bezier(.22,1,.36,1)',
        }}
      >
        {added ? (
          '✓ додано'
        ) : (
          <>
            додати в кошик
            <span
              aria-hidden
              style={{
                display: 'inline-block',
                transition: 'transform 220ms cubic-bezier(.22,1,.36,1)',
              }}
            >
              →
            </span>
          </>
        )}
      </button>

      {/* Hover styles (card lift handled in globals.css .vitrina-card-3d) */}
      <style jsx>{`
        .vitrina-card--premium:hover :global(.vitrina-photo) {
          transform: scale(1.035);
        }
        .vitrina-card--premium :global(.vitrina-name-link):hover {
          color: var(--accent-caramel);
          text-decoration: none;
        }
        .vitrina-cta:hover {
          background: var(--c-brown-700);
          border-color: var(--c-brown-700);
          color: #FAF5EA;
        }
        .vitrina-cta:hover span {
          transform: translateX(3px);
        }
        @media (prefers-reduced-motion: reduce) {
          .vitrina-card--premium:hover :global(.vitrina-photo),
          .vitrina-cta:hover span {
            transform: none;
          }
        }
      `}</style>
    </article>
  );
}

function CardCorner({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const pos: React.CSSProperties = { position: 'absolute', zIndex: 2 };
  const half = -9;
  if (position === 'tl') { pos.top = half;    pos.left = half; }
  if (position === 'tr') { pos.top = half;    pos.right = half; }
  if (position === 'bl') { pos.bottom = half; pos.left = half; }
  if (position === 'br') { pos.bottom = half; pos.right = half; }
  return (
    <span
      aria-hidden
      style={{
        ...pos,
        width: 18,
        height: 18,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 14,
        color: 'var(--c-brown-700)',
        background: 'var(--c-cream-light)',
        fontFamily: 'var(--font-mono), JetBrains Mono, monospace',
      }}
    >
      ✦
    </span>
  );
}

// ─────────────────────────────────────────────
// NAV — counter + thin progress + outline arrows
// ─────────────────────────────────────────────
function VitrinaNav({
  active,
  total,
  onPrev,
  onNext,
}: {
  active: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const pct = ((active + 1) / total) * 100;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
      }}
    >
      {/* Counter */}
      <div
        className="font-mono"
        style={{
          fontSize: 11,
          letterSpacing: 'var(--tracking-mono)',
          color: 'var(--c-cream-soft)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span style={{ color: 'var(--c-cream-light)', fontWeight: 500 }}>
          {String(active + 1).padStart(2, '0')}
        </span>
        <span style={{ margin: '0 4px', opacity: 0.5 }}>/</span>
        <span>{String(total).padStart(2, '0')}</span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: 120,
          height: 1,
          background: 'rgba(232,220,197,0.2)',
          position: 'relative',
        }}
        aria-hidden
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: 1,
            background: 'var(--c-gold)',
            width: `${pct}%`,
            transition: 'width 0.4s ease',
          }}
        />
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={onPrev}
        aria-label="Попередній"
        className="vit-arrow"
      >
        ←
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Наступний"
        className="vit-arrow"
      >
        →
      </button>

      <style jsx>{`
        .vit-arrow {
          width: 44px;
          height: 44px;
          border: 1px solid var(--c-line-dark);
          background: transparent;
          color: var(--c-cream-light);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-serif), Cormorant Garamond, Georgia, serif;
          font-size: 18px;
          transition: all 0.25s ease;
        }
        .vit-arrow:hover {
          background: var(--c-gold-mute);
          color: var(--c-dark-900);
          border-color: var(--c-gold-mute);
        }
      `}</style>
    </div>
  );
}
