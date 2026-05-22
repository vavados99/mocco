'use client';
// HomeCategoriesList — "Six Shelves Reborn".
// Sticky stacking cards as wooden patisserie shelves.
// Coffee border + warm cream fill + gold edge highlight + multi-shadow.
// IntersectionObserver detects active/stacked state for shadow + click-to-scroll.

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  getCatalog,
  getProductsByCategory,
  getFocalPoint,
  type Category,
  type Product,
} from '@/lib/catalog';

const TAGS: Record<string, string> = {
  trifle:             'ХІТ ПРОДАЖІВ',
  'cheesecake-whole': 'МАКС МАРЖА',
  shu:                'СВІЖІ ЩОДНЯ',
  pie:                'СЕЗОННЕ',
  mix:                'СТАРТ',
  biscuit:            'ДОВГЕ ЗБЕРІГАННЯ',
};

type ShelfTone = 'trifle' | 'cheese' | 'shu' | 'pie' | 'mix' | 'biscuit';

const TONES: Record<string, ShelfTone> = {
  trifle:             'trifle',
  'cheesecake-whole': 'cheese',
  shu:                'shu',
  pie:                'pie',
  mix:                'mix',
  biscuit:            'biscuit',
};

const DESCRIPTIONS: Record<string, string> = {
  trifle:
    "Найпопулярніший формат — порційні склянки з шарами кремів і бісквіту. Гість бачить структуру десерту крізь скло.",
  'cheesecake-whole':
    "Цілі чизкейки на пісочній основі. Один зріз — десять порцій. Найвища маржа у каталозі.",
  shu:
    "Заварні тістечка з ніжним кремом. Свіжі щодня — текстура тримається до закриття.",
  pie:
    "Класичні відкриті пироги з сезонними начинками. Ідеальна пара до ранкової кави.",
  mix:
    "Готові сети, з яких зручно стартувати. Олена підбере мікс під ваш формат.",
  biscuit:
    "Крафтове печиво у фірмових упаковках. Тривале зберігання, високий маркап.",
};

export function HomeCategoriesList() {
  const items = useMemo(() => {
    const cats = [...getCatalog().categories]
      .filter((c) => getProductsByCategory(c.id).length > 0)
      .sort((a, b) => a.order - b.order);
    return cats.map((c) => {
      const products = getProductsByCategory(c.id);
      const heroProduct = products[0] ?? null;
      return { cat: c, count: products.length, heroProduct };
    });
  }, []);

  return (
    <section
      id="categories"
      aria-label="Шість поличок · категорії каталогу"
      className="shelves-section"
    >
      <div className="shelves-section__head">
        <p className="shelves-section__eyebrow">
          ✦ {items.length} ПОЛИЧОК · РОЗДІЛИ КАТАЛОГУ
        </p>
        <h2 className="shelves-section__title">Шість поличок.</h2>
      </div>

      <div className="shelves-stack">
        {items.map(({ cat, count, heroProduct }, i) => (
          <Shelf
            key={cat.id}
            category={cat}
            count={count}
            index={i}
            total={items.length}
            heroProduct={heroProduct}
          />
        ))}
      </div>
    </section>
  );
}

// ============================================================================
// SHELF STATE HOOK — active / stacked / upcoming via IntersectionObserver
// ============================================================================
type ShelfState = 'upcoming' | 'active' | 'stacked';

function useShelfState(stickyTop: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<ShelfState>('upcoming');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const check = () => {
      const rect = el.getBoundingClientRect();
      const threshold = stickyTop + 5;
      if (rect.top <= threshold && rect.bottom > threshold) {
        // Sticky-locked at top — stacked state
        setState('stacked');
      } else if (rect.top > threshold && rect.top < window.innerHeight * 0.8) {
        setState('active');
      } else {
        setState('upcoming');
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(check);
    };

    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [stickyTop]);

  return { ref, state };
}

// ============================================================================
// SHELF
// ============================================================================
type ShelfProps = {
  category: Category;
  count: number;
  index: number;
  total: number;
  heroProduct: Product | null;
};

function Shelf({ category, count, index, total, heroProduct }: ShelfProps) {
  // Cascading sticky-top (same as previous: 120px + index * 64px)
  const stickyTopPx = 120 + index * 64;
  const { ref, state } = useShelfState(stickyTopPx);

  const img =
    heroProduct?.images.find((i) => i.primary) ?? heroProduct?.images[0];
  const fp = heroProduct ? getFocalPoint(heroProduct) : { x: 50, y: 50 };
  const desc = DESCRIPTIONS[category.id] ?? `${count} позицій у категорії.`;
  const tag =
    TAGS[category.id] ?? `ПОЛИЦЯ №${String(index + 1).padStart(2, '0')}`;
  const tone = TONES[category.id];
  const href = `/catalog?category=${encodeURIComponent(category.id)}`;

  const handleClick = (e: React.MouseEvent) => {
    // Smooth-scroll only when in stacked state AND click was not on the CTA
    if (state !== 'stacked') return;
    if ((e.target as HTMLElement).closest('a')) return;
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article
      ref={ref}
      onClick={handleClick}
      data-shelf-tone={tone}
      className={[
        'shelf',
        state === 'active' ? 'shelf--active' : '',
        state === 'stacked' ? 'shelf--stacked' : '',
      ].filter(Boolean).join(' ')}
      style={{
        top: `${stickyTopPx}px`,
        zIndex: index * 10,
      }}
      aria-label={`${category.name_ua} · ${count} позицій`}
    >
      <span className="shelf__accent-stripe" aria-hidden />
      <header className="shelf__header">
        <span className="shelf__num">{String(index + 1).padStart(2, '0')}</span>
        <span aria-hidden className="shelf__divider" />
        <span className="shelf__tag">{tag}</span>
        <span aria-hidden className="shelf__mark">✦</span>
      </header>

      <div className="shelf__body">
        <div className="shelf__text">
          <h3 className="shelf__title">{category.name_ua}</h3>
          <p className="shelf__description">{desc}</p>
          <div className="shelf__footer">
            <span className="shelf__count">
              {count} позицій · {String(index + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <Link href={href} className="shelf__cta">
              Дивитись <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="shelf__photo">
          {img && heroProduct && (
            <Image
              src={img.src}
              alt={img.alt?.ua ?? heroProduct.name.ua}
              width={520}
              height={520}
              sizes="(min-width: 768px) 45vw, 90vw"
              style={{ objectPosition: `${fp.x}% ${fp.y}%` }}
            />
          )}
        </div>
      </div>
    </article>
  );
}
