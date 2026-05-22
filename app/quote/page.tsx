import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { QuoteForm } from '@/components/quote/QuoteForm';

export const metadata = {
  title: 'Заявка — Mocco',
  description: 'Оформити замовлення для вашої кав\'ярні. Доставка по Харкову та області — пн / ср / пт.',
};

export default function QuotePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-28 pb-32">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ВАША ЗАЯВКА</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-3">Заявка</h1>
          <p className="text-16 text-muted mb-10 max-w-2xl">Менеджер відповість протягом 30 хв у робочий час (Пн–Пт 8:00–18:00). Без передоплати, рахунок-фактуру надішлемо коли отримаємо замовлення.</p>
          <QuoteForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
