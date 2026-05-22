import Link from 'next/link';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { LoginForm } from '@/components/b2b/LoginForm';

export const metadata = { title: 'Реєстрація — Mocco B2B' };

export default function RegisterPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-32 pb-24 min-h-screen">
        <div className="mx-auto max-w-md px-6">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ОСОБИСТИЙ КАБІНЕТ</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-3">Реєстрація</h1>
          <p className="text-14 text-muted mb-8">Заповніть дані — створимо вам кабінет. Менеджер підтвердить статус після першої заявки.</p>
          <div className="bg-surface border border-line rounded-card p-6 shadow-sm">
            <LoginForm returnTo="/b2b/dashboard" />
          </div>
          <p className="mt-6 text-14 text-muted text-center">
            Вже маєте кабінет? <Link href="/b2b/login" className="text-accent hover:underline">Увійти</Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
