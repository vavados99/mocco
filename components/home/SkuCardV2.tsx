'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useCart } from '@/stores/cart';
import { SkuCardCTAButton } from './SkuCardCTAButton';
import type { Product } from '@/lib/catalog';
import { getFocalPoint } from '@/lib/catalog';

const HIT_THRESHOLD = 85;

export function SkuCardV2({ product, onAddOpenDrawer }: { product: Product; onAddOpenDrawer: () => void }) {
  const v = product.variants[0];
  const img = product.images.find((i) => i.primary) ?? product.images[0];
  const add = useCart((s) => s.add);
  const minMarginPct = 30;
  const minMargin = Math.round((v.price_uah * minMarginPct / 100) / 5) * 5;
  const frozen = product.shelf_life?.frozen_days ?? 120;
  const chilled = product.shelf_life?.chilled_days ?? 5;
  const fp = getFocalPoint(product);

  // Single badge: priority ХІТ > СЕЗОН > НОВИНКА
  const isHit = (product.popularity_score ?? 0) >= HIT_THRESHOLD;
  const isSeasonal = (product.tags ?? []).some((t) => /seasonal|season/i.test(t));
  const isNew = (product.tags ?? []).some((t) => /new|новинк/i.test(t));
  const badge = isHit
    ? { label: 'ХІТ', cls: 'bg-accent-caramel text-mocha' }
    : isSeasonal
      ? { label: 'СЕЗОН', cls: 'bg-mocha text-cream' }
      : isNew
        ? { label: 'НОВИНКА', cls: 'bg-accent-caramel-dark text-cream' }
        : null;

  const onAdd = () => {
    add({ sku: product.id, variant: v.id, qty: v.moq, price_uah: v.price_uah });
    toast.success(`+${v.moq} до кошика`, { description: product.name.ua });
    onAddOpenDrawer();
  };

  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-surface rounded-[6px] shadow-sm hover:shadow-hover border border-line hover:border-accent transition-all duration-200 ease-glaze flex flex-col overflow-hidden"
    >
      {/* Single badge — priority ХІТ > СЕЗОН > НОВИНКА */}
      {badge && (
        <span
          className={`absolute top-3 left-3 z-10 inline-flex items-center px-2.5 h-6 rounded-pill ${badge.cls} text-[10px] font-bold uppercase tracking-widest`}
        >
          {badge.label}
        </span>
      )}

      <Link href={`/catalog/${product.slug}`} className="relative aspect-[4/5] block bg-bg overflow-hidden">
        {img && (
          <Image
            src={img.src}
            alt={img.alt?.ua ?? product.name.ua}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-glaze group-hover:scale-105"
            style={{ objectPosition: `${fp.x}% ${fp.y}%` }}
          />
        )}
        {/* Caramel overlay on hover */}
        <span
          aria-hidden
          className="absolute inset-0 bg-accent/0 group-hover:bg-accent/[0.08] transition-colors duration-300 pointer-events-none"
        />
        {/* Quick-view label rises from bottom */}
        <span
          aria-hidden
          className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-dark/85 backdrop-blur-sm text-white text-12 font-medium uppercase tracking-widest py-2 text-center"
        >
          Швидкий перегляд →
        </span>
      </Link>

      <div className="p-5 flex flex-col gap-3 grow">
        <div className="flex flex-wrap gap-1.5">
          <span data-testid="shelf-pill" className="inline-flex items-center gap-1 px-2.5 h-6 rounded-pill bg-line text-muted text-12 font-medium" title={`Заморозка ${frozen} діб · після розморозки ${chilled} діб`}>
            <span aria-hidden>❄</span> {frozen} дн
          </span>
          <span className="inline-flex items-center px-2.5 h-6 rounded-pill bg-line/60 text-muted text-12 font-medium">
            −18°C
          </span>
        </div>
        <Link href={`/catalog/${product.slug}`} className="inline-flex items-center min-h-[44px] py-2 hover:text-accent transition-colors">
          <h3 className="font-body text-18 font-medium text-ink leading-tight">{product.name.ua}</h3>
        </Link>
        {product.tagline?.ua && (
          <p className="text-14 text-muted line-clamp-3 leading-snug">{product.tagline.ua}</p>
        )}
        <div className="border-t border-line pt-3 mt-auto">
          <p data-testid="finance-line-1" className="t-num">
            <span className="text-12 uppercase tracking-widest text-muted">Опт</span>
            <span className="text-22 font-medium text-ink ml-1.5">{v.price_uah} ₴</span>
          </p>
          <p data-testid="finance-profit" className="text-13 text-text-muted-on-light t-num mt-1">
            <em className="not-italic text-text-on-light font-semibold">від {minMargin} ₴</em> маржі вам · від {minMarginPct} %
          </p>
        </div>
        <SkuCardCTAButton moq={v.moq} onClick={onAdd} />
      </div>
    </motion.article>
  );
}
