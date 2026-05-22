'use client';
import { useMemo } from 'react';
import Link from 'next/link';
import { getProducts, type Product } from '@/lib/catalog';
import { home } from '@/lib/home';
import { SkuCardV2 } from './SkuCardV2';
import { useCartUI } from '@/components/cart/CartProvider';

interface Props { onAddOpenDrawer?: () => void; }

export function TopSkuGrid({ onAddOpenDrawer }: Props = {}) {
  const cartUI = useCartUI();
  const handleAddOpen = onAddOpenDrawer ?? cartUI.openDrawer;
  const totalCount = useMemo(() => getProducts().length, []);
  const top = useMemo(() => {
    const all = getProducts();
    const ids = home.topSkuIds;
    const fromIds = ids.map((id) => all.find((p) => p.id === id)).filter(Boolean) as Product[];
    if (fromIds.length >= 12) return fromIds.slice(0, 12);
    const byPop = [...all].sort((a, b) => (b.popularity_score ?? 0) - (a.popularity_score ?? 0));
    return [...fromIds, ...byPop.filter((p) => !fromIds.includes(p))].slice(0, 12);
  }, []);

  return (
    <section id="top-sku" className="bg-bg py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
          <div>
            <p className="text-12 uppercase tracking-[0.2em] text-accent font-semibold mb-3">ВІТРИНА</p>
            <h2 className="t-display text-32 md:text-56 leading-[1.05] text-ink text-balance max-w-2xl">
              Десерти, які замовляють повторно
            </h2>
          </div>
          <Link href="/catalog" className="text-14 font-semibold text-accent hover:underline">
            Усі {totalCount} позицій →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {top.map((p) => (
            <SkuCardV2 key={p.id} product={p} onAddOpenDrawer={handleAddOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
