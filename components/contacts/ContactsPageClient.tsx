'use client';
import { useEffect, useState } from 'react';
import { Phone, Send, MessageCircle, Mail, Copy } from 'lucide-react';
import { toast } from 'sonner';

const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
const MONO = 'var(--font-mono), JetBrains Mono, ui-monospace, monospace';

const channels = [
  {
    label: 'Телефон',
    value: '+38 050\n502 37 95',
    href: 'tel:+380505023795',
    copy: '+380505023795',
    Icon: Phone,
    meta: 'Пн–Пт · 8:00–18:00',
    metaBold: 'відповідаємо до 30 хв',
  },
  {
    label: 'Telegram',
    value: 'Олена · +38 050\n502 37 95',
    href: 'https://t.me/+380505023795',
    copy: '+380505023795',
    Icon: Send,
    meta: 'Найшвидший канал',
    metaBold: 'текст, фото, голосові',
  },
  {
    label: 'WhatsApp',
    value: '+38 050\n502 37 95',
    href: 'https://wa.me/380505023795',
    Icon: MessageCircle,
    meta: 'Чат для іноземних',
    metaBold: 'або з нової країни',
  },
  {
    label: 'E-mail',
    value: 'bakery24.ua@\ngmail.com',
    href: 'mailto:bakery24.ua@gmail.com',
    copy: 'bakery24.ua@gmail.com',
    Icon: Mail,
    meta: 'Для документів і',
    metaBold: 'офіційних запитів',
  },
];

const faqItems = [
  {
    q: 'Який мінімальний обсяг першого замовлення?',
    a: 'Чек від 800 ₴. Перший пробний завіз — допоможемо зібрати оптимальний мікс на 5–7 позицій, щоб ви протестували асортимент протягом тижня.',
  },
  {
    q: 'Чи працюєте з ФОП / ТОВ, що з документами?',
    a: 'Так. Накладні, акти, рахунки — електронно. З ПДВ і без. Пізніша оплата від 7 до 30 днів — залежить від обсягу.',
  },
  {
    q: 'Як швидко зможете почати возити?',
    a: 'Якщо замовлення підтверджене сьогодні до 18:00 — перший завіз післязавтра вранці. Терміновіше — обговорюємо індивідуально.',
  },
  {
    q: 'Можна побачити виробництво?',
    a: 'Самовивіз з цеху доступний Пн–Пт 9:00–17:00. Однак заходити на саме виробництво ми не пускаємо — санітарні вимоги. Покажемо процес у відео-форматі, якщо цікаво.',
  },
  {
    q: 'Що якщо мені сподобались лише 3 позиції з каталога?',
    a: 'Цілком ок. Не нав\'язуємо асортимент. Працюємо і з тими, хто бере одну категорію, і з повним міксованим кошиком — підбираємо під ваш потік гостей.',
  },
];

