'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
const MONO  = 'var(--font-mono), Menlo, Monaco, Consolas, monospace';

type QA = {
  n: string;
  cat: string;
  q: string;
  a: string;
  bullets?: string[];
  cta?: { label: string; href: string };
};

const ITEMS: QA[] = [
  {
    n: '01',
    cat: '✦ ЗАМОВЛЕННЯ',
    q: 'Який мінімальний заказ?',
    a: 'Чек від 800 ₴. Менеджерка Олена допоможе зібрати оптимальний мікс із 5–7 позицій під ваш формат — щоб закрити вітрину без зайвих залишків наприкінці дня.',
    bullets: [
      'Стартовий набір — 5–7 позицій',
      'Олена підбере мікс під вашу локацію',
      'Перша партія з повною підтримкою',
    ],
    cta: { label: 'Перейти до каталогу →', href: '/catalog' },
  },
  {
    n: '02',
    cat: '✦ ДОСТАВКА',
    q: 'Як швидко доставите?',
    a: "Тричі на тиждень — понеділок, середа, п'ятниця. Ранкові кола по Харкову з 04:00 до 11:00. Замовлення приймаємо до 18:00 за день. Один маршрут, один водій — Сергій з 2021-го.",
    bullets: [
      'Пн / Ср / Пт · до 11:00',
      'Заявка до 18:00 за день до доставки',
      'Харків + область до 70 км',
    ],
    cta: { label: 'Дивитись маршрут →', href: '/#delivery' },
  },
  {
    n: '03',
    cat: '✦ ГРАФІК',
    q: 'Чи можемо змінити графік доставки під наш заклад?',
    a: "Так, обговорюємо індивідуально. Базовий графік — пн / ср / пт, але якщо ваша кав'ярня працює тільки у вихідні або має пікові дні у середу-четвер — Олена підлаштує маршрут. Один партнер у нас отримує партію щонеділі о 06:30, бо відкриваються о 08:00. Так само можемо.",
    bullets: [
      'Базовий графік пн / ср / пт',
      'Індивідуальний графік за домовленістю',
      'Терміновий рейс при потребі (+15% до вартості)',
    ],
    cta: { label: 'Узгодити графік з Оленою →', href: '#manager' },
  },
  {
    n: '04',
    cat: '✦ ЯКІСТЬ',
    q: 'Які гарантії якості?',
    a: 'Кожна партія проходить контроль перед відвантаженням. Якщо щось пішло не так — приходить заміна наступним рейсом, без зайвих питань. 30 днів безризикової співпраці для нових партнерів.',
    bullets: [
      'Шок-заморозка −18°C одразу після випічки',
      'Битий товар — наша провина, заміна гарантована',
      '30 днів без ризику для нових клієнтів',
    ],
    cta: { label: 'Перевірити обіцянки у договорі →', href: '/legal/terms' },
  },
  {
    n: '05',
    cat: '✦ САМОВИВІЗ',
    q: 'Чи можу я забрати замовлення особисто?',
    a: 'Так, самовивіз працює щодня з 09:00 до 17:00. Адреса — пров. Ярмарковий (Спартаківський), 3, Харків. Замовлення готуємо за 24 години після підтвердження — Олена напише, коли партія буде готова до видачі. Цех у нас закритий для відвідувачів — забираєте на пункті видачі при вході.',
    bullets: [
      'Пункт видачі · щодня 09:00—17:00',
      'Готуємо за 24 год після підтвердження',
      'Замовлення видаємо у фірмовій упаковці −18°C',
    ],
    cta: { label: 'Замовити з самовивозом →', href: '#manager' },
  },
  {
    n: '06',
    cat: '✦ ОПЛАТА',
    q: 'Які способи оплати?',
    a: 'Безготівковий розрахунок з ФОП або ТОВ. Перша партія — повна оплата перед відвантаженням, далі переходимо на зручний для вас формат: щотижнева оплата, відстрочка 7 днів або помісячний підсумок.',
    bullets: [
      'ФОП / ТОВ · повний пакет документів',
      'Перша партія — передоплата',
      'Постійним партнерам — відстрочка до 14 днів',
    ],
    cta: { label: 'Обговорити умови з Оленою →', href: '#manager' },
  },
];

function CheckSm() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function TelegramSm() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22L11 13L2 9L22 2Z" />
    </svg>
  );
}
function PhoneSm() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92V20a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3.08a2 2 0 0 1 2 1.72c.12.96.34 1.9.65 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.65a2 2 0 0 1 1.72 2.08z" />
    </svg>
  );
}

