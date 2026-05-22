import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { faq } from '@/lib/faq';

export const metadata = {
  title: 'FAQ — Mocco',
  description: 'Часті питання про мінімальний чек, доставку, заморозку, повернення і документи.',
};

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-bg pt-28 pb-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-14 uppercase tracking-widest text-muted mb-3">ЧАСТІ ПИТАННЯ</p>
          <h1 className="t-display text-32 md:text-56 leading-[1.05] text-ink mb-10">FAQ</h1>
          <div className="space-y-12">
            {faq.map((s) => (
              <section key={s.section}>
                <h2 className="t-display text-22 md:text-32 leading-[1.2] text-ink mb-4">{s.section}</h2>
                <div className="space-y-3">
                  {s.items.map((item, i) => (
                    <details key={i} className="bg-surface border border-line rounded-card p-5 group">
                      <summary className="font-body text-18 font-semibold text-ink cursor-pointer marker:text-accent">{item.q}</summary>
                      <p className="text-16 text-ink/85 mt-3 pt-3 border-t border-line whitespace-pre-line">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
