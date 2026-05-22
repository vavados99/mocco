import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

export const metadata = { title: 'Оферта — Mocco' };

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-28 pb-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ЮРИДИЧНЕ</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-8">Публічна оферта</h1>
          <article className="space-y-6 text-16 text-ink/90 leading-relaxed">
            <p className="text-14 text-muted bg-surface border border-line rounded-input px-4 py-3"><strong>Документ — чернетка.</strong> Фінальна редакція готується юридичним відділом.</p>
            <p>Цей документ є офіційною публічною пропозицією Mocco Desserts (Постачальник) укласти договір постачання кондитерських виробів на умовах, викладених нижче.</p>
            <h2 className="t-display text-22 mt-6">1. Предмет</h2>
            <p>Постачальник зобовʼязується виготовляти та постачати кондитерські вироби (Товар) за заявкою Покупця, а Покупець — приймати та оплачувати Товар у встановлені строки.</p>
            <h2 className="t-display text-22 mt-6">2. Мінімальне замовлення</h2>
            <p>Мінімальний чек — 800 ₴. Суми нижче приймаються лише за окремою згодою менеджера.</p>
            <h2 className="t-display text-22 mt-6">3. Доставка та самовивіз</h2>
            <p>Власна доставка по Харкову та Харківській області, дні: понеділок, середа, пʼятниця. Самовивіз: пров. Ярмарковий (Спартаківський), 3, м. Харків, Пн–Пт 9:00–17:00.</p>
            <h2 className="t-display text-22 mt-6">4. Оплата</h2>
            <p>Рахунок-фактура або інтернет-еквайринг до моменту відвантаження. Постоплата 7–14 днів — окремою угодою для перевірених партнерів.</p>
            <h2 className="t-display text-22 mt-6">5. Повернення</h2>
            <p>Якісний Товар поверненню не підлягає (категорія «не підлягає поверненню належної якості», ст. 9 ЗУ «Про захист прав споживачів»). У разі браку — повернення коштів або заміна за вибором Покупця у термін 2 робочих години після фотофіксації.</p>
          </article>
          <p className="text-14 text-muted mt-12">Останнє оновлення: {new Date().toISOString().slice(0, 10)}. Контакти: <a href="mailto:bakery24.ua@gmail.com" className="text-accent hover:underline">bakery24.ua@gmail.com</a>, +38 050 502 37 95.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
