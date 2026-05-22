// Premium "Advantages" block - 4 reasons, asymmetric grid with editorial cards.
import { Reveal } from '@/components/motion/Reveal';

type Adv = {
  n: string;
  tag: string;
  t: string;
  hl: string;
  d: string;
  meta: string;
  stripe: string;
};

const ADVANTAGES: Adv[] = [
  {
    n: '01',
    tag: 'Як щойно з печи',
    t: 'Свіжість, яку відчуває гість',
    hl: 'відчуває гість',
    d: 'Ми ретельно пакуємо та доставляємо наші десерти так, щоб на вашу вітрину вони потрапляли в ідеальному стані. Ніби наш кондитер щойно закінчив роботу спеціально для вас.',
    meta: 'Ідеальний вигляд до кінця зміни',
    stripe: 'var(--c-gold)',
  },
  {
    n: '02',
    tag: 'Рідний смак',
    t: 'Стабільність, якій довіряють',
    hl: 'довіряють',
    d: 'Люди прив\'язуються не до назв, а до знайомих відчуттів. Ми роками вдосконалюємо рецептури, щоб ви завжди були впевнені: гість отримає рівно той десерт, за яким повернувся.',
    meta: 'Незмінна якість роками',
    stripe: 'var(--c-gold-mute)',
  },
  {
    n: '03',
    tag: 'Щедра вітрина',
    t: 'Вітрина, що продає сама',
    hl: 'продає сама',
    d: 'Порожня полиця не приносить грошей. Чим багатший вибір, тим частіше гості купують очима. У нас є все — від домашнього печива до насичених тортів, щоб ваша вітрина завжди виглядала щедрою та апетитною.',
    meta: '25 позицій · 6 категорій',
    stripe: 'var(--accent-caramel)',
  },
  {
    n: '04',
    tag: 'Без тиску',
    t: 'Легкий старт без ризиків',
    hl: 'без ризиків',
    d: 'Ми знаємо, наскільки важливо знайти «свій» продукт. Тому пропонуємо почати з невеликої партії для вашої кав\'ярні. Спокійно, без тиску — просто щоб ви самі переконалися, як це працює.',
    meta: 'Пробна партія від 800 ₴',
    stripe: 'var(--c-brown-700)',
  },
];

const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
const BODY_SERIF = 'var(--font-serif), Cormorant Garamond, Georgia, serif';
const MONO =
  'var(--font-mono-modern), Space Grotesk, var(--font-mono), JetBrains Mono, ui-monospace, monospace';

function renderTitle(t: string, hl: string) {
  const parts = t.split(hl);
  return parts.flatMap((p, i) =>
    i < parts.length - 1
      ? [
          <span key={`p${i}`}>{p}</span>,
          <em
            key={`h${i}`}
            style={{
              fontStyle: 'italic',
              color: 'var(--accent-caramel)',
              fontWeight: 500,
              fontVariationSettings: "'opsz' 110, 'SOFT' 80, 'WONK' 1",
            }}
          >
            {hl}
          </em>,
        ]
      : [<span key={`p${i}`}>{p}</span>],
  );
}

function AdvCard({ a }: { a: Adv }) {
  return (
    <article
      className="adv-card-v2"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(212, 182, 138, 0.06), transparent 65%), #1a1109',
        border: '1px solid var(--adv-card-border, rgba(232, 198, 145, 0.22))',
        borderRadius: 14,
        padding: 'var(--adv-card-padding, clamp(32px, 3.8vw, 44px))',
        boxShadow: 'var(--adv-card-shadow, 0 18px 48px rgba(26, 17, 9, 0.18))',
        transition:
          'transform 300ms cubic-bezier(.22,1,.36,1), box-shadow 300ms cubic-bezier(.22,1,.36,1), border-color 300ms cubic-bezier(.22,1,.36,1)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Editorial top hairline */}
      <span
        aria-hidden
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: 1,
          background:
            'linear-gradient(90deg, transparent, rgba(232, 198, 145, 0.58) 18%, rgba(232, 198, 145, 0.32) 72%, transparent)',
          zIndex: 1,
        }}
      />

      {/* Watermark number — bottom-right */}
      <span
        aria-hidden
        className="adv-watermark"
        style={{
          position: 'absolute',
          right: -18,
          bottom: -30,
          fontFamily: SERIF,
          fontStyle: 'italic',
          fontWeight: 700,
          fontVariationSettings: "'opsz' 120, 'SOFT' 100, 'WONK' 1",
          color: 'var(--accent-caramel)',
          opacity: 0.1,
          lineHeight: 0.8,
          letterSpacing: 0,
          pointerEvents: 'none',
          userSelect: 'none',
          zIndex: 0,
        }}
      >
        {a.n}
      </span>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
            margin: '0 0 clamp(30px, 3.2vw, 42px)',
          }}
        >
          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: MONO,
              fontSize: 10,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--c-gold-mute)',
              fontWeight: 700,
              margin: 0,
            }}
          >
            <span
              aria-hidden
              style={{ color: 'var(--accent-caramel)', letterSpacing: 0 }}
            >
              ✦
            </span>
            {a.tag.toUpperCase()}
          </p>
          <span
            style={{
              flex: '0 0 auto',
              fontFamily: SERIF,
              fontSize: 22,
              fontStyle: 'italic',
              fontWeight: 600,
              fontVariationSettings: "'opsz' 120, 'SOFT' 100, 'WONK' 1",
              color: 'var(--accent-caramel)',
              lineHeight: 1,
            }}
          >
            {a.n}
          </span>
        </div>

        <h3
          className="adv-h3-v2"
          style={{
            fontFamily: SERIF,
            fontWeight: 600,
            fontVariationSettings: "'opsz' 110, 'SOFT' 80, 'WONK' 0",
            fontSize: 'clamp(1.5rem, 2.2vw, 2rem)',
            letterSpacing: 0,
            lineHeight: 1.1,
            margin: '0 0 22px',
            color: 'rgba(250, 245, 234, 0.96)',
          }}
        >
          {renderTitle(a.t, a.hl)}
        </h3>

        <span
          aria-hidden
          style={{
            display: 'block',
            width: 72,
            height: 1,
            background:
              'linear-gradient(90deg, rgba(232, 198, 145, 0.7), rgba(232, 198, 145, 0))',
            marginBottom: 24,
          }}
        />

        <p
          style={{
            fontFamily: BODY_SERIF,
            fontSize: 'clamp(15px, 1.1vw, 17px)',
            lineHeight: 1.6,
            color: 'rgba(242, 235, 221, 0.78)',
            margin: '0 0 28px',
          }}
        >
          {a.d}
        </p>

        <p
          style={{
            fontFamily: MONO,
            fontSize: 10,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--accent-caramel)',
            fontWeight: 700,
            borderTop: '1px solid rgba(232, 198, 145, 0.16)',
            paddingTop: 16,
            margin: 'auto 0 0',
          }}
        >
          {a.meta.toUpperCase()}
        </p>
      </div>
    </article>
  );
}

