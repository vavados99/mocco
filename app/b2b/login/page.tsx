import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { LoginForm } from '@/components/b2b/LoginForm';

export const metadata = { title: 'Вхід — Mocco B2B' };

export default function LoginPage({ searchParams }: { searchParams: { return?: string } }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-32 pb-24 min-h-screen">
        <div className="mx-auto max-w-md px-6">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ОСОБИСТИЙ КАБІНЕТ</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-3">Вхід</h1>
          <p className="text-14 text-muted mb-8">Швидкий вхід для існуючих партнерів. Зберігається історія заявок, повторне замовлення в один клік.</p>
          <div className="bg-surface border border-line rounded-card p-6 shadow-sm">
            <LoginForm returnTo={searchParams.return ?? '/b2b/dashboard'} />
          </div>
          <p className="mt-6 text-14 text-muted text-center">
            Ще не з нами? <Link href="/b2b/register" className="text-accent hover:underline">Зареєструватись</Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
