import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

export const metadata = { title: 'Заявку прийнято — Mocco' };

export default function QuoteSuccessPage({ searchParams }: { searchParams: { ref?: string } }) {
  const ref = searchParams.ref ?? '—';
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-32 pb-24 min-h-screen">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ДЯКУЄМО</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-4">Заявку прийнято</h1>
          <p className="text-16 text-muted mb-8">Менеджер зв&apos;яжеться протягом 30 хв у робочий час (Пн–Пт 8:00–18:00) для підтвердження.</p>
          <div className="bg-surface border border-line rounded-card p-6 mb-8 inline-block">
            <p className="text-12 uppercase tracking-widest text-muted mb-1">Номер заявки</p>
            <p className="font-body text-32 font-medium t-num text-ink">{ref}</p>
          </div>
          <p className="text-14 text-muted mb-8">
            Терміново: <a href="tel:+380505023795" className="text-accent hover:underline">+38 050 502 37 95</a> · <a href="mailto:bakery24.ua@gmail.com" className="text-accent hover:underline">bakery24.ua@gmail.com</a>
          </p>
          <Link href="/catalog" className="inline-flex items-center justify-center h-11 px-6 rounded-input bg-accent text-white text-14 font-semibold hover:bg-accent/90">
            До каталогу →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