function useKyivClock() {
  const [info, setInfo] = useState({ time: '—', online: false });
  useEffect(() => {
    const update = () => {
      const n = new Date();
      const h = (n.getUTCHours() + 3) % 24;
      const m = n.getUTCMinutes();
      const d = n.getUTCDay();
      const online = d >= 1 && d <= 5 && h >= 8 && h < 18;
      setInfo({
        time: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
        online,
      });
    };
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);
  return info;
}

export function FAQ() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const clock = useKyivClock();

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
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="faq"
      className="bg-paper relative overflow-hidden"
      style={{ paddingBlock: 'clamp(64px, 8vw, 96px)' }}
    >
      <span
        aria-hidden
        style={{
          position: 'absolute',
          top: 24,
          left: 32,
          fontFamily: MONO,
          fontSize: 10,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(184,129,75,0.35)',
          zIndex: 1,
        }}
      >
        ✦ FAQ · ЧАСТІ ПИТАННЯ
      </span>
      <span
        aria-hidden
        style={{
          position: 'absolute',
          top: 24,
          right: 32,
          fontFamily: MONO,
          fontSize: 10,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'rgba(184,129,75,0.35)',
          zIndex: 1,
        }}
      >
        06 ВІДПОВІДЕЙ
      </span>

      <div
        ref={rootRef}
        data-visible={visible}
        className="faq-root"
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          paddingInline: 'clamp(20px, 3vw, 32px)',
        }}
      >
        <div className="faq-spread">
          {/* LEFT — sticky header + helper card */}
          <div className="faq-left">
            <div className="faq-header">
              <p className="faq-eyebrow">
                <span aria-hidden style={{ marginRight: 8 }}>✦</span>
                ПИТАННЯ ДО ПЕРШОЇ ПАРТІЇ
              </p>
              <h2 className="faq-h2">
                Те, що питають{' '}
                <em style={{ fontStyle: 'italic', color: 'var(--accent-caramel)', fontWeight: 500 }}>
                  найчастіше
                </em>
                .
              </h2>
              <p className="faq-sub">
                Якщо вашого питання немає у списку — Олена відповість персонально
                за 30 хвилин.
              </p>
            </div>

            <div className="faq-helper">
              <span aria-hidden className="faq-helper-mark">FAQ</span>

              <p className="faq-helper-eyebrow">
                <span aria-hidden style={{ marginRight: 6 }}>✦</span>
                НЕ ЗНАЙШЛИ ВІДПОВІДЬ?
              </p>

              <div className="faq-helper-top">
                <div className="faq-helper-photo">
                  <Image
                    src="/brand/olena.jpg"
                    alt="Олена"
                    fill
                    sizes="48px"
                    className="object-cover object-center"
                  />
                </div>
                <div>
                  <p className="faq-helper-name">Олена</p>
                  <p className="faq-helper-live">
                    <span aria-hidden className={`faq-helper-dot ${clock.online ? 'is-on' : 'is-off'}`} />
                    {clock.online ? 'Зараз онлайн · ' : 'Поза часом · '}
                    <time>{clock.time}</time>
                  </p>
                </div>
              </div>

              <p className="faq-helper-body">
                Напишіть, що саме хочете уточнити — асортимент, доставку,
                документи. Відповім за 30 хвилин у робочий час.
              </p>

              <div className="faq-helper-cta">
                <a
                  href="https://t.me/+380505023795"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="faq-helper-primary"
                >
                  <TelegramSm /> Написати в Telegram
                </a>
                <a href="tel:+380505023795" className="faq-helper-secondary">
                  <PhoneSm /> +38 050 502 37 95
                </a>
              </div>

              <p className="faq-helper-hours">Пн—Пт · 08:00—18:00</p>
            </div>
          </div>

          {/* RIGHT — FAQ list */}
          <ol className="faq-list">
            {ITEMS.map((it, i) => {
              const isOpen = openIdx === i;
              return (
                <li key={it.n} className="faq-card" data-open={isOpen}>
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-q-left">
                      <span className="faq-q-cat">{it.cat}</span>
                      <span className="faq-q-row">
                        <span className="faq-q-num">{it.n}.</span>
                        <span className="faq-q-title">{it.q}</span>
                      </span>
                    </span>
                    <span aria-hidden className="faq-toggle">
                      <span className="faq-toggle-h" />
                      <span className="faq-toggle-v" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="faq-a">
                          <span aria-hidden className="faq-a-divider" />
                          <p className="faq-a-body">{it.a}</p>
                          {it.bullets && (
                            <ul className="faq-a-bullets">
                              {it.bullets.map((b) => (
                                <li key={b}>
                                  <span aria-hidden className="faq-a-bullet-icon">
                                    <CheckSm />
                                  </span>
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {it.cta && (
                            <Link href={it.cta.href} className="faq-a-cta">
                              {it.cta.label}
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