export function ContactsPageClient() {
  const [isOnline, setIsOnline] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const check = () => {
      const now = new Date();
      const kyivH = (now.getUTCHours() + 3) % 24;
      const day = now.getUTCDay();
      setIsOnline(day >= 1 && day <= 5 && kyivH >= 8 && kyivH < 18);
    };
    check();
    const t = setInterval(check, 60_000);
    return () => clearInterval(t);
  }, []);

  const handleCopy = (e: React.MouseEvent, text: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    toast.success(`Скопійовано: ${text}`);
  };

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    toast.success('Дякуємо! Передзвонимо найближчим часом.');
    form.reset();
    setSubmitting(false);
  };

  return (
    <>
      {/* ============ HERO ============ */}
      <section
        data-tone="dark"
        style={{
          position: 'relative',
          background: [
            'radial-gradient(80% 60% at 20% 0%, rgba(212,82,30,0.10) 0%, transparent 55%)',
            'radial-gradient(60% 70% at 100% 100%, rgba(184,134,11,0.06) 0%, transparent 60%)',
            'linear-gradient(180deg, #2A211B 0%, #1A1411 100%)',
          ].join(','),
          color: 'var(--bg)',
          paddingBlock: '112px 72px',
          overflow: 'hidden',
        }}
      >
        <span
          aria-hidden
          style={{
            position: 'absolute',
            left: '50%',
            top: 48,
            transform: 'translateX(-50%)',
            width: 'min(1280px, calc(100% - 64px))',
            height: 1,
            background:
              'linear-gradient(90deg, transparent, rgba(184,134,11,0.45) 30%, rgba(184,134,11,0.45) 70%, transparent)',
          }}
        />
        <div
          className="grid gap-10 lg:gap-16 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.2fr_1fr] items-center"
          style={{ maxWidth: 1180, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 32px)' }}
        >
          <div>
            <div
              className="inline-flex items-center gap-3 uppercase mb-9"
              style={{
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: '0.24em',
                color: 'var(--gold-soft)',
              }}
            >
              <span style={{ height: 1, width: 44, background: 'var(--gold-soft)' }} />
              Контакти
            </div>
            <h1
              style={{
                fontFamily: SERIF,
                fontStyle: 'italic',
                fontWeight: 500,
                letterSpacing: '-0.022em',
                lineHeight: 1.02,
                fontSize: 'clamp(40px, 6vw, 88px)',
                margin: '0 0 28px',
              }}
            >
              Напишіть нам.<br />
              <span style={{ color: 'var(--gold-soft)' }}>Одна жінка</span> на лінії —<br />
              не call-центр.
            </h1>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.6,
                color: 'rgba(246,242,235,0.78)',
                maxWidth: 520,
                margin: '0 0 36px',
              }}
            >
              Без IVR, без розмінутих листів.{' '}
              <b style={{ color: 'var(--bg)' }}>Відповідаємо до 30 хвилин</b> у робочий час — або
              вечором того ж дня, якщо ви написали після 18:00.
            </p>
            <div
              className="inline-flex items-center gap-4 px-5 py-3 uppercase"
              style={{
                background: 'rgba(246,242,235,0.05)',
                border: '1px solid rgba(246,242,235,0.1)',
                borderRadius: 999,
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: '0.16em',
                color: 'rgba(246,242,235,0.7)',
              }}
            >
              <span className="relative inline-block w-2 h-2 rounded-full" style={{ background: isOnline ? '#5ec27a' : '#c9a560' }} aria-hidden>
                {isOnline && (
                  <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-40 animate-ping" />
                )}
              </span>
              <span>
                {isOnline ? (
                  <>зараз <b style={{ color: 'var(--bg)' }}>онлайн</b> · середній час відповіді <b style={{ color: 'var(--bg)' }}>~12 хв</b></>
                ) : (
                  <>поза робочим часом · <b style={{ color: 'var(--bg)' }}>відповідаємо вранці</b></>
                )}
              </span>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#form"
                className="inline-flex items-center gap-2 px-6 h-11 rounded-pill transition hover:opacity-90"
                style={{
                  background: 'var(--gold)',
                  color: '#fff',
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                Замовити дзвінок <span aria-hidden>→</span>
              </a>
              <a
                href="tel:+380505023795"
                className="inline-flex items-center gap-2 px-6 h-11 rounded-pill transition hover:bg-white/10"
                style={{
                  border: '1px solid rgba(246,242,235,0.25)',
                  color: 'var(--bg)',
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                Подзвонити
              </a>
            </div>
          </div>

          {/* Manager aside */}
          <aside
            style={{
              position: 'relative',
              background: 'linear-gradient(180deg, rgba(246,242,235,0.06), rgba(246,242,235,0.02))',
              border: '1px solid rgba(246,242,235,0.12)',
              borderRadius: 14,
              padding: 32,
              overflow: 'hidden',
            }}
          >
            <span aria-hidden style={{ position: 'absolute', top: 14, left: 14, width: 22, height: 22, borderTop: '1px solid rgba(201,165,96,0.5)', borderLeft: '1px solid rgba(201,165,96,0.5)' }} />
            <span aria-hidden style={{ position: 'absolute', bottom: 14, right: 14, width: 22, height: 22, borderBottom: '1px solid rgba(201,165,96,0.5)', borderRight: '1px solid rgba(201,165,96,0.5)' }} />

            <div className="flex items-center gap-5 mb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/olena.jpg"
                alt="Олена — менеджер Mocco"
                width={84}
                height={84}
                loading="lazy"
                className="shrink-0"
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  boxShadow:
                    '0 0 0 1px rgba(201,165,96,0.5), 0 0 0 6px rgba(201,165,96,0.1), 0 12px 30px -10px rgba(0,0,0,0.5)',
                }}
              />
              <div>
                <div
                  className="uppercase mb-1"
                  style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.2em', color: 'var(--gold-soft)' }}
                >
                  Ваш менеджер
                </div>
                <div style={{ fontFamily: SERIF, fontSize: 24, fontWeight: 500, letterSpacing: '-0.01em', lineHeight: 1.1 }}>
                  Олена
                </div>
                <div style={{ fontSize: 13, color: 'rgba(246,242,235,0.7)', marginTop: 4 }}>
                  з командою Mocco з 2022-го
                </div>
              </div>
            </div>

            <p
              style={{
                fontFamily: SERIF,
                fontStyle: 'italic',
                fontSize: 17,
                lineHeight: 1.55,
                color: 'rgba(246,242,235,0.85)',
                margin: '0 0 20px',
                paddingLeft: 14,
                borderLeft: '2px solid var(--gold-soft)',
              }}
            >
              «Я знаю, як виглядає ваша вітрина о 7:45 ранку — коли заходить перший гість.
              Тому беру слухавку швидко.»
            </p>

            <div
              className="flex justify-between items-end pt-5"
              style={{ borderTop: '1px solid rgba(246,242,235,0.1)' }}
            >
              <div>
                <div className="uppercase mb-1" style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.18em', color: 'rgba(246,242,235,0.65)' }}>
                  Особиста лінія
                </div>
                <a
                  href="tel:+380505023795"
                  style={{ fontFamily: MONO, fontSize: 15, color: 'var(--bg)', letterSpacing: '0.06em' }}
                >
                  +38 050 502 37 95
                </a>
              </div>
              <div className="text-right">
                <div className="uppercase mb-1" style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.18em', color: 'rgba(246,242,235,0.65)' }}>
                  Підпис
                </div>
                <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 22, color: 'var(--gold-soft)' }}>
                  Олена
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ CHANNELS ============ */}
      <section
        style={{
          position: 'relative',
          paddingBlock: 96,
          paddingInline: 'clamp(20px, 3vw, 32px)',
          background: 'var(--bg)',
        }}
      >
        <span aria-hidden style={{ position: 'absolute', left: '50%', top: 48, transform: 'translateX(-50%)', width: 'min(1280px,calc(100% - 64px))', height: 1, background: 'linear-gradient(90deg,transparent,rgba(184,134,11,0.35) 30%,rgba(184,134,11,0.35) 70%,transparent)' }} />
        <span aria-hidden style={{ position: 'absolute', left: '50%', bottom: 48, transform: 'translateX(-50%)', width: 'min(1280px,calc(100% - 64px))', height: 1, background: 'linear-gradient(90deg,transparent,rgba(184,134,11,0.35) 30%,rgba(184,134,11,0.35) 70%,transparent)' }} />

        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div className="flex justify-between items-end flex-wrap gap-6 mb-12">
            <h2
              style={{
                fontFamily: SERIF,
                fontWeight: 500,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                fontSize: 'clamp(36px, 5vw, 64px)',
                margin: 0,
                maxWidth: 720,
              }}
            >
              Оберіть зручний<br />
              <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>канал зв&apos;язку.</em>
            </h2>
            <div
              className="flex items-center gap-3 uppercase"
              style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.22em', color: 'var(--gold)' }}
            >
              <span style={{ height: 1, width: 32, background: 'rgba(184,134,11,0.5)' }} />
              <span>04 способи написати нам</span>
            </div>
          </div>

          <div className="grid gap-[18px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group block"
                style={{
                  position: 'relative',
                  background: 'linear-gradient(180deg, #fcfaf4 0%, #f4ecdb 100%)',
                  borderRadius: 8,
                  padding: 28,
                  boxShadow: '0 1px 0 rgba(255,255,255,0.7) inset, 0 0 0 1px rgba(184,134,11,0.16), 0 12px 32px -16px rgba(58,38,14,0.18)',
                  transition: 'transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.4s',
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  minHeight: 220,
                }}
              >
                {!c.copy && (
                  <span
                    className="absolute top-6 right-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden
                    style={{ fontFamily: MONO, fontSize: 12, color: 'rgba(31,27,23,0.3)' }}
                  >
                    →
                  </span>
                )}
                {c.copy && (
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, c.copy!)}
                    aria-label={`Скопіювати ${c.label}`}
                    className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent/10"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: 'rgba(31,27,23,0.05)',
                      border: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--muted)',
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                )}
                <div
                  className="flex items-center justify-center transition-colors group-hover:bg-accent/15"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    background: 'rgba(31,27,23,0.04)',
                    color: 'var(--ink)',
                  }}
                >
                  <c.Icon className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <div className="uppercase" style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.2em', color: 'var(--muted)' }}>
                  {c.label}
                </div>
                <div
                  style={{
                    fontFamily: SERIF,
                    fontSize: 19,
                    fontWeight: 500,
                    letterSpacing: '-0.01em',
                    lineHeight: 1.2,
                    color: 'var(--ink)',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {c.value}
                </div>
                <div
                  className="mt-auto pt-3"
                  style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5, borderTop: '1px dashed rgba(31,27,23,0.14)' }}
                >
                  {c.meta}
                  <br />
                  <b style={{ color: 'var(--gold)', fontWeight: 500 }}>{c.metaBold}</b>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* ============ FORM + WORKSHOP ============ */}
      <section
        id="form"
        style={{
          position: 'relative',
          paddingBlock: 96,
          paddingInline: 'clamp(20px, 3vw, 32px)',
          background: 'var(--bg)',
          color: 'var(--ink)',
        }}
      >
        <div
          className="grid gap-10 lg:gap-16 lg:grid-cols-[1fr_1.1fr] items-start"
          style={{ maxWidth: 1180, margin: '0 auto' }}
        >
          <div>
            <div className="flex items-center gap-3 uppercase mb-4" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.22em', color: 'var(--gold)' }}>
              <span style={{ height: 1, width: 32, background: 'rgba(184,134,11,0.5)' }} />
              <span>Замовити дзвінок</span>
            </div>
            <h2
              style={{
                fontFamily: SERIF,
                fontWeight: 500,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                fontSize: 'clamp(32px, 4.4vw, 56px)',
                margin: '0 0 14px',
                color: 'var(--ink)',
              }}
            >
              Залиште номер —<br />
              передзвонимо за <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>30 хвилин.</em>
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--muted)', margin: '0 0 28px', maxWidth: 440 }}>
              Розкажіть, що шукаєте — каталог надсилаємо одразу. Якщо є питання — обговоримо
              голосом, без листування.
            </p>

            <form onSubmit={submitForm} className="flex flex-col gap-6">
              <FldInput label="Ім'я" required name="name" placeholder="Як до вас звертатись" />
              <div className="grid sm:grid-cols-2 gap-6">
                <FldInput label="Телефон" required name="phone" type="tel" placeholder="+38 0__ ___ __ __" />
                <FldSelect label="Зручний час" name="time">
                  <option>Зараз / якомога швидше</option>
                  <option>Ранок · 8:00–11:00</option>
                  <option>День · 11:00–14:00</option>
                  <option>Вечір · 14:00–18:00</option>
                </FldSelect>
              </div>
              <FldTextarea label="Про що поговоримо" name="msg" placeholder="Кав'ярня з 30 місцями, шукаємо чізкейки і трайфли на щодня…" />
              <div className="flex justify-between items-center flex-wrap gap-4 mt-2">
                <p
                  className="uppercase"
                  style={{
                    fontFamily: MONO,
                    fontSize: 10,
                    letterSpacing: '0.14em',
                    color: 'var(--muted)',
                    maxWidth: 240,
                    lineHeight: 1.5,
                  }}
                >
                  Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 h-11 rounded-pill transition hover:opacity-90 disabled:opacity-60 disabled:cursor-wait"
                  style={{
                    background: 'var(--gold)',
                    color: '#fff',
                    fontFamily: 'var(--font-body), Inter, sans-serif',
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {submitting ? 'Надсилаємо…' : 'Замовити дзвінок'}{' '}
                  {!submitting && <span aria-hidden>→</span>}
                </button>
              </div>
            </form>
          </div>

          <div className="flex flex-col gap-5">
            <div
              className="relative overflow-hidden"
              style={{
                aspectRatio: '5/4',
                borderRadius: 14,
                background: 'linear-gradient(180deg, #fcfaf4 0%, #f4ecdb 100%)',
                border: '1px solid rgba(184,134,11,0.16)',
                boxShadow: '0 1px 0 rgba(255,255,255,0.7) inset, 0 12px 32px -16px rgba(58,38,14,0.18)',
              }}
            >
              <iframe
                title="Mocco Desserts — майстерня"
                src="https://www.google.com/maps?q=пров.%20Ярмарковий%203,%20Харків&output=embed"
                loading="lazy"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                  filter: 'grayscale(0.4) contrast(0.92)',
                  pointerEvents: 'none',
                }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full flex flex-col items-center pointer-events-none"
                style={{ zIndex: 2 }}
              >
                <div
                  className="uppercase whitespace-nowrap"
                  style={{
                    background: 'var(--gold)',
                    color: '#fff',
                    padding: '6px 14px',
                    borderRadius: 999,
                    fontFamily: MONO,
                    fontSize: 10,
                    letterSpacing: '0.18em',
                    fontWeight: 500,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                  }}
                >
                  Майстерня Mocco
                </div>
                <div style={{ width: 2, height: 18, background: 'var(--gold)' }} />
                <div
                  className="relative"
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    background: 'var(--gold)',
                    boxShadow: '0 0 0 4px rgba(184,134,11,0.25)',
                  }}
                >
                  <span
                    aria-hidden
                    className="absolute -inset-2 rounded-full animate-ping"
                    style={{ border: '1px solid var(--gold)', opacity: 0.5 }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { l: 'Адреса', v: <>пров. <i style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Ярмарковий</i><br />(Спартаківський), 3</> },
                { l: 'Місто', v: <i style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Харків</i> },
                { l: 'Самовивіз', v: <>Пн–Пт · <i style={{ color: 'var(--gold)', fontStyle: 'italic' }}>9:00–17:00</i></> },
                {
                  l: 'Проїзд',
                  v: (
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=%D0%BF%D1%80%D0%BE%D0%B2.+%D0%AF%D1%80%D0%BC%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D0%B8%D0%B9+3,+%D0%A5%D0%B0%D1%80%D0%BA%D1%96%D0%B2"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'inherit', textDecoration: 'none', borderBottom: '1px solid rgba(201,165,96,0.4)' }}
                    >
                      прокласти маршрут
                    </a>
                  ),
                },
              ].map((c, idx) => (
                <div
                  key={idx}
                  style={{
                    position: 'relative',
                    background: 'linear-gradient(180deg, #fcfaf4 0%, #f4ecdb 100%)',
                    borderRadius: 8,
                    padding: 18,
                    boxShadow:
                      '0 1px 0 rgba(255,255,255,0.7) inset, 0 0 0 1px rgba(184,134,11,0.16), 0 12px 32px -16px rgba(58,38,14,0.18)',
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      width: 14,
                      height: 14,
                      borderTop: '1px solid rgba(184,134,11,0.45)',
                      borderLeft: '1px solid rgba(184,134,11,0.45)',
                    }}
                  />
                  <span
                    aria-hidden
                    style={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      width: 14,
                      height: 14,
                      borderBottom: '1px solid rgba(184,134,11,0.45)',
                      borderRight: '1px solid rgba(184,134,11,0.45)',
                    }}
                  />
                  <div
                    className="uppercase mb-2"
                    style={{ fontFamily: MONO, fontSize: 10, letterSpacing: '0.18em', color: 'var(--muted)' }}
                  >
                    {c.l}
                  </div>
                  <div style={{ fontFamily: SERIF, fontSize: 17, lineHeight: 1.3, color: 'var(--ink)' }}>{c.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section style={{ paddingBlock: 96, paddingInline: 'clamp(20px, 3vw, 32px)', background: 'var(--bg)' }}>
        <div
          className="grid gap-10 lg:gap-16 lg:grid-cols-[0.7fr_1.3fr] items-start"
          style={{ maxWidth: 1100, margin: '0 auto' }}
        >
          <div>
            <div className="flex items-center gap-3 uppercase mb-4" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: '0.22em', color: 'var(--gold)' }}>
              <span style={{ height: 1, width: 32, background: 'rgba(184,134,11,0.5)' }} />
              <span>Перед розмовою</span>
            </div>
            <h2
              style={{
                fontFamily: SERIF,
                fontWeight: 500,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                fontSize: 'clamp(32px, 4.4vw, 52px)',
                margin: '0 0 18px',
              }}
            >
              Часті <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>питання.</em>
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--muted)', margin: 0, maxWidth: 340 }}>
              5 речей, які ми все одно скажемо на першому дзвінку — щоб ви могли вирішити швидше.
            </p>
          </div>
          <div className="flex flex-col">
            {faqItems.map((f, i) => (
              <details
                key={i}
                className="group py-5"
                style={{
                  borderTop: '1px solid var(--line)',
                  borderBottom: i === faqItems.length - 1 ? '1px solid var(--line)' : undefined,
                }}
              >
                <summary
                  className="flex justify-between items-center gap-6 cursor-pointer list-none transition-colors hover:text-[var(--gold)]"
                  style={{
                    fontFamily: SERIF,
                    fontSize: 20,
                    fontWeight: 500,
                    letterSpacing: '-0.01em',
                    lineHeight: 1.25,
                    color: 'var(--ink)',
                  }}
                >
                  {f.q}
                  <span
                    aria-hidden
                    className="shrink-0 flex items-center justify-center transition-all group-open:rotate-45 group-open:bg-[var(--gold)] group-open:text-white group-open:border-[var(--gold)]"
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      border: '1px solid var(--line)',
                      fontFamily: MONO,
                      fontSize: 14,
                      color: 'var(--muted)',
                    }}
                  >
                    +
                  </span>
                </summary>
                <p
                  className="pt-3"
                  style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--muted)', maxWidth: 680 }}
                >
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

