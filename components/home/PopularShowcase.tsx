'use client';
import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProducts, type Product, getFocalPoint } from '@/lib/catalog';

/**
 * Popular Showcase — single horizontal row of top-10 SKUs by popularity.
 * Auto-scrolls left at slow speed (CSS marquee). Pauses on hover.
 * No prices — pure visual + name + full description.
 */

const HIT_THRESHOLD = 85;

type GastroMeta = {
  tag: string;
  desc: string;
  opt: number;
  rec: number;
};

const GASTRO: Record<string, GastroMeta> = {
  'chervonii-oksamit-traifl': {
    tag: '✦ КАКАО · МАЛИНА',
    desc:
      "Оксамитовий бісквіт з какао, маскарпоне та малинове конфі. Червоний зріз грає на світлі.",
    opt: 80,
    rec: 110,
  },
  'chzkeik-fistashka': {
    tag: '✦ ФІСТАШКА · ВЕРШКИ',
    desc:
      "Запечений вершковий сир, паста зі смаженої сицилійської фісташки, пісочна основа.",
    opt: 770,
    rec: 1040,
  },
  'chzkeik-nyu-york': {
    tag: '✦ ВАНІЛЬ · ВЕРШКИ',
    desc:
      "Щільний вершковий сир, ваніль із Мадагаскару, пісочне печиво з вершкового масла.",
    opt: 720,
    rec: 970,
  },
  'shokoladnyi-chzkeik': {
    tag: '✦ ШОКОЛАД 56% · ВЕРШКИ',
    desc:
      "Бельгійський шоколад 56%, вершковий сир Філадельфія, дзеркальна шоколадна глазур.",
    opt: 710,
    rec: 960,
  },
  'tramsu-traifl': {
    tag: '✦ МАСКАРПОНЕ · ЕСПРЕСО',
    desc:
      "Італійський маскарпоне, просочене еспресо савоярді, какао Valrhona зверху.",
    opt: 80,
    rec: 110,
  },
  'tort-snkers-traifl': {
    tag: '✦ КАРАМЕЛЬ · АРАХІС',
    desc:
      "Шоколадний бісквіт, солона арахісова карамель, шар смаженого арахісу та шоколадного крему.",
    opt: 85,
    rec: 115,
  },
  'chzkeik-mokko-traifl': {
    tag: '✦ ЕСПРЕСО · ВАЛЬРОНА',
    desc:
      "Свіжо-зварене еспресо, вершковий сир, темне какао Valrhona, тонкий шар бісквіту.",
    opt: 80,
    rec: 110,
  },
  'chzkeik-snkers': {
    tag: '✦ КАРАМЕЛЬ · АРАХІС',
    desc:
      "Вершковий сир, шар солоної карамелі, смажений арахіс, шоколадна крихта.",
    opt: 750,
    rec: 1010,
  },
  'chzkeik-solona-karamel-traifl': {
    tag: '✦ КАРАМЕЛЬ · ФЛЕР-ДЕ-СЕЛЬ',
    desc:
      "Карамель з морською сіллю, вершковий сир, тонкий бісквіт, флер-де-сель.",
    opt: 80,
    rec: 110,
  },
  'chzkeik-solona-karamel': {
    tag: '✦ КАРАМЕЛЬ · ФЛЕР-ДЕ-СЕЛЬ',
    desc:
      "Карамель ручної варки з вершками 33%, флер-де-сель з Бретані, пісочна основа.",
    opt: 740,
    rec: 1000,
  },
};

