'use client';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

export function CallbackForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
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
        body: JSON.stringify({ type: 'callback', name, phone, comment: message, lines: [], total: 0, method: 'pickup', date: '' }),
      });
      if (!res.ok) throw new Error('failed');
      const data = await res.json();
      setDone({ ref: data.ref });
    } catch {
      setError('Не вдалось надіслати. Зателефонуйте +38 050 502 37 95.');
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="bg-surface border border-line rounded-card p-6">
        <p className="text-22 font-semibold text-ink mb-2">Дякуємо!</p>
        <p className="text-14 text-ink/85">Ваш номер заявки <span className="font-mono font-bold">{done.ref}</span>. Менеджер передзвонить протягом 30 хв.</p>
      </div>
    );
  }

  return (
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
        <span className="text-12 uppercase tracking-widest text-muted block mb-1">Повідомлення</span>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="bg-surface border border-line rounded-input px-3 py-2 w-full text-16 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30" />
      </label>
      {error && <div className="rounded-input border border-danger/40 bg-danger/10 p-3 text-14">{error}</div>}
      <button type="submit" disabled={submitting} className="w-full h-11 px-6 rounded-xl bg-accent-caramel text-mocha text-14 font-bold hover:bg-accent-caramel-dark disabled:opacity-50">
        {submitting ? 'Надсилаємо…' : 'Замовити дзвінок'}
      </button>
    </form>
  );
}
