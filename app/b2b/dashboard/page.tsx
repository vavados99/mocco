import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { B2BNav } from '@/components/b2b/B2BNav';
import { readSessionFromCookie } from '@/lib/auth';

export const metadata = { title: 'Кабінет — Mocco B2B' };
export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const session = readSessionFromCookie();
  const name = session?.name ?? 'Партнер';
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-28 pb-32">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ОСОБИСТИЙ КАБІНЕТ</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-2">Привіт, {name}</h1>
          <p className="text-14 text-muted mb-8">{session?.cafe ?? 'Mocco-партнер'}</p>
          <div className="mb-10"><B2BNav /></div>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="bg-surface border border-line rounded-card p-6 lg:col-span-2 shadow-sm">
              <p className="text-12 uppercase tracking-widest text-accent mb-3">ОСТАННЯ ЗАЯВКА</p>
              <h2 className="t-display text-22 md:text-32 leading-[1.2] text-ink mb-3">Поки що немає історії</h2>
              <p className="text-14 text-muted mb-5">Як тільки оформите першу заявку — вона зʼявиться тут і ви зможете повторити її в один клік.</p>
              <Link href="/catalog" className="inline-flex items-center justify-center h-11 px-5 rounded-input bg-accent text-white text-14 font-semibold hover:bg-accent/90">
                Почати з каталогу →
              </Link>
            </article>
            <article className="bg-dark text-white rounded-card p-6">
              <p className="text-12 uppercase tracking-widest text-white/60 mb-3">ВАШ МЕНЕДЖЕР</p>
              <h3 className="font-body text-22 font-semibold mb-3">Команда Mocco</h3>
              <p className="text-14 mb-1"><a href="tel:+380505023795" className="hover:text-accent">+38 050 502 37 95</a></p>
              <p className="text-14"><a href="mailto:bakery24.ua@gmail.com" className="hover:text-accent">bakery24.ua@gmail.com</a></p>
              <p className="text-12 text-white/60 mt-3">Пн–Пт 8:00–18:00. Відповідаю до 30 хв.</p>
            </article>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            <Stat label="Заявок цього місяця" value="0" />
            <Stat label="Сума за місяць"      value="0 ₴" />
            <Stat label="Партнерський статус" value="Pending" />
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <article className="bg-surface border border-line rounded-card p-6">
      <p className="text-12 uppercase tracking-widest text-muted mb-2">{label}</p>
      <p className="font-body text-32 font-medium t-num text-ink">{value}</p>
    </article>
  );
}
