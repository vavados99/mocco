'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { home } from '@/lib/home';
import { CountUp } from '@/components/motion/CountUp';

const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
const MONO  = 'var(--font-mono), Menlo, Monaco, Consolas, monospace';

const HELP: Array<{ t: string; d: string }> = [
  { t: 'Збираємо основу',     d: 'Олена допоможе обрати стартовий набір десертів, щоб уникнути зайвих залишків наприкінці дня.' },
  { t: 'Ділимося досвідом',   d: 'Підкажемо, які смаки найчастіше беруть гості у схожих закладах.' },
  { t: 'Тримаємо ритм',       d: 'Контролюємо доставку, щоб свіжі десерти приїжджали чітко за графіком.' },
  { t: 'Завжди поруч',        d: 'Швидко відкоригуємо замовлення, якщо у вас раптом усе розкупили до вечора.' },
];

function TelegramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22L11 13L2 9L22 2Z" />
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
function MailIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
function CheckIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function useKyivClock() {
  const [info, setInfo] = useState<{ time: string; online: boolean }>({ time: '—', online: false });
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = (now.getUTCHours() + 3) % 24;
      const m = now.getUTCMinutes();
      const day = now.getUTCDay();
      const isWeek = day >= 1 && day <= 5;
      const online = isWeek && h >= 8 && h < 18;
      const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      setInfo({ time, online });
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);
  return info;
}

