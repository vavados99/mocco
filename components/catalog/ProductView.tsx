'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { Plus, Minus, Snowflake, Thermometer, Package, Clock } from 'lucide-react';
import { useCart } from '@/stores/cart';
import { SkuCardV2 } from '@/components/home/SkuCardV2';
import { CartDrawer, CartButton } from '@/components/cart/CartDrawer';
import { Input } from '@/components/ui/input';

const ALLERGEN_LABEL: Record<string, string> = {
  dairy: 'молоко',
  gluten: 'глютен',
  eggs: 'яйця',
  nuts: 'горіхи',
  'alcohol-trace': 'алкоголь (сліди)',
  alcohol: 'алкоголь',
  soy: 'соя',
};

export function ProductView({ product, related }: { product: any; related: any[] }) {
  const [variantId, setVariantId] = useState<string>(product.variants[0].id);
  const variant = product.variants.find((v: any) => v.id === variantId) ?? product.variants[0];
  const [qty, setQty] = useState<number>(variant.moq);
  const [retail, setRetail] = useState<number>(variant.suggested_retail_uah ?? Math.round(variant.price_uah * 2));
  const margin = useMemo(() => ({
    pct: retail > 0 ? Math.round(((retail - variant.price_uah) / retail) * 100) : 0,
    abs: retail - variant.price_uah,
  }), [retail, variant.price_uah]);

  const add = useCart((s) => s.add);
  const [cartOpen, setCartOpen] = useState(false);
  const onAdd = () => {
    add({ sku: product.id, variant: variant.id, qty, price_uah: variant.price_uah });
    setCartOpen(true);
  };

  const images = product.images.length > 0 ? product.images : [{ src: '', alt: { ua: product.name.ua } }];
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="mx-auto max-w-7xl px-6">
      <nav aria-label="Шлях" className="text-12 uppercase tracking-widest text-muted mb-6 flex items-center flex-wrap min-h-[44px]">
        <Link href="/catalog" className="inline-flex items-center min-h-[44px] py-3 hover:text-accent">Каталог</Link>
        <span className="mx-2">·</span>
        <span>{product.name.ua}</span>
      </nav>

      <div
        className="fixed right-4 bottom-4 z-40 lg:hidden"
        style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))', right: 'max(1rem, env(safe-area-inset-right))' }}
      >
        <CartButton onOpen={() => setCartOpen(true)} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14">
        <div className="space-y-4">
          <div className="relative aspect-[4/5] bg-surface rounded-card overflow-hidden border border-line">
            {images[activeImg].src && (
              <Image
                src={images[activeImg].src}
                alt={images[activeImg].alt?.ua ?? product.name.ua}
                fill
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            )}
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.slice(0, 4).map((im: any, i: number) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={`relative aspect-square bg-surface rounded-input border-2 transition-colors ${i === activeImg ? 'border-accent' : 'border-line'}`}
                  aria-label={`Фото ${i + 1}`}
                >
                  {im.src && <Image src={im.src} alt={im.alt?.ua ?? ''} fill sizes="120px" className="object-cover rounded-input" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 self-start space-y-6">
          <div>
            <p className="text-12 uppercase tracking-widest text-muted mb-2">{product.category_id?.replace('-', ' · ')}</p>
            <h1 className="t-display text-32 md:text-[2.5rem] leading-[1.1] text-ink mb-3">{product.name.ua}</h1>
            {product.tagline?.ua && <p className="text-16 text-muted">{product.tagline.ua}</p>}
          </div>

          {product.variants.length > 1 && (
            <div>
              <span className="text-12 uppercase tracking-widest text-muted block mb-3">ФОРМАТ</span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v: any) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => { setVariantId(v.id); setQty(v.moq); setRetail(v.suggested_retail_uah ?? Math.round(v.price_uah * 2)); }}
                    className={`px-4 h-10 rounded-pill text-14 font-medium border transition-colors ${variantId === v.id ? 'bg-accent text-white border-accent' : 'bg-surface border-line text-ink hover:border-accent'}`}
                  >
                    {v.name.ua}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bg-surface rounded-card shadow-sm border border-line p-6 space-y-5">
            <div className="flex items-end justify-between">
              <span className="font-body text-32 font-medium t-num text-ink">{variant.price_uah} ₴</span>
              <span className="text-14 text-muted">за {variant.weight_g ? `${variant.weight_g} г` : variant.name.ua}</span>
            </div>

            <dl className="grid grid-cols-2 gap-4 text-14 border-t border-line pt-4">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted" />
                <div>
                  <dt className="text-12 text-muted">Мін. партія</dt>
                  <dd className="font-semibold t-num text-ink">{variant.moq} шт</dd>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Snowflake className="h-4 w-4 text-muted" />
                <div>
                  <dt className="text-12 text-muted">У заморозці</dt>
                  <dd className="font-semibold t-num text-ink">{product.shelf_life?.frozen_days ?? 120} діб</dd>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-muted" />
                <div>
                  <dt className="text-12 text-muted">Зберігання</dt>
                  <dd className="font-semibold t-num text-ink">{product.shelf_life?.temp_frozen ?? '−18 °C'}</dd>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted" />
                <div>
                  <dt className="text-12 text-muted">Після розморозки</dt>
                  <dd className="font-semibold t-num text-ink">{product.shelf_life?.chilled_days ?? 5} діб</dd>
                </div>
              </div>
            </dl>

            <div className="border-t border-line pt-4">
              <span className="text-12 uppercase tracking-widest text-muted block mb-3">ПРОРАХУЙ МАРЖУ</span>
              <div className="grid grid-cols-2 gap-3 items-end">
                <label className="block">
                  <span className="text-12 text-muted block mb-1">Ваша роздрібна, ₴</span>
                  <Input
                    type="number"
                    value={retail}
                    min={variant.price_uah}
                    max={2000}
                    onChange={(e) => setRetail(Math.max(variant.price_uah, Number(e.target.value) || variant.price_uah))}
                  />
                </label>
                <div>
                  <span className="text-12 text-muted block mb-1">Маржа</span>
                  <span className="font-body text-32 font-medium t-num text-accent block leading-none">{margin.pct}%</span>
                  <span className="text-12 t-num text-muted">{margin.abs} ₴ з порції</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center border border-line rounded-input">
                <button type="button" onClick={() => setQty(Math.max(variant.moq, qty - variant.moq))} aria-label="Менше" className="h-11 w-11 grid place-items-center hover:bg-bg">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-16 font-semibold t-num min-w-12 text-center">{qty}</span>
                <button type="button" onClick={() => setQty(qty + variant.moq)} aria-label="Більше" className="h-11 w-11 grid place-items-center hover:bg-bg">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={onAdd}
                className="flex-1 h-11 px-5 rounded-input bg-accent-caramel text-mocha text-16 font-bold hover:bg-accent-caramel-dark transition-colors"
              >
                Додати у кошик · {qty * variant.price_uah} ₴
              </button>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <article>
          <h2 className="t-display text-22 md:text-32 leading-[1.2] text-ink mb-4">Опис</h2>
          <p className="text-16 text-ink/85 text-pretty whitespace-pre-line leading-relaxed">
            {product.description?.long?.ua ?? product.description?.short?.ua ?? ''}
          </p>
        </article>
        <article>
          <h2 className="t-display text-22 md:text-32 leading-[1.2] text-ink mb-4">Склад</h2>
          <p className="text-16 text-ink/85 text-pretty mb-6">{product.ingredients_hint?.ua ?? ''}</p>
          {product.allergens?.length > 0 && (
            <>
              <h3 className="text-12 uppercase tracking-widest text-muted mb-2">Алергени</h3>
              <div className="flex flex-wrap gap-2">
                {product.allergens.map((a: string) => (
                  <span key={a} className="text-12 px-3 h-7 rounded-pill border border-line bg-surface text-ink inline-flex items-center">
                    {ALLERGEN_LABEL[a] ?? a}
                  </span>
                ))}
              </div>
            </>
          )}
          {product.non_gmo && (
            <p className="mt-6 text-12 uppercase tracking-widest text-accent font-semibold">БЕЗ ГМО</p>
          )}
        </article>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="t-display text-22 md:text-32 leading-[1.2] text-ink mb-8">Цієї ж категорії</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {related.map((p: any) => <SkuCardV2 key={p.id} product={p} onAddOpenDrawer={() => setCartOpen(true)} />)}
          </div>
        </section>
      )}

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  );
}
