'use client';
import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';

interface Props { open: boolean; onOpenChange: (v: boolean) => void; }

export function SampleSetSheet({ open, onOpenChange }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cafe, setCafe] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ ref: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name || !phone) return setError('Імʼя і телефон обовʼязкові.');
    setSubmitting(true);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'sample-set',
          name, phone, cafe,
          comment: 'Запит на консультація з менеджером із головної',
          lines: [], total: 0, method: 'pickup', date: '',
        }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setDone({ ref: data.ref });
    } catch {
      setError('Не вдалось надіслати. +38 050 502 37 95');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Стартовий міксок</SheetTitle>
          <SheetDescription>5 топ-позицій у термопакеті. Самовивіз або доставка пн / ср / пт.</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {done ? (
            <div className="bg-bg border border-line rounded-card p-6">
              <p className="text-22 font-semibold text-ink mb-2">Дякуємо!</p>
              <p className="text-14 text-ink/85">Заявка <span className="font-mono font-bold">{done.ref}</span>. Менеджер передзвонить протягом 30 хв у Пн–Пт 8:00–18:00.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <label className="block">
                <span className="text-12 uppercase tracking-widest text-muted block mb-1">Імʼя <span className="text-danger">*</span></span>
                <Input value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
              <label className="block">
                <span className="text-12 uppercase tracking-widest text-muted block mb-1">Телефон <span className="text-danger">*</span></span>
                <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+380…" />
              </label>
              <label className="block">
                <span className="text-12 uppercase tracking-widest text-muted block mb-1">Назва закладу</span>
                <Input value={cafe} onChange={(e) => setCafe(e.target.value)} />
              </label>
              {error && <div className="rounded-input border border-danger/40 bg-danger/10 p-3 text-14">{error}</div>}
              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 rounded-input bg-accent-caramel text-mocha text-14 font-bold hover:bg-accent-caramel-dark disabled:opacity-50"
              >
                {submitting ? 'Надсилаємо…' : 'Замовити сет'}
              </button>
            </form>
          )}
        </div>
        <SheetFooter>
          <p className="text-12 text-muted">Без передоплати. Менеджер уточнює адресу та зручний час перед відправкою.</p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