export function ManagerSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const clock = useKyivClock();
  const { phone, phoneHref, telegram, email } = home.manager;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="manager"
      className="bg-cream relative overflow-hidden"
      style={{ paddingBlock: 'clamp(40px, 5vw, 64px)', paddingInline: 'clamp(16px, 2vw, 32px)' }}
    >
      <div
        ref={rootRef}
        data-visible={visible}
        className="mgr-island delivery-island"
        style={{
          position: 'relative',
          maxWidth: 1200,
          margin: '0 auto',
          background: 'var(--bg-mocha)',
          borderRadius: 'clamp(16px, 2vw, 24px)',
          padding: 'clamp(40px, 5vw, 64px) clamp(24px, 4vw, 48px)',
          overflow: 'hidden',
          ['--ink' as never]: 'var(--text-on-dark)',
          ['--muted' as never]: 'var(--text-muted-on-dark)',
          ['--gold' as never]: 'var(--accent-caramel)',
          ['--line' as never]: 'rgba(246,240,230,0.18)',
        }}
      >
        {/* Tech corners */}
        <span className="tech-label tech-label--tl" aria-hidden>MOCCO.CONTACT / OLENA</span>
        <span className="tech-label tech-label--tr" aria-hidden>ONLINE NOW · KHARKIV</span>
        <span className="tech-label tech-label--bl" aria-hidden>RESPONSE TIME: ~30 MIN AVG</span>
        <span className="tech-label tech-label--br" aria-hidden>MON–FRI · 08:00–18:00</span>

        {/* HEADER */}
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px', position: 'relative', zIndex: 2 }}>
          <p
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--accent-caramel)',
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            <span aria-hidden style={{ marginRight: 8 }}>✦</span>
            ФІНАЛЬНИЙ КРОК · ПРОБНА ПАРТІЯ
          </p>
          <h2
            style={{
              fontFamily: SERIF,
              fontWeight: 500,
              letterSpacing: '-0.022em',
              lineHeight: 1.05,
              fontSize: 'clamp(28px, 4vw, 44px)',
              color: 'var(--text-on-dark)',
              margin: '0 0 20px',
            }}
          >
            Каталог, Олена і перша партія.{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--accent-caramel)', fontWeight: 500 }}>
              Спокійний старт для кавʼярні
            </em>
            .
          </h2>
          <p
            style={{
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontSize: 16,
              lineHeight: 1.6,
              color: 'rgba(246,240,230,0.65)',
              maxWidth: 580,
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            Напишіть, якщо хочете зібрати пробну вітрину, уточнити доставку або зрозуміти маржу по вашому формату.
            Олена підбере асортимент без зайвого шуму.
          </p>
        </div>

        {/* Grid 5fr/7fr */}
        <div className="mgr-grid-v2">
          {/* LEFT — Portrait card */}
          <div className="mgr-portrait-v2">
            <div className="mgr-photo-square">
              <Image
                src="/brand/olena.jpg"
                alt="Олена Кравченко — керівниця партнерських відносин Mocco"
                fill
                sizes="(min-width:1024px) 360px, 80vw"
                className="object-cover object-center"
              />
            </div>
            <div className="mgr-live-v2">
              <span className={`mgr-live-dot-v2 ${clock.online ? 'is-online' : 'is-offline'}`} aria-hidden />
              <span>
                {clock.online ? 'Зараз онлайн · ' : 'Поза робочим часом · '}
                <time>{clock.time}</time>
              </span>
            </div>
            <div className="mgr-name-block">
              <p className="mgr-name-v2">Олена</p>
              <p className="mgr-role-v2">Менеджерка партнерів · 9 років у HoReCa</p>
              <p className="mgr-since-v2">Mocco · з 2021-го</p>
            </div>
          </div>

          {/* RIGHT — Info */}
          <div className="mgr-info-v2">
            <div className="mgr-block-v2">
              <p className="mgr-eyebrow-v2">
                <span aria-hidden style={{ marginRight: 6 }}>✦</span>
                ЩО МОЖНА УЗГОДИТИ
              </p>
              <p style={{ color: 'rgba(246,240,230,0.72)', fontSize: 16, lineHeight: 1.65, margin: 0 }}>
                Олена допоможе скласти пробну партію, підкаже хіти для вашого потоку гостей,
                узгодить маршрут по Харкову і пояснить, як тримати вітрину живою без зайвих залишків.
                Це не заявка в порожнечу, а розмова з людиною, яка веде партнерів щодня.
              </p>
            </div>

            <span aria-hidden className="mgr-divider-v2" />

            <div className="mgr-stats-v2">
              <div>
                <p className="mgr-stat-num-v2"><CountUp end={30} duration={1.2} suffix=" хв" /></p>
                <p className="mgr-stat-cap-v2">СЕРЕДНІЙ ЧАС ВІДПОВІДІ</p>
              </div>
              <div>
                <p className="mgr-stat-num-v2"><CountUp end={400} duration={1.2} suffix="+" /></p>
                <p className="mgr-stat-cap-v2">КАВ&apos;ЯРЕНЬ ЗАПУЩЕНО</p>
              </div>
              <div>
                <p className="mgr-stat-num-v2"><CountUp end={98} duration={1.2} suffix="%" /></p>
                <p className="mgr-stat-cap-v2">ЗАЛИШАЮТЬСЯ З НАМИ</p>
              </div>
            </div>

            <span aria-hidden className="mgr-divider-v2" />

            <div className="mgr-block-v2">
              <p className="mgr-eyebrow-v2">
                <span aria-hidden style={{ marginRight: 6 }}>✦</span>
                ЯК МИ ПРАЦЮЄМО
              </p>
              <ul className="mgr-help-v2">
                {HELP.map((h) => (
                  <li key={h.t}>
                    <span aria-hidden className="mgr-help-icon">
                      <CheckIcon size={12} />
                    </span>
                    <div>
                      <p
                        style={{
                          color: 'var(--text-on-dark)',
                          fontSize: 15,
                          fontWeight: 600,
                          margin: '0 0 4px',
                          lineHeight: 1.3,
                        }}
                      >
                        {h.t}
                      </p>
                      <p
                        style={{
                          color: 'rgba(246,240,230,0.65)',
                          fontSize: 13,
                          lineHeight: 1.55,
                          margin: 0,
                        }}
                      >
                        {h.d}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA stack */}
            <div className="mgr-cta-v2">
              <a
                href={telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="mgr-cta-primary-v2"
              >
                <TelegramIcon size={18} />
                Написати в Telegram
              </a>
              <div className="mgr-cta-row-v2">
                <a href={phoneHref} className="mgr-cta-sec-v2">
                  <PhoneIcon /> {phone}
                </a>
                <a href={`mailto:${email}`} className="mgr-cta-sec-v2">
                  <MailIcon /> {email}
                </a>
              </div>
              <p className="mgr-cta-note">
                Пн–Пт · 08:00–18:00 · Відповідає за 30 хвилин
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
