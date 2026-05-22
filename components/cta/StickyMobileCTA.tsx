'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SampleSetSheet } from './SampleSetSheet';

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        data-testid="sticky-mobile-cta"
        data-visible={visible}
        className={`fixed inset-x-0 bottom-0 z-50 md:hidden transition-transform duration-300 ${
          visible ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ boxShadow: '0 -4px 12px rgba(31,27,23,0.08)' }}
      >
        <div className="bg-bg/95 backdrop-blur-md border-t border-line grid grid-cols-2">
          <Link
            href="/api/catalog/pdf"
            className="h-14 grid place-items-center text-14 font-semibold text-ink border-r border-line"
          >
            Прайс PDF
          </Link>
          <Link
            href="#manager"
            className="h-14 grid place-items-center text-14 font-bold bg-accent-caramel text-mocha"
          >
            Менеджер
          </Link>
        </div>
      </div>
      <SampleSetSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </>
  );
}
