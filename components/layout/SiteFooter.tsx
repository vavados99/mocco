import Link from 'next/link';
import Image from 'next/image';

const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
const MONO  = 'var(--font-mono), Menlo, Monaco, Consolas, monospace';

function PhoneIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92V20a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3.08a2 2 0 0 1 2 1.72c.12.96.34 1.9.65 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.65a2 2 0 0 1 1.72 2.08z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

const PRODUCT_LINKS = [
  { href: '/catalog',   label: 'Каталог · 25 позицій' },
  { href: '/quote',     label: 'Замовити прайс' },
  { href: '/#delivery', label: 'Доставка' },
  { href: '/faq',       label: 'FAQ' },
];
const COMPANY_LINKS = [
  { href: '/contacts',          label: 'Контакти' },
  { href: '/#delivery-map',     label: 'Карта Харкова' },
  { href: '/#manager',          label: 'Менеджер' },
];
const PARTNER_LINKS = [
  { href: '/b2b/login',    label: 'Кабінет B2B' },
  { href: '/b2b/register', label: 'Реєстрація' },
];

export function SiteFooter() {
  return (
    <section
      className="bg-cream relative overflow-hidden"
      style={{ paddingBlock: 'clamp(40px, 5vw, 64px)', paddingInline: 'clamp(16px, 2vw, 32px)' }}
      role="contentinfo"
    >
      <footer
        className="footer-island delivery-island"
        style={{
          position: 'relative',
          maxWidth: 1200,
          margin: '0 auto',
          background: 'var(--bg-espresso)',
          borderRadius: 'clamp(16px, 2vw, 24px)',
          padding: 'clamp(48px, 6vw, 64px) clamp(24px, 4vw, 48px) clamp(32px, 4vw, 40px)',
          overflow: 'hidden',
          ['--ink' as never]: 'var(--text-on-dark)',
          ['--muted' as never]: 'var(--text-muted-on-dark)',
          ['--gold' as never]: 'var(--accent-caramel)',
        }}
      >
        {/* Tech corners */}
        <span className="tech-label tech-label--tl" aria-hidden>MOCCO.DESSERTS · KHARKIV · EST.2019</span>
        <span className="tech-label tech-label--tr" aria-hidden>v2026 · УКРАЇНА</span>
        <span className="tech-label tech-label--bl" aria-hidden>MADE WITH ✦</span>
        <span className="tech-label tech-label--br" aria-hidden>PRODUCED IN KHARKIV</span>

        {/* Watermark */}
        <span aria-hidden className="footer-watermark">MOCCO</span>

        {/* TIER 1 — Brand statement */}
        <div className="footer-brand-statement">
          <p
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--accent-caramel)',
              fontWeight: 600,
              marginBottom: 24,
            }}
          >
            <span aria-hidden style={{ marginRight: 8 }}>✦</span>
            ОДНА ФРАЗА НА ПРОЩАННЯ
          </p>
          <h2
            style={{
              fontFamily: SERIF,
              fontWeight: 500,
              lineHeight: 1,
              fontSize: 'clamp(36px, 6vw, 72px)',
              color: 'var(--text-on-dark)',
              margin: '0 0 20px',
              letterSpacing: '-0.025em',
            }}
          >
            Кав&apos;ярня живе з{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--accent-caramel)', fontWeight: 500 }}>
              вітрини
            </em>
            .
          </h2>
          <p
            style={{
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: 16,
              color: 'rgba(246,240,230,0.55)',
              maxWidth: 680,
              margin: '0 auto',
              lineHeight: 1.55,
              textAlign: 'center',
            }}
          >
            А ми дбаємо про те, щоб ця вітрина працювала на вас. Готуємо
            зрозумілі та смачні десерти для закладів Харкова. Робимо все так,
            щоб ваші гості поверталися за улюбленим смаком, а ви були абсолютно
            спокійні за якість кожного шматочка.
          </p>
          <p style={{ fontSize: 14, color: 'var(--accent-caramel)', opacity: 0.6, marginTop: 24 }}>
            ✦
          </p>
        </div>

        {/* TIER 2 — Grid */}
        <div className="footer-grid">
          {/* Brand block + newsletter */}
          <div className="footer-brand-block">
            <Image
              src="/images/brand/mocco-logo-cream.png"
              alt="Mocco Desserts"
              width={240}
              height={80}
              style={{ width: 'auto', height: 48, objectFit: 'contain', marginBottom: 24 }}
            />
            <p className="footer-news-eyebrow">
              <span aria-hidden style={{ marginRight: 6 }}>✦</span>
              НОВИНИ НАШОЇ МАЙСТЕРНІ
            </p>
            <p className="footer-news-title">Коротко та по ділу</p>
            <p className="footer-news-desc">
              Розповідаємо про появу нових десертів, сезонні оновлення каталогу
              та важливі деталі для наших партнерів. Ніякого спаму — лише те,
              що дійсно корисно для вашої роботи.
            </p>
            <form action="/api/quote" method="post" className="footer-news-form">
              <input type="hidden" name="type" value="newsletter" />
              <input
                type="email"
                name="email"
                required
                placeholder="ваша пошта"
                className="footer-news-input"
                aria-label="Email для розсилки"
              />
              <button type="submit" className="footer-news-btn">Підписатись</button>
            </form>
          </div>

          {/* Product */}
          <div className="footer-col">
            <p className="footer-col-eyebrow"><span aria-hidden style={{ marginRight: 4 }}>✦</span>ПРОДУКТ</p>
            <ul>
              {PRODUCT_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="footer-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <p className="footer-col-eyebrow"><span aria-hidden style={{ marginRight: 4 }}>✦</span>КОМПАНІЯ</p>
            <ul>
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="footer-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div className="footer-col">
            <p className="footer-col-eyebrow"><span aria-hidden style={{ marginRight: 4 }}>✦</span>ПАРТНЕРАМ</p>
            <ul>
              {PARTNER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="footer-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* TIER 2.5 — Contact card */}
        <div className="footer-contact-card">
          <div className="footer-contact-item">
            <span className="footer-contact-icon"><PhoneIcon /></span>
            <div>
              <p className="footer-contact-cap">ПОДЗВОНИТИ</p>
              <a href="tel:+380505023795" className="footer-contact-value">+38 050 502 37 95</a>
            </div>
          </div>
          <div className="footer-contact-item">
            <span className="footer-contact-icon"><MailIcon /></span>
            <div>
              <p className="footer-contact-cap">НАПИСАТИ</p>
              <a href="mailto:bakery24.ua@gmail.com" className="footer-contact-value">bakery24.ua@gmail.com</a>
            </div>
          </div>
          <div className="footer-contact-item">
            <span className="footer-contact-icon"><PinIcon /></span>
            <div>
              <p className="footer-contact-cap">АДРЕСА ЦЕХУ</p>
              <p className="footer-contact-value footer-contact-static">
                пров. Ярмарковий (Спартаківський), 3<br />
                Харків · Україна
              </p>
            </div>
          </div>
        </div>

        {/* TIER 3 — Legal */}
        <div className="footer-legal">
          <span className="footer-legal-left">© 2026 · MOCCO DESSERTS · ВСІ ПРАВА ЗАХИЩЕНІ</span>
          <span className="footer-legal-center">
            <Link href="/legal/terms">Договір оферти</Link>
            <Link href="/legal/privacy">Конфіденційність</Link>
            <Link href="/legal/privacy">Cookies</Link>
          </span>
          <span className="footer-legal-right">DESIGNED WITH ✦ IN KHARKIV</span>
        </div>
      </footer>
    </section>
  );
}
