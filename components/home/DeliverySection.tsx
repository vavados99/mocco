'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { CountUp } from '@/components/motion/CountUp';
import { MapAtlas } from '@/components/home/MapAtlas';

const SERIF = 'var(--font-display), Fraunces, Playfair Display, Georgia, serif';
const MONO  = 'var(--font-mono), Menlo, Monaco, Consolas, monospace';

function useLiveTime() {
  const [t, setT] = useState('--:--:--');
  useEffect(() => {
    const fmt = () => {
      const n = new Date();
      const h = (n.getUTCHours() + 3) % 24;
      const m = n.getUTCMinutes();
      const s = n.getUTCSeconds();
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };
    setT(fmt());
    const i = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(i);
  }, []);
  return t;
}

export function DeliverySection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const liveTime = useLiveTime();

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
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* ── 7. Доставка — Mission Control island on cream wrapper ── */}
      <section
        id="delivery"
        className="bg-cream relative overflow-hidden"
        style={{ paddingBlock: 'clamp(40px, 5vw, 64px)', paddingInline: 'clamp(16px, 2vw, 32px)' }}
      >
        <div
          ref={rootRef}
          data-visible={visible}
          className="delivery-island night-kitchen"
          style={{
            position: 'relative',
            maxWidth: 1200,
            margin: '0 auto',
            background: 'var(--bg-espresso)',
            borderRadius: 'clamp(16px, 2vw, 24px)',
            padding: 'clamp(40px, 5vw, 64px) clamp(20px, 3vw, 48px)',
            overflow: 'hidden',
            ['--ink' as never]: 'var(--text-on-dark)',
            ['--muted' as never]: 'var(--text-muted-on-dark)',
            ['--gold' as never]: 'var(--accent-caramel)',
            ['--line' as never]: 'rgba(246,240,230,0.18)',
          }}
        >
          {/* Tech corner labels */}
          <span className="tech-label tech-label--tl" aria-hidden>
            MOCCO.LOGISTICS / KHARKIV / EST.2019
          </span>
          <span className="tech-label tech-label--tr nk-live" aria-hidden>
            <span className="nk-live-dot" /> REC {liveTime} LIVE
          </span>
          <span className="tech-label tech-label--bl" aria-hidden>
            BATCH ID: ✦
          </span>
          <span className="tech-label tech-label--br" aria-hidden>
            VEHICLE −18°C
          </span>

          {/* HEADER — Chapter 03 / Доказ маршруту */}
          <div className="dl-header" style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 72px' }}>
            <p
              style={{
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--accent-caramel)',
                fontWeight: 600,
                marginBottom: 28,
              }}
            >
              <span aria-hidden style={{ marginRight: 10, opacity: 0.7 }}>03 /</span>
              ДОКАЗ МАРШРУТУ
            </p>
            <h2
              className="dl-h2"
              style={{
                fontFamily: SERIF,
                fontWeight: 500,
                letterSpacing: '-0.022em',
                lineHeight: 1.05,
                fontSize: 'clamp(28px, 4vw, 52px)',
                color: 'var(--text-on-dark)',
                margin: '0 0 28px',
              }}
            >
              <span>Власна доставка.</span>
              <br />
              <em style={{ fontStyle: 'italic', color: 'var(--accent-caramel)', fontWeight: 500 }}>
                Без транзитних складів.
              </em>
            </h2>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.65,
                color: 'rgba(246,240,230,0.78)',
                maxWidth: 620,
                margin: '0 auto',
              }}
            >
              Тричі на тиждень партія їде напряму з нашого морозильника у вашу вітрину.
              Один водій. Один маршрут. Стабільна температура. Жодної випадковості.
            </p>
          </div>

          {/* CENTRAL SCENE — 3-col grid */}
          <div className="dl-grid">
            {/* LEFT — TELEMETRY */}
            <div className="dl-telemetry">
              <p className="dl-panel-title">
                <span aria-hidden style={{ marginRight: 6 }}>✦</span>
                ТЕЛЕМЕТРІЯ
              </p>

              {/* Indicator 1 — temp */}
              <div style={{ marginBottom: 32 }}>
                <p className="dl-ind-label">ТЕМПЕРАТУРА КУЗОВА</p>
                <p className="dl-ind-value">
                  <CountUp end={18} duration={1.2} prefix="−" suffix="°C" />
                </p>
                <p className="dl-ind-sub" style={{ fontStyle: 'italic' }}>
                  стабільно у дорозі
                </p>
                <div className="dl-bar">
                  <div className="dl-bar-fill" style={{ width: visible ? '92%' : '0%' }} />
                </div>
              </div>

              {/* Indicator 2 — runs/week */}
              <div style={{ marginBottom: 32 }}>
                <p className="dl-ind-label">РЕЙСИ НА ТИЖДЕНЬ</p>
                <p className="dl-ind-value dl-ind-value--xl">
                  <CountUp end={3} duration={1.2} />
                </p>
                <p
                  className="dl-ind-sub"
                  style={{
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    fontSize: 11,
                  }}
                >
                  пн · ср · пт
                </p>
              </div>

              {/* Indicator 3 — driver */}
              <div>
                <p className="dl-ind-label">ВОДІЙ</p>
                <p className="dl-ind-value dl-ind-value--md">
                  <CountUp end={5} duration={1.2} suffix=" років" />
                </p>
                <p className="dl-ind-sub" style={{ fontStyle: 'italic' }}>
                  один маршрут, одна людина
                </p>
              </div>
            </div>

            {/* CENTER — VEHICLE SCENE (Night Kitchen) */}
            <div className="dl-scene nk-scene">
              {/* Coordinate marks */}
              <span className="dl-coord dl-coord--t" aria-hidden>
                49.9935°N · 36.2304°E · ЦЕХ
              </span>
              <span className="dl-coord dl-coord--b" aria-hidden>
                RANGE: KHARKIV + 70KM
              </span>
              <span className="dl-coord dl-coord--l" aria-hidden>
                TEMP_CARGO_HOLD
              </span>
              <span className="dl-coord dl-coord--r" aria-hidden>
                ROUTE_ACTIVE
              </span>

              {/* Radar concentric circles */}
              <div className="dl-radar" aria-hidden>
                <span className="dl-radar-c1" />
                <span className="dl-radar-c2" />
                <span className="dl-radar-c3" />
              </div>

              {/* Route dashed rays */}
              <svg
                className="dl-rays"
                aria-hidden
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
              >
                <line x1="100" y1="35" x2="50" y2="50" stroke="rgba(184,129,75,0.20)" strokeWidth="0.15" strokeDasharray="0.6 1.2" vectorEffect="non-scaling-stroke" />
                <line x1="100" y1="50" x2="50" y2="50" stroke="rgba(184,129,75,0.20)" strokeWidth="0.15" strokeDasharray="0.6 1.2" vectorEffect="non-scaling-stroke" />
                <line x1="100" y1="65" x2="50" y2="50" stroke="rgba(184,129,75,0.20)" strokeWidth="0.15" strokeDasharray="0.6 1.2" vectorEffect="non-scaling-stroke" />
              </svg>

              {/* Truck */}
              <div className="dl-truck-wrap">
                <Image
                  src="/images/delivery/van.png"
                  alt="Доставка Mocco Desserts — фургон −18°C"
                  width={2752}
                  height={1536}
                  priority={false}
                  sizes="(min-width:1024px) 600px, 80vw"
                  className="dl-truck"
                />
                <div className="dl-truck-shadow" aria-hidden />
              </div>
            </div>

            {/* RIGHT — ROUTE TIMELINE */}
            <div className="dl-timeline">
              <p className="dl-panel-title">
                <span aria-hidden style={{ marginRight: 6 }}>✦</span>
                МАРШРУТ ДНЯ
              </p>

              <ol className="dl-route">
                <li className="dl-route-item" style={{ ['--delay' as never]: '0.4s' }}>
                  <span className="dl-route-marker" aria-hidden>
                    <span className="dl-route-marker-dot" />
                  </span>
                  <div className="dl-route-text">
                    <p className="dl-route-time">04:00</p>
                    <p className="dl-route-title">ЦЕХ · ВИПІЧКА</p>
                    <p className="dl-route-desc">
                      Заморожуємо одразу після випічки −18 °C
                    </p>
                  </div>
                </li>
                <li className="dl-route-item" style={{ ['--delay' as never]: '0.7s' }}>
                  <span className="dl-route-marker" aria-hidden />
                  <div className="dl-route-text">
                    <p className="dl-route-time">08:00</p>
                    <p className="dl-route-title">АВТО · ВИЇЗД</p>
                    <p className="dl-route-desc">
                      Партія їде напряму, без транзитних складів
                    </p>
                  </div>
                </li>
                <li className="dl-route-item dl-route-item--final" style={{ ['--delay' as never]: '1s' }}>
                  <span className="dl-route-marker dl-route-marker--final" aria-hidden />
                  <div className="dl-route-text">
                    <p className="dl-route-time">11:00</p>
                    <p className="dl-route-title">ВАША ВІТРИНА</p>
                    <p className="dl-route-desc">
                      Розморожуєте партію тоді, коли вона потрібна
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>

          {/* FOOTER STATS */}
          <div className="dl-footer">
            <p
              style={{
                fontFamily: MONO,
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-caramel)',
                fontWeight: 600,
                textAlign: 'center',
                marginBottom: 32,
              }}
            >
              <span aria-hidden style={{ marginRight: 6 }}>✦</span>
              З НАШОЇ БАЗИ
            </p>
            <div className="dl-stats-row">
              <div className="dl-stat">
                <p className="dl-stat-num">
                  <CountUp end={137} duration={1.2} />
                </p>
                <p className="dl-stat-cap">АДРЕС У МАРШРУТІ</p>
              </div>
              <div className="dl-stat">
                <p className="dl-stat-num">
                  <CountUp end={1642} duration={1.2} separator=" " />
                </p>
                <p className="dl-stat-cap">ДОСТАВОК ЗА РІК</p>
              </div>
              <div className="dl-stat">
                <p className="dl-stat-num">
                  <CountUp end={99.4} duration={1.2} decimals={1} suffix="%" />
                </p>
                <p className="dl-stat-cap">ВЧАСНО · ЗА 7 РОКІВ</p>
                <p className="nk-live-mini" aria-live="polite">
                  <span className="nk-live-dot" /> ОНОВЛЕНО ЩОЙНО
                </p>
              </div>
            </div>
            <p
              style={{
                fontFamily: SERIF,
                fontStyle: 'italic',
                fontSize: 15,
                color: 'rgba(246,240,230,0.55)',
                textAlign: 'center',
                marginTop: 40,
              }}
            >
              цей маршрут ми знаємо на пам&apos;ять
            </p>
          </div>
        </div>
      </section>

      {/* ── Inter-block divider: from night kitchen → morning light ── */}
      <div
        className="bg-cream section-divider flex items-center justify-center"
        aria-hidden
        style={{ height: 80 }}
      >
        <span
          style={{
            color: 'var(--accent-caramel)',
            opacity: 0.6,
            fontSize: 16,
            fontFamily: 'var(--font-display), Fraunces, Georgia, serif',
          }}
        >
          ✦
        </span>
      </div>

      {/* ── 8. Атлас Харкова — Morning Light watercolor island ── */}
      <MapAtlas />
    </>
  );
}