export function HowItWorks() {
  return (
    <section
      id="advantages"
      aria-label="Чотири причини співпрацювати з Mocco"
      className="paper-bg"
      style={{
        position: 'relative',
        paddingBlock: 'clamp(64px, 8vw, 96px)',
        background:
          'radial-gradient(ellipse 58% 34% at 50% 62%, rgba(212, 182, 138, 0.035), transparent 72%), var(--bg-cream)',
        isolation: 'isolate',
      }}
    >
      <div
        style={{
          paddingInline: 'clamp(20px, 3vw, 32px)',
          maxWidth: 1180,
          marginInline: 'auto',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            maxWidth: 760,
            margin: '0 auto clamp(56px, 6vw, 80px)',
          }}
        >
          <p
            style={{
              fontFamily: MONO,
              fontSize: 11,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--accent-caramel)',
              fontWeight: 700,
              marginBottom: 30,
            }}
          >
            <span aria-hidden style={{ marginRight: 8, letterSpacing: 0 }}>
              ✦
            </span>
            ЧОТИРИ ПРИЧИНИ СПІВПРАЦЮВАТИ
          </p>
          <h2
            style={{
              fontFamily: SERIF,
              fontWeight: 500,
              fontVariationSettings: "'opsz' 110, 'SOFT' 80, 'WONK' 0",
              letterSpacing: 0,
              lineHeight: 1.15,
              fontSize: 'clamp(30px, 3.5vw, 44px)',
              maxWidth: 720,
              margin: '0 auto 24px',
              color: 'var(--c-ink)',
            }}
          >
            Заклади Харкова обирають{' '}
            <em
              style={{
                fontStyle: 'italic',
                color: 'var(--accent-caramel)',
                fontWeight: 500,
                fontVariationSettings: "'opsz' 110, 'SOFT' 80, 'WONK' 1",
              }}
            >
              Mocco
            </em>
            .
          </h2>
          <p
            style={{
              fontFamily: BODY_SERIF,
              fontStyle: 'italic',
              fontSize: 'clamp(16px, 1.6vw, 20px)',
              lineHeight: 1.5,
              color: 'rgba(31, 20, 8, 0.7)',
              maxWidth: 560,
              margin: '0 auto 32px',
            }}
          >
            не тому, що дешевше — тому, що про вашу вітрину дбають по-домашньому
          </p>
          <p
            style={{
              fontFamily: 'var(--font-body), Inter, system-ui, sans-serif',
              fontSize: 17,
              lineHeight: 1.6,
              color: 'rgba(31, 20, 8, 0.72)',
              maxWidth: 640,
              margin: '0 auto',
            }}
          >
            Чотири простих обіцянки, які ми тримаємо вже сім років — бо інакше
            нашому імені ціна копійка.
          </p>
        </div>

        {/* ASYMMETRIC ROWS — Row 1: 3fr|2fr, Row 2: 2fr|3fr (offset mt 56) */}
        <div className="adv-rows">
          <div className="adv-row adv-row-1">
            <Reveal>
              <AdvCard a={ADVANTAGES[0]} />
            </Reveal>
            <Reveal delay={0.08}>
              <AdvCard a={ADVANTAGES[1]} />
            </Reveal>
          </div>
          <div className="adv-row adv-row-2">
            <Reveal delay={0.16}>
              <AdvCard a={ADVANTAGES[2]} />
            </Reveal>
            <Reveal delay={0.24}>
              <AdvCard a={ADVANTAGES[3]} />
            </Reveal>
          </div>
        </div>

        {/* Closing */}
        <div style={{ marginTop: 64, textAlign: 'center' }}>
          <p
            aria-hidden
            style={{
              fontSize: 16,
              color: 'var(--accent-caramel)',
              opacity: 0.65,
              marginBottom: 24,
              fontFamily: BODY_SERIF,
            }}
          >
            ✦
          </p>
          <p
            style={{
              fontFamily: BODY_SERIF,
              fontStyle: 'italic',
              fontSize: 17,
              color: 'rgba(31, 20, 8, 0.6)',
              maxWidth: 520,
              margin: '0 auto',
              lineHeight: 1.5,
            }}
          >
            сто тридцять сім кав&apos;ярень Харкова обрали ці чотири причини. ваша
            може стати сто тридцять восьмою
          </p>
        </div>
      </div>
    </section>
  );
}
