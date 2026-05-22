'use client';
import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useCart } from '@/stores/cart';
import { getProducts } from '@/lib/catalog';
import { KHARKIV_REGION_CITIES, isDeliveryDay, isWorkingDay, nextDeliveryDay, nextPickupDay } from '@/lib/cities';

const MOQ_TOTAL = 800;
type Method = 'delivery' | 'pickup';

export function QuoteForm() {
  const router = useRouter();
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const products = useMemo(() => getProducts(), []);
  const items = lines.map((l) => {
    const p = products.find((x: any) => x.id === l.sku);
    const v = p?.variants.find((x: any) => x.id === l.variant);
    return { line: l, product: p, variant: v };
  });
  const total = lines.reduce((acc, l) => acc + l.price_uah * l.qty, 0);
  const moqOk = total >= MOQ_TOTAL;

  const [method, setMethod] = useState<Method>('delivery');
  const [city, setCity] = useState(KHARKIV_REGION_CITIES[0]);
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [cafe, setCafe] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [edrpou, setEdrpou] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const d = (method === 'delivery' ? nextDeliveryDay() : nextPickupDay()).toISOString().slice(0, 10);
    setDate(d);
  }, [method]);

  const dateValid = useMemo(() => {
    if (!date) return false;
    const d = new Date(date + 'T00:00:00');
    if (isNaN(d.getTime())) return false;
    const today = new Date(); today.setHours(0,0,0,0);
    if (d < today) return false;
    return method === 'delivery' ? isDeliveryDay(d) : isWorkingDay(d);
  }, [date, method]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!moqOk) { setError(`Мінімальне замовлення ${MOQ_TOTAL} ₴`); return; }
    if (!dateValid) { setError('Виберіть коректну дату (пн/ср/пт для доставки, пн–пт для самовивозу).'); return; }
    if (!name || !phone) { setError('Імʼя та телефон обовʼязкові.'); return; }
    setSubmitting(true);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lines, total, method,
          city: method === 'delivery' ? city : null,
          address: method === 'delivery' ? address : 'Самовивіз: пров. Ярмарковий (Спартаківський), 3',
          date, name, cafe, phone, email, edrpou, comment,
        }),
      });
      if (!res.ok) throw new Error('submit failed');
      const data = await res.json();
      clear();
      router.push(`/quote/success?ref=${encodeURIComponent(data.ref)}`);
    } catch {
      setError('Не вдалось надіслати. Спробуйте ще раз або зателефонуйте +38 050 502 37 95.');
    } finally {
      setSubmitting(false);
    }
  };

  if (lines.length === 0) {
    return (
      <div className="bg-surface rounded-card border border-line p-10 text-center">
        <p className="text-22 font-semibold text-ink mb-2">Кошик порожній</p>
        <p className="text-14 text-muted mb-6">Додайте десерти з каталогу — і зберіть заявку.</p>
        <Link
          href="/catalog"
          className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-accent-caramel text-mocha text-14 font-bold hover:bg-accent-caramel-dark"
        >
          До каталогу →
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10">
      <div className="space-y-3">
        <h2 className="font-body text-22 font-semibold text-ink mb-4">У кошику</h2>
        {items.map(({ line, product, variant }) => {
          if (!product || !variant) return null;
          const img = product.images.find((i: any) => i.primary) ?? product.images[0];
          return (
            <article key={`${line.sku}-${line.variant}`} className="bg-surface rounded-card border border-line p-4 flex gap-4 items-center">
              <div className="relative w-16 h-20 shrink-0 bg-bg rounded-input overflow-hidden">
                {img && <Image src={img.src} alt={img.alt?.ua ?? product.name.ua} fill sizes="64px" className="object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-16 font-semibold text-ink leading-tight truncate">{product.name.ua}</h3>
                <p className="text-12 text-muted">{variant.name.ua} · {variant.price_uah} ₴/шт</p>
              </div>
              <div className="flex items-center border border-line rounded-input">
                <button type="button" onClick={() => setQty(line.sku, line.variant, Math.max(variant.moq, line.qty - 1))} aria-label="Менше" className="h-9 w-9 grid place-items-center hover:bg-bg">
                  <Minus className="h-3 w-3" />
                </button>
                <input
                  type="number" value={line.qty} min={variant.moq}
                  onChange={(e) => setQty(line.sku, line.variant, Math.max(variant.moq, Number(e.target.value)))}
                  className="w-12 text-center bg-transparent text-14 font-semibold t-num focus:outline-none"
                  aria-label={`Кількість ${product.name.ua}`}
                />
                <button type="button" onClick={() => setQty(line.sku, line.variant, line.qty + 1)} aria-label="Більше" className="h-9 w-9 grid place-items-center hover:bg-bg">
                  <Plus className="h-3 w-3" />
                </button>
              </div>
              <span className="font-mono text-14 font-bold t-num w-20 text-right">{line.qty * variant.price_uah} ₴</span>
              <button type="button" onClick={() => remove(line.sku, line.variant)} aria-label="Видалити" className="text-muted hover:text-danger px-1">
                <Trash2 className="h-4 w-4" />
              </button>
            </article>
          );
        })}

        <div className="bg-surface rounded-card border border-line p-5 mt-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-14 text-muted">Сума</span>
            <span className="font-body text-22 font-semibold t-num text-ink">{total} ₴</span>
          </div>
          {!moqOk && (
            <div className="rounded-input border border-accent/40 bg-accent/5 p-3 text-14 text-ink">
              До мінімуму <span className="t-num font-bold">{MOQ_TOTAL} ₴</span> ще <span className="t-num font-bold">{MOQ_TOTAL - total} ₴</span>.{' '}
              <Link href="/catalog" className="text-accent underline">Додати позицій</Link>
            </div>
          )}
        </div>
      </div>

      <aside className="space-y-5">
        <fieldset>
          <legend className="text-12 uppercase tracking-widest text-muted mb-3">СПОСІБ ОТРИМАННЯ</legend>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setMethod('delivery')} className={`h-11 rounded-input text-14 font-semibold border transition-colors ${method === 'delivery' ? 'bg-accent text-white border-accent' : 'bg-surface border-line text-ink hover:border-accent'}`}>
              Доставка
            </button>
            <button type="button" onClick={() => setMethod('pickup')} className={`h-11 rounded-input text-14 font-semibold border transition-colors ${method === 'pickup' ? 'bg-accent text-white border-accent' : 'bg-surface border-line text-ink hover:border-accent'}`}>
              Самовивіз
            </button>
          </div>
          <p className="text-12 text-muted mt-3">
            {method === 'delivery'
              ? 'Власна доставка — Харків + область, пн / ср / пт.'
              : 'пров. Ярмарковий (Спартаківський), 3 · Пн–Пт 9:00–17:00.'}
          </p>
        </fieldset>

        {method === 'delivery' && (
          <>
            <Field label="Місто" required>
              <select value={city} onChange={(e) => setCity(e.target.value)} className="bg-surface border border-line rounded-input h-11 px-3 w-full text-ink focus:border-accent focus:outline-none">
                {KHARKIV_REGION_CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Адреса" required>
              <Input value={address} onChange={(e) => setAddress(e.target.value)} required placeholder="Вулиця, будинок, орієнтир" />
            </Field>
          </>
        )}

        <Field label="Дата" required>
          <Input
            type="date"
            value={date}
            min={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={!dateValid}
          />
          {!dateValid && date && (
            <span className="text-12 text-danger block mt-1">
              {method === 'delivery' ? 'Доставка пн / ср / пт.' : 'Самовивіз пн–пт.'}
            </span>
          )}
        </Field>

        <Field label="Імʼя" required><Input value={name} onChange={(e) => setName(e.target.value)} required /></Field>
        <Field label="Назва кав'ярні"><Input value={cafe} onChange={(e) => setCafe(e.target.value)} /></Field>
        <Field label="Телефон" required><Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+380…" /></Field>
        <Field label="E-mail"><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <Field label="ФОП / ЄДРПОУ"><Input value={edrpou} onChange={(e) => setEdrpou(e.target.value)} /></Field>
        <Field label="Коментар">
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} className="bg-surface border border-line rounded-input px-3 py-2 w-full text-16 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30" />
        </Field>

        {error && <div className="rounded-input border border-danger/40 bg-danger/10 p-3 text-14">{error}</div>}

        <button
          type="submit"
          disabled={!moqOk || submitting}
          className="w-full h-12 px-6 rounded-xl bg-accent-caramel text-mocha text-16 font-bold hover:bg-accent-caramel-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {submitting ? 'Надсилаємо…' : `Надіслати заявку на ${total} ₴`}
        </button>
        <p className="text-12 text-muted text-center">
          Надсилаючи — погоджуєтесь з <Link href="/legal/terms" className="underline">офертою</Link>.
        </p>
      </aside>
    </form>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-12 uppercase tracking-widest text-muted block mb-1">{label}{required && <span className="text-danger ml-1">*</span>}</span>
      {children}
    </label>
  );
}
