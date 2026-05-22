'use client';
import { useState, useMemo } from 'react';
import { CatalogSort, type SortKey } from './CatalogSort';
import { CategoryPills } from './CategoryPills';
import { SkuCardV2 } from '@/components/home/SkuCardV2';
import { CartDrawer, CartButton } from '@/components/cart/CartDrawer';
import { getCatalog } from '@/lib/catalog';

export function CatalogClient({ initialProducts }: { initialProducts: any[] }) {
  const [category, setCategory] = useState<string>('');
  const [sort, setSort] = useState<SortKey>('name');
  const [cartOpen, setCartOpen] = useState(false);

  // category-order map for "name" sort (group by product type)
  const catOrder = useMemo(() => {
    const map = new Map<string, number>();
    getCatalog().categories.forEach((c: any) => map.set(c.id, c.order));
    return map;
  }, []);

  const products = useMemo(() => {
    let list = [...initialProducts];
    if (category) list = list.filter((p: any) => p.category_id === category);
    switch (sort) {
      case 'price-asc':
        list.sort((a: any, b: any) => a.variants[0].price_uah - b.variants[0].price_uah);
        break;
      case 'price-desc':
        list.sort((a: any, b: any) => b.variants[0].price_uah - a.variants[0].price_uah);
        break;
      case 'margin-desc':
        list.sort((a: any, b: any) => {
          const am = (a.variants[0].suggested_retail_uah ?? a.variants[0].price_uah * 2) - a.variants[0].price_uah;
          const bm = (b.variants[0].suggested_retail_uah ?? b.variants[0].price_uah * 2) - b.variants[0].price_uah;
          return bm - am;
        });
        break;
      case 'new':
        list.sort((a: any, b: any) => (b.tags?.includes('new') ? 1 : 0) - (a.tags?.includes('new') ? 1 : 0));
        break;
      case 'name': {
        // group by category order, then popularity desc within
        list.sort((a: any, b: any) => {
          const ao = catOrder.get(a.category_id) ?? 999;
          const bo = catOrder.get(b.category_id) ?? 999;
          if (ao !== bo) return ao - bo;
          return (b.popularity_score ?? 0) - (a.popularity_score ?? 0);
        });
        break;
      }
      default:
        list.sort((a: any, b: any) => (b.popularity_score ?? 0) - (a.popularity_score ?? 0));
    }
    return list;
  }, [initialProducts, category, sort, catOrder]);

  return (
    <>
      <div className="min-w-0">
        {/* Centered category pills */}
        <div className="flex justify-center mb-8">
          <CategoryPills active={category} onChange={setCategory} />
        </div>

        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <span className="text-14 text-muted">
            {products.length} {products.length === 1 ? 'позиція' : 'позицій'}
          </span>
          <div className="flex items-center gap-3">
            <CatalogSort value={sort} onChange={setSort} />
            <CartButton onOpen={() => setCartOpen(true)} />
          </div>
        </div>

        {products.length === 0 ? (
          <div className="bg-surface rounded-card border border-line p-12 text-center">
            <p className="text-18 font-semibold text-ink mb-2">Нічого не знайшли</p>
            <p className="text-14 text-muted mb-5">Спробуйте іншу категорію.</p>
            <button
              type="button"
              onClick={() => setCategory('')}
              className="inline-flex items-center justify-center h-10 px-5 rounded-input bg-accent-caramel text-mocha text-14 font-bold hover:bg-accent-caramel-dark"
            >
              Показати всі
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((p: any) => (
              <SkuCardV2 key={p.id} product={p} onAddOpenDrawer={() => setCartOpen(true)} />
            ))}
          </div>
        )}
      </div>
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
