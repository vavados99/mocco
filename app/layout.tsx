import type { Metadata } from 'next';
import { Fraunces, Inter, JetBrains_Mono, Cormorant_Garamond, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { DeferredOverlays } from '@/components/visual/DeferredOverlays';
import { Toaster } from 'sonner';
import { localBusinessLd } from '@/lib/jsonLd';

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['SOFT', 'WONK', 'opsz'],
  preload: true,
  adjustFontFallback: true,
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  preload: true,
});

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  adjustFontFallback: true,
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '700'],
  preload: false,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-mono-modern',
  display: 'swap',
  weight: ['400', '500', '600'],
  preload: false,
});

export const metadata: Metadata = {
  title: 'Mocco Desserts — кондитерська майстерня для закладів Харкова',
  description:
    'Десерти, що тримають вітрину. Шок-заморозка −18 °C: нуль списань, розморожуєте порційно. Маржа партнера 30–45 %. Доставка пн / ср / пт. Харків і область з 2019.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://site-seven-mocha-17.vercel.app'),
  other: { google: 'notranslate' },
  openGraph: {
    title: 'Mocco — десерти для вашої вітрини',
    description: 'B2B-постачальник заморожених десертів. Харків і область до 70 км. Маржа 30–45 %.',
    type: 'website',
    locale: 'uk_UA',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="uk"
      translate="no"
      className={`${fraunces.variable} ${cormorant.variable} ${inter.variable} ${jetbrains.variable} ${spaceGrotesk.variable} notranslate`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/images/products/tramsu-traifl/01.jpg" fetchPriority="high" />
        <style dangerouslySetInnerHTML={{ __html: `:root{--bg:#F6F0E6;--surface:#FFFFFF;--ink:#1F1B17;--accent:#D4521E;--accent-2:#E8B27A;--line:#ECE4D8;--dark:#1A1411}html,body{margin:0;padding:0;background:var(--bg);color:var(--ink);font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.crit-hero{min-height:80vh;padding:6rem 1.5rem 3.5rem;background:var(--bg);position:relative}.crit-hero-h1{font-family:Georgia,'Times New Roman',serif;font-weight:500;font-size:clamp(2.5rem,7vw,4.5rem);line-height:1.05;letter-spacing:-0.02em;color:var(--ink);margin:0 0 1.25rem;max-width:640px}.crit-hero-h1 em{font-style:italic;color:var(--accent);font-weight:300}.crit-hero-eyebrow{font-size:.75rem;letter-spacing:.2em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:1rem;display:block}` }} />
      </head>
      <body suppressHydrationWarning className="bg-cream text-ink antialiased">
        <a href="#main" className="skip-link">До основного контенту</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd()) }} />
        <DeferredOverlays />
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
