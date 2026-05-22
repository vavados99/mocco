import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

export const metadata = { title: 'Privacy — Mocco' };

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-28 pb-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ЮРИДИЧНЕ</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-8">Політика конфіденційності</h1>
          <article className="space-y-6 text-16 text-ink/90 leading-relaxed">
            <p className="text-14 text-muted bg-surface border border-line rounded-input px-4 py-3"><strong>Документ — чернетка.</strong> Фінальна редакція готується.</p>
            <p>Mocco Desserts збирає лише ті персональні дані, які необхідні для виконання замовлення.</p>
            <h2 className="t-display text-22 mt-6">1. Що ми збираємо</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Контактні дані (імʼя, телефон, email)</li>
              <li>Назва закладу та ЄДРПОУ/РНОКПП</li>
              <li>Адреса доставки</li>
              <li>Історія замовлень</li>
            </ul>
            <h2 className="t-display text-22 mt-6">2. Як використовуємо</h2>
            <p>Виключно для виконання замовлень, бухгалтерського обліку та звʼязку менеджера з Покупцем. Не передаємо третім особам без письмової згоди.</p>
            <h2 className="t-display text-22 mt-6">3. Cookies</h2>
            <p>Зберігаємо лише функціональні cookies — кошик, мовні налаштування, сесія B2B-кабінету. Жодних рекламних трекерів.</p>
            <h2 className="t-display text-22 mt-6">4. Ваші права</h2>
            <p>Можете запросити копію даних, виправлення, видалення або обмеження обробки. Лист на <a href="mailto:bakery24.ua@gmail.com" className="text-accent hover:underline">bakery24.ua@gmail.com</a>.</p>
          </article>
          <p className="text-14 text-muted mt-12">Останнє оновлення: {new Date().toISOString().slice(0, 10)}.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
