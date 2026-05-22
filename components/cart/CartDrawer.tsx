'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { useCart } from '@/stores/cart';
import { getProducts } from '@/lib/catalog';
import { nextDeliveryCutoffLabel } from '@/lib/delivery';

const MOQ_TOTAL = 800;

export function useCartDrawer() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}

export function CartButton({ onOpen }: { onOpen: () => void }) {
  const count = useCart((s) => s.count());
  return (
    <button
      type="button"
      onClick={onOpen}
      className="relative inline-flex items-center justify-center h-10 w-10 rounded-pill bg-surface border border-line hover:border-accent transition-colors"
      aria-label="Кошик"
    >
      <ShoppingBag className="h-5 w-5 text-ink" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 grid h-5 min-w-5 px-1 place-items-center rounded-pill bg-accent text-white text-14 font-semibold">
          {count}
        </span>
      )}
    </button>
  );
}

interface DrawerProps { open: boolean; onOpenChange: (v: boolean) => void; }

export function CartDrawer({ open, onOpenChange }: DrawerProps) {
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const total = useCart((s) => s.total());
  const products = getProducts();
  const [windowLabel, setWindowLabel] = useState('—');

  useEffect(() => { setWindowLabel(nextDeliveryCutoffLabel()); }, [open]);

  const items = lines.map((l) => {
    const p = products.find((x) => x.id === l.sku);
    const v = p?.variants.find((x) => x.id === l.variant);
    return { line: l, product: p, variant: v };
  });

  const moqOk = total >= MOQ_TOTAL;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex flex-col p-0">
        <SheetHeader>
          <SheetTitle>Ваше замовлення</SheetTitle>
          <SheetDescription>
            {lines.length === 0 ? 'Кошик порожній' : `${lines.length} ${lines.length === 1 ? 'позиція' : 'позиції'} · ${total} ₴`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {items.length === 0 && (
            <div className="text-center py-12">
              <p className="text-16 text-muted mb-5">Додайте десерти з каталогу — і зберіть заявку у 1 клік.</p>
              <Link
                href="/catalog"
                onClick={() => onOpenChange(false)}
                className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-accent-caramel text-mocha text-14 font-bold hover:bg-accent-caramel-dark transition-colors"
              >
                До каталогу →
              </Link>
            </div>
          )}
          {items.map(({ line, product, variant }) => {
            if (!product || !variant) return null;
            const img = product.images.find((i) => i.primary) ?? product.images[0];
            return (
              <article key={`${line.sku}-${line.variant}`} className="flex gap-3 items-center">
                <div className="relative w-16 h-20 shrink-0 rounded-input bg-bg overflow-hidden">
                  {img && <Image src={img.src} alt={img.alt?.ua ?? product.name.ua} fill sizes="64px" className="object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-14 font-semibold text-ink leading-tight truncate">{product.name.ua}</h3>
                  <p className="text-14 text-muted mt-0.5">{variant.price_uah} ₴/шт</p>
                  <div className="flex items-center gap-1 mt-2">
                    <button type="button" onClick={() => setQty(line.sku, line.variant, Math.max(variant.moq, line.qty - 1))} aria-label="Менше" className="h-7 w-7 grid place-items-center rounded-input border border-line hover:border-accent">
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-14 font-semibold t-num min-w-8 text-center">{line.qty}</span>
                    <button type="button" onClick={() => setQty(line.sku, line.variant, line.qty + 1)} aria-label="Більше" className="h-7 w-7 grid place-items-center rounded-input border border-line hover:border-accent">
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-14 font-bold t-num text-ink">{line.qty * variant.price_uah} ₴</span>
                  <button type="button" onClick={() => remove(line.sku, line.variant)} aria-label="Видалити" className="text-muted hover:text-danger">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {lines.length > 0 && (
          <SheetFooter>
            <div className="space-y-3 w-full">
              {!moqOk && (
                <div className="rounded-input border border-accent/40 bg-accent/5 p-3 text-14 text-ink">
                  До мінімуму <span className="t-num font-bold">{MOQ_TOTAL} ₴</span> ще <span className="t-num font-bold">{MOQ_TOTAL - total} ₴</span>.
                </div>
              )}
              <div className="flex items-center justify-between text-14">
                <span className="text-muted">Найближче вікно</span>
                <span className="font-semibold text-ink">{windowLabel}</span>
              </div>
              <div className="flex items-center justify-between text-18">
                <span className="font-semibold text-ink">Разом</span>
                <span className="font-bold t-num text-ink">{total} ₴</span>
              </div>
              <Link
                href="/quote"
                onClick={() => onOpenChange(false)}
                aria-disabled={!moqOk}
                tabIndex={!moqOk ? -1 : 0}
                className={`inline-flex items-center justify-center h-14 px-7 rounded-input text-18 font-semibold w-full transition-colors ${
                  moqOk
                    ? 'bg-accent-caramel text-mocha hover:bg-accent-caramel-dark'
                    : 'bg-line text-muted pointer-events-none'
                }`}
              >
                Оформити заявку
              </Link>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
