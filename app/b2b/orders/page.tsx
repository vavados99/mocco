import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { B2BNav } from '@/components/b2b/B2BNav';

export const metadata = { title: 'Мої заявки — Mocco B2B' };
export const dynamic = 'force-dynamic';

export default function OrdersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-28 pb-32">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ОСОБИСТИЙ КАБІНЕТ</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-8">Мої заявки</h1>
          <div className="mb-10"><B2BNav /></div>
          <article className="bg-surface border border-line rounded-card p-12 text-center">
            <p className="text-22 font-semibold text-ink mb-3">Поки що порожньо</p>
            <p className="text-14 text-muted">Заявки зʼявляться тут після підтвердження менеджером.</p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