// ─── Field components ───
const FLD_LABEL_STYLE: React.CSSProperties = {
  fontFamily: MONO,
  fontSize: 10,
  letterSpacing: '0.18em',
  color: 'var(--muted)',
};

const FLD_INPUT_STYLE: React.CSSProperties = {
  borderBottom: '1px solid rgba(31,27,23,0.22)',
  color: 'var(--ink)',
  fontSize: 17,
  padding: '10px 0',
};

function FldInput({
  label,
  required,
  name,
  ...rest
}: { label: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `fld-${name ?? label}`;
  return (
    <div>
      <label htmlFor={id} className="block uppercase mb-2" style={FLD_LABEL_STYLE}>
        {label}
        {required && <span style={{ color: 'var(--gold)', marginLeft: 4 }}>*</span>}
      </label>
      <input
        id={id}
        name={name}
        {...rest}
        required={required}
        className="w-full bg-transparent border-0 outline-none transition-colors focus-visible:border-[var(--gold)]"
        style={FLD_INPUT_STYLE}
      />
    </div>
  );
}

function FldTextarea({
  label,
  name,
  ...rest
}: { label: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = `fld-${name ?? label}`;
  return (
    <div>
      <label htmlFor={id} className="block uppercase mb-2" style={FLD_LABEL_STYLE}>
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        {...rest}
        className="w-full bg-transparent border-0 outline-none transition-colors focus-visible:border-[var(--gold)] resize-y"
        style={{
          ...FLD_INPUT_STYLE,
          minHeight: 90,
          lineHeight: 1.55,
        }}
      />
    </div>
  );
}

function FldSelect({
  label,
  children,
  name,
  ...rest
}: { label: string; children: React.ReactNode } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  const id = `fld-${name ?? label}`;
  return (
    <div>
      <label htmlFor={id} className="block uppercase mb-2" style={FLD_LABEL_STYLE}>
        {label}
      </label>
      <select
        id={id}
        name={name}
        {...rest}
        className="w-full bg-transparent border-0 outline-none transition-colors focus-visible:border-[var(--gold)] appearance-none"
        style={{
          ...FLD_INPUT_STYLE,
          padding: '10px 30px 10px 0',
          backgroundImage:
            'linear-gradient(45deg,transparent 50%,rgba(31,27,23,0.55) 50%), linear-gradient(135deg,rgba(31,27,23,0.55) 50%,transparent 50%)',
          backgroundPosition: 'calc(100% - 14px) 22px, calc(100% - 9px) 22px',
          backgroundSize: '5px 5px, 5px 5px',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {children}
      </select>
    </div>
  );
}