function ShowcaseCard({ product }: { product: Product }) {
  const img = product.images.find((i) => i.primary) ?? product.images[0];
  const fp = getFocalPoint(product);
  const isHit = (product.popularity_score ?? 0) >= HIT_THRESHOLD;
  const meta = GASTRO[product.slug];
  const fallbackOpt = product.variants[0]?.price_uah ?? 0;
  const fallbackRec = product.variants[0]?.suggested_retail_uah ?? 0;
  const opt = meta?.opt ?? fallbackOpt;
  const rec = meta?.rec ?? fallbackRec;
  const desc = meta?.desc ?? product.tagline?.ua ?? '';
  const tag = meta?.tag;

  return (
    <Link
      href={`/catalog/${product.slug}`}
      className="showcase-card group relative shrink-0 w-[200px] lg:w-[240px] bg-surface rounded-[6px] border border-line hover:border-accent overflow-hidden flex flex-col"
      aria-label={product.name.ua}
    >
      {/* HIT badge — rotated sticker */}
      {isHit && (
        <span className="showcase-hit absolute top-2 left-2 z-10 inline-flex items-center bg-accent-caramel text-mocha">
          ХІТ
        </span>
      )}

      {/* Photo */}
      <div className="relative aspect-[4/5] block bg-bg overflow-hidden">
        {img && (
          <Image
            src={img.src}
            alt={img.alt?.ua ?? product.name.ua}
            fill
            sizes="(min-width: 1024px) 240px, 200px"
            className="object-cover transition-transform duration-500 ease-glaze group-hover:scale-105"
            style={{ objectPosition: `${fp.x}% ${fp.y}%` }}
          />
        )}
      </div>

      {/* Content */}
      <div className="showcase-card-body flex flex-col grow">
        {tag && <p className="ingredient-tag">{tag}</p>}
        <h3 className="showcase-title group-hover:text-accent transition-colors">
          {product.name.ua}
        </h3>
        {desc && <p className="showcase-desc">{desc}</p>}

        {/* Price footer — ОПТ / РЕК with divider */}
        <div className="showcase-price-row">
          <div className="showcase-price-col">
            <span className="showcase-price-cap">ОПТ</span>
            <span className="showcase-price-opt">{opt} ₴</span>
          </div>
          <span aria-hidden className="showcase-price-div" />
          <div className="showcase-price-col showcase-price-col--right">
            <span className="showcase-price-cap">РЕК</span>
            <span className="showcase-price-rec">→ {rec} ₴</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function PopularShowcase() {
  const totalCount = useMemo(() => getProducts().length, []);
  const top10 = useMemo(() => {
    const all = getProducts();
    return [...all]
      .sort((a, b) => (b.popularity_score ?? 0) - (a.popularity_score ?? 0))
      .slice(0, 10);
  }, []);

  return (
    <section
      id="top-sku"
      className="bg-cream paper-bg overflow-hidden relative"
      style={{ paddingTop: 'clamp(24px, 3vw, 48px)', paddingBottom: 32 }}
    >
      <div className="mx-auto max-w-7xl px-6 mb-12 lg:mb-16">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            {/* Premium eyebrow with hairline + ornament */}
            <p
              style={{
                fontFamily: 'var(--font-mono), Menlo, Monaco, Consolas, monospace',
                fontSize: 11,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--accent-caramel)',
                fontWeight: 600,
                margin: '0 0 24px',
              }}
            >
              <span aria-hidden style={{ marginRight: 8 }}>✦</span>
              ВІТРИНА ✦
            </p>
            <h2
              className="text-ink m-0 max-w-2xl text-balance"
              style={{
                fontFamily: 'var(--font-display), Fraunces, Playfair Display, Georgia, serif',
                fontWeight: 500,
                letterSpacing: '-0.022em',
                lineHeight: 1.05,
                fontSize: 'clamp(28px, 3.4vw, 40px)',
                marginBottom: 24,
              }}
            >
              Десерти,{' '}
              <em
                style={{
                  fontStyle: 'italic',
                  color: 'var(--accent-caramel)',
                  fontWeight: 500,
                  letterSpacing: '-0.024em',
                }}
              >
                які гість впізнає здалеку
              </em>
              .
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-display), Fraunces, Georgia, serif',
                fontStyle: 'italic',
                fontSize: 18,
                lineHeight: 1.5,
                color: 'rgba(42,29,20,0.70)',
                maxWidth: 580,
                margin: '0 0 24px',
              }}
            >
              Десять смаків, з яких партнери Mocco починають практично завжди. До
              них повертаються щотижня — гість бере «той самий», не питаючи назви.
            </p>
          </div>

          {/* Premium CTA — bordered pill with animated arrow */}
          <Link
            href="/catalog"
            className="group inline-flex items-center gap-3 h-11 px-6 rounded-pill border border-ink/15 text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
            style={{
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.04em',
            }}
          >
            <span className="uppercase">Усі {totalCount} позицій</span>
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>

      {/* Marquee track — full-bleed, continuous auto-scroll */}
      <div
        className="relative group motion-reduce:overflow-x-auto"
        aria-label="Популярні позиції"
        role="region"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent)',
          maskImage:
            'linear-gradient(to right, transparent, #000 48px, #000 calc(100% - 48px), transparent)',
        }}
      >
        <div
          className="flex gap-4 w-max animate-marquee-x motion-reduce:animate-none group-hover:[animation-play-state:paused] pl-12"
          style={{ animationDuration: '70s' }}
        >
          {/* First copy — semantic */}
          <ul className="flex gap-4 pr-4 m-0 p-0 list-none" role="list">
            {top10.map((p) => (
              <li key={p.id}>
                <ShowcaseCard product={p} />
              </li>
            ))}
          </ul>
          {/* Duplicate for seamless loop (aria-hidden — screen readers skip) */}
          <ul className="flex gap-4 pr-4 m-0 p-0 list-none" aria-hidden="true">
            {top10.map((p) => (
              <li key={`dup-${p.id}`}>
                <ShowcaseCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
