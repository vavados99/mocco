import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { Hero } from '@/components/home/Hero';
import { ProductionTicker } from '@/components/ProductionTicker';
import { ManifestoStrip } from '@/components/home/ManifestoStrip';
import { MarginCalcSection } from '@/components/home/MarginCalcSection';
import { HomeVitrineSlider } from '@/components/home/HomeVitrineSlider';
import { HomeCategoriesList } from '@/components/home/HomeCategoriesList';

import { DeliverySection } from '@/components/home/DeliverySection';
import { ManagerSection } from '@/components/home/ManagerSection';
import { HowItWorks } from '@/components/HowItWorks';
// import { NextDrop } from '@/components/NextDrop'; // hidden until real photos ship
import { FAQ } from '@/components/FAQ';
import { CartProvider } from '@/components/cart/CartProvider';
import { StickyMobileCTA } from '@/components/cta/StickyMobileCTA';
import { BackToTop } from '@/components/ui/BackToTop';

export default function HomePage() {
  return (
    <CartProvider>
      <SiteHeader />
      <main id="main">
        <Hero />
        <HomeVitrineSlider />
        {/* Ticker #1 removed (Audit Option A · Fix #7 — repetition below) */}
        <HomeCategoriesList />
        {/* Curtain-close: cream wrap над sticky stack — Manifesto dark island sits inside with cream margins */}
        <div className="relative z-[999] bg-cream">
          <ManifestoStrip />
        </div>
        <div className="bg-porcelain section-divider" aria-hidden>
          <span>✦</span>
        </div>
        <MarginCalcSection />
        {/* Ticker A — operational chain (time sequence) between Calc and Delivery */}
        <ProductionTicker
          variant="operational"
          items={[
            'ЗАЯВКА ДО 18:00',
            'ЦЕХ 04:00',
            'ШОК −18°C',
            'МАРШРУТ ПН / СР / ПТ',
            'ВІТРИНА ДО 11:00',
          ]}
        />
        <DeliverySection />
        {/* Ticker B — brand mantras (trust signals) between Delivery and HowItWorks */}
        <ProductionTicker
          variant="mantra"
          items={[
            '137 КАВʼЯРЕНЬ ХАРКОВА',
            'СІМ РОКІВ БЕЗ ПРОПУСКІВ',
            'ОДИН ВОДІЙ · ОДИН МАРШРУТ',
            'ВЛАСНИЙ ЦЕХ · ВЛАСНА ДОСТАВКА',
            '−18°C ВІД ПЕЧІ ДО ВІТРИНИ',
            'ОЛЕНА НА ЗВʼЯЗКУ ДО 18:00',
          ]}
        />
        {/* HowItWorks moved BEFORE FAQ (Fix #6 — funnel logic: why-us → final questions) */}
        <HowItWorks />
        <FAQ />
        <div className="bg-mocha section-divider" aria-hidden>
          <span>✦</span>
        </div>
        <ManagerSection />
      </main>
      <SiteFooter />
      <StickyMobileCTA />
      <BackToTop />
    </CartProvider>
  );
}
