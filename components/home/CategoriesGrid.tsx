'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

// Шість категорій — compact horizontal category nav (Aesop/JW Anderson style).

const CATS: Array<{
  slug: string;
  title: string;
  count: number;
  cover: string;
  accent: string;
}> = [
  { slug: 'trifle',           title: 'Трайфли',        count: 10, cover: '/images/products/tramsu-traifl/01.jpg',                                accent: '#B8814B' },
  { slug: 'cheesecake-whole', title: 'Цілі чізкейки',  count: 5,  cover: '/images/products/chzkeik-snkers/00-whole.jpg',                          accent: '#8B4A4A' },
  { slug: 'shu',              title: 'Шу',             count: 3,  cover: '/images/products/tstechko-shu-vanl-karamel-4-sht-v-upak-7/01.png',     accent: '#C9A876' },
  { slug: 'pie',              title: 'Пироги',         count: 2,  cover: '/images/products/tertii-perg-z-vishneyu-8-sht-v-upak/01.jpg',          accent: '#A0703F' },
  { slug: 'mix',              title: 'Мікси та сети',  count: 1,  cover: '/images/products/mks-chzkeikv-52-snkers-2-fstashka-2-nyu/01.jpg',      accent: '#6B5544' },
  { slug: 'biscuit',          title: 'Печиво',         count: 4,  cover: '/images/products/pechivo-shokoladnyi-brauni/01.jpg',                   accent: '#8A6B47' },
];

const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
const MONO  = 'var(--font-mono), Menlo, Monaco, Consolas, monospace';

export function CategoriesGrid() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="categories"
      className="bg-cream paper-bg relative"
      style={{
        paddingTop: 32,
        paddingBottom: 'clamp(48px, 7vw, 80px)',
        paddingInline: 'clamp(0px, 2vw, 32px)',
      }}
    >
      <div
        ref={rootRef}
        data-visible={visible}
        className="cat-root"
        style={{ maxWidth: 1200, margin: '0 auto' }}
      >
        {/* HEADER — one line desktop */}
        <div className="cat-header">
          <div className="cat-header-left">
            <p
              style={{
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--accent-caramel)',
                fontWeight: 600,
                margin: '0 0 12px',
              }}
            >
              <span aria-hidden style={{ marginRight: 6 }}>✦</span>
              ШІСТЬ ПОЛИЧОК
            </p>
            <h2
              style={{
                fontFamily: SERIF,
                fontWeight: 500,
                lineHeight: 1.15,
                fontSize: 'clamp(28px, 3.4vw, 40px)',
                color: 'var(--text-on-light)',
                margin: 0,
              }}
            >
              Шість категорій.{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--accent-caramel)', fontWeight: 500 }}>
                Двадцять п&apos;ять
              </em>{' '}
              смаків.
            </h2>
          </div>
          <Link href="/catalog" className="cat-header-link">
            Усі 25 позицій →
          </Link>
        </div>

        {/* GRID — horizontal row desktop / 3-col tablet / scroll-snap mobile */}
        <div className="cat-row">
          {CATS.map((c, i) => (
            <Link
              key={c.slug}
              href="/catalog"
              className="cat-tile"
              style={{
                ['--delay' as never]: `${0.15 + i * 0.05}s`,
                ['--accent' as never]: c.accent,
              } as React.CSSProperties}
            >
              <div className="cat-tile-photo">
                <Image
                  src={c.cover}
                  alt={c.title}
                  fill
                  sizes="88px"
                  className="cat-tile-img"
                />
                <span aria-hidden className="cat-tile-tint" />
              </div>
              <h3 className="cat-tile-title">{c.title}</h3>
              <p className="cat-tile-count">
                <span className="cat-tile-num">{c.count}</span>
                <span aria-hidden className="cat-tile-sep">·</span>
                <span className="cat-tile-label">
                  {c.count === 1 ? 'позиція' : 'позицій'}
                </span>
              </p>
              <p className="cat-tile-cta">
                ВІДКРИТИ <span aria-hidden className="cat-tile-arrow">→</span>
              </p>
            </Link>
          ))}
        </div>

        {/* Closing — inline one line */}
        <div className="cat-closing-inline">
          <span aria-hidden style={{ color: 'var(--accent-caramel)', opacity: 0.5, fontSize: 12 }}>✦</span>
          <span
            style={{
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: 14,
              color: 'rgba(42,29,20,0.65)',
            }}
          >
            не знаєте, з чого почати?
          </span>
          <Link
            href="#manager"
            style={{
              color: 'var(--accent-caramel)',
              fontWeight: 500,
              fontSize: 14,
              textDecoration: 'underline',
              textDecorationColor: 'rgba(184,129,75,0.4)',
              textUnderlineOffset: '4px',
            }}
          >
            Олена збере мікс →
          </Link>
        </div>
      </div>
    </section>
  );
}
