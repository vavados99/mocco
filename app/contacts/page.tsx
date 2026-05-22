import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ContactsPageClient } from '@/components/contacts/ContactsPageClient';

export const metadata = {
  title: 'Контакти — Mocco · одна жінка на лінії',
  description: 'Олена відповість до 30 хвилин у робочий час. Пн–Пт · 8:00–18:00. пров. Ярмарковий, 3, Харків.',
};

export default function ContactsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <ContactsPageClient />
      </main>
      <SiteFooter />
    </>
  );
}
