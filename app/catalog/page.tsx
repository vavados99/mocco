import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { CatalogClient } from '@/components/catalog/CatalogClient';
import { getProducts } from '@/lib/catalog';

export const metadata = {
  title: 'Каталог десертів — Mocco',
  description: 'Власна випічка для закладів Харкова: трайфли, чизкейки, торти, тістечка, пироги, печиво. Шок-заморозка −18°C. Відкриті ціни. Мінімальний чек від 800 ₴.',
};

export default function CatalogPage() {
  const products = getProducts();
  const count = products.length;
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-28 pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <p className="text-14 uppercase tracking-widest text-muted mb-3">КАТАЛОГ</p>
            <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-3">Усі {count} позицій</h1>
            <p className="text-16 text-muted">Трайфли, чизкейки, торти, тістечка, пироги, печиво. Шок-заморозка −18°C: відкриваєте партію тоді, коли вона потрібна вітрині. Відкриті ціни на кожну позицію. Мінімальний чек від 800 ₴.</p>
          </div>
          <CatalogClient initialProducts={products} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
