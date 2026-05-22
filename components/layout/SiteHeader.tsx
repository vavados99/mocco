'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV = [
  { href: '/catalog',        label: 'Каталог' },
  { href: '/#delivery',      label: 'Доставка' },
  { href: '/#delivery-map',  label: 'Карта' },
  { href: '/faq',            label: 'FAQ' },
  { href: '/contacts',       label: 'Контакти' },
];

function PinIcon({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function ClockIcon({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
function PhoneIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92V20a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3.08a2 2 0 0 1 2 1.72c.12.96.34 1.9.65 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.65a2 2 0 0 1 1.72 2.08z" />
    </svg>
  );
}
function ArrowIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function BurgerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
      <line x1="6"  y1="6"  x2="14" y2="6"  />
      <line x1="3"  y1="12" x2="21" y2="12" />
      <line x1="4"  y1="18" x2="18" y2="18" />
    </svg>
  );
}
function CloseIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

function useKyivOnline() {
  const [online, setOnline] = useState(false);
  useEffect(() => {
    const check = () => {
      const n = new Date();
      const h = (n.getUTCHours() + 3) % 24;
      const d = n.getUTCDay();
      setOnline(d >= 1 && d <= 5 && h >= 8 && h < 18);
    };
    check();
    const i = setInterval(check, 60_000);
    return () => clearInterval(i);
  }, []);
  return online;
}

export function SiteHeader() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const online = useKyivOnline();
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const apply = () => setScrolled(window.scrollY > 80);
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Lock body scroll while menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Esc closes menu + focus trap + restore focus to burger on close
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === 'Tab' && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    // Focus first focusable inside menu on open
    requestAnimationFrame(() => {
      const first = menuRef.current?.querySelector<HTMLElement>(
        'a, button, [tabindex]:not([tabindex="-1"])',
      );
      first?.focus();
    });
    return () => {
      window.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  // Close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="site-header-v3" data-scrolled={scrolled}>
        {/* TOP BAR */}
        <div className="hv3-topbar" aria-hidden={scrolled}>
          <div className="hv3-topbar-inner">
            <div className="hv3-tb-left">
              <span className="hv3-tb-item">
                <PinIcon /> ПРОВ. ЯРМАРКОВИЙ · ХАРКІВ
              </span>
              <span aria-hidden className="hv3-tb-sep-dot" />
              <span className="hv3-tb-item">
                <ClockIcon /> ПН—ПТ · 08:00—18:00
              </span>
            </div>
            <div className="hv3-tb-right">
              <span className="hv3-tb-online" data-state={online ? 'on' : 'off'}>
                <span aria-hidden className="hv3-tb-dot" />
                {online ? "ОЛЕНА НА ЗВ'ЯЗКУ" : 'ВІДПОВІМО ЗРАНКУ'}
              </span>
              <span aria-hidden className="hv3-tb-sep-dot" />
              <span className="hv3-tb-stat">137 КАВ&apos;ЯРЕНЬ</span>
              <span aria-hidden className="hv3-tb-sep-mid">·</span>
              <span className="hv3-tb-stat">25 ПОЗИЦІЙ</span>
              <span aria-hidden className="hv3-tb-sep-mid">·</span>
              <span className="hv3-tb-stat">СІМ РОКІВ</span>
            </div>
            <div className="hv3-tb-mobile">
              <span className="hv3-tb-online" data-state={online ? 'on' : 'off'}>
                <span aria-hidden className="hv3-tb-dot" />
                {online ? "ОЛЕНА НА ЗВ'ЯЗКУ" : 'ВІДПОВІМО ЗРАНКУ'}
              </span>
            </div>
          </div>
        </div>

        {/* MAIN HEADER */}
        <div className="hv3-main">
          <div className="hv3-main-inner">
            {/* LEFT — Brand */}
            <Link href="/" aria-label="Mocco — на головну" className="hv3-brand">
              <span className="hv3-logo-wrap">
                <span className="hv3-logo-frame">
                  <Image
                    src="/images/brand/mocco-logo-brown.png"
                    alt="Mocco"
                    width={112}
                    height={112}
                    priority
                    className="hv3-logo-img"
                  />
                </span>
              </span>
              <span className="hv3-brand-text">
                <span className="hv3-brand-name">Mocco</span>
                <span className="hv3-brand-tagline">кондитерська майстерня</span>
                <span className="hv3-brand-est">
                  <span aria-hidden className="hv3-brand-dot" /> EST · 2019
                </span>
              </span>
            </Link>

            {/* CENTER — Nav */}
            <nav aria-label="Головна" className="hv3-nav">
              {NAV.map((l) => {
                const active =
                  pathname === l.href ||
                  (l.href !== '/' && !l.href.startsWith('/#') && pathname.startsWith(l.href));
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="hv3-nav-item"
                    data-active={active}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            {/* RIGHT — CTA */}
            <div className="hv3-right">
              <a href="tel:+380505023795" className="hv3-phone">
                <span className="hv3-phone-circle">
                  <PhoneIcon size={16} />
                </span>
                <span className="hv3-phone-text">
                  <span className="hv3-phone-cap">ПОДЗВОНИТИ</span>
                  <span className="hv3-phone-num">+38 050 502 37 95</span>
                </span>
              </a>

              <Link href="/catalog" className="hv3-cta">
                <span className="hv3-cta-label">Замовити каталог</span>
                <ArrowIcon size={14} />
              </Link>

              <button
                ref={burgerRef}
                type="button"
                aria-label="Меню"
                aria-expanded={open}
                aria-controls="hv3-menu"
                onClick={() => setOpen(true)}
                className="hv3-burger"
              >
                <BurgerIcon />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="hv3-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="hv3-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Головне меню"
            onClick={(e) => {
              // backdrop click closes (only if click hits the dialog itself, not children)
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div className="hv3-menu-top">
              <div className="hv3-menu-brand">
                <span className="hv3-menu-logo-frame">
                  <Image
                    src="/images/brand/mocco-logo-cream.png"
                    alt="Mocco"
                    width={88}
                    height={88}
                    className="hv3-menu-logo-img"
                  />
                </span>
                <span className="hv3-menu-name">Mocco</span>
              </div>
              <button
                type="button"
                aria-label="Закрити"
                onClick={() => setOpen(false)}
                className="hv3-menu-close"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <nav aria-label="Мобільне меню" className="hv3-menu-nav">
              {NAV.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.3 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="hv3-menu-item"
                  >
                    <span className="hv3-menu-num">
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    <span>{l.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="hv3-menu-bottom"
            >
              <a href="tel:+380505023795" className="hv3-menu-phone">
                <PhoneIcon size={16} />
                Подзвонити <span className="hv3-menu-phone-num">+38 050 502 37 95</span>
              </a>
              <div className="hv3-menu-info">
                <span>
                  <span aria-hidden className="hv3-tb-dot" data-state={online ? 'on' : 'off'} />
                  {online ? "ОЛЕНА НА ЗВ'ЯЗКУ" : 'ВІДПОВІМО ЗРАНКУ'}
                </span>
                <span>ПН—ПТ · 08—18</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
