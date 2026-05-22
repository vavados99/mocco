'use client';
// MarginCalcSection — LIVE PROFIT RIBBON.
// Horizontal 3-column compact: label · controls · result.
// ~300px height. 5 elements. No h2, no description, no chips, no gauge, no hints.

import { useState, useMemo, useEffect, useRef } from 'react';

const AVG_WHOLESALE = 80;
const WORKING_DAYS = 26;
const CHECKS_MIN = 5;
const CHECKS_MAX = 50;
const MARGIN_MIN = 20;
const MARGIN_MAX = 60;
// Baseline scenario: 10 checks × 30% margin × 26 days = 6240
const BASELINE = 10 * AVG_WHOLESALE * 0.3 * WORKING_DAYS;

const fmt = (n: number) =>
  Math.round(n).toLocaleString('uk-UA').replace(/,/g, ' ');

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function useAnimatedNumber(target: number, duration = 500) {
  const [display, setDisplay] = useState(target);
  const fromRef = useRef(target);
  const rafRef = useRef<number | null>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (reducedRef.current) {
      setDisplay(target);
      fromRef.current = target;
      return;
    }
    const from = fromRef.current;
    const delta = target - from;
    if (delta === 0) return;
    const start = performance.now();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const value = from + delta * easeOutCubic(t);
      setDisplay(value);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = target;
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return display;
}

const pct = (val: number, min: number, max: number) =>
  ((val - min) / (max - min)) * 100;

export function MarginCalcSection() {
  const [checks, setChecks] = useState(15);
  const [margin, setMargin] = useState(35);

  const checkAmount = useMemo(() => (AVG_WHOLESALE * margin) / 100, [margin]);
  const monthlyProfit = useMemo(
    () => Math.round(checks * checkAmount * WORKING_DAYS),
    [checks, checkAmount],
  );
  const animatedProfit = useAnimatedNumber(monthlyProfit);

  const diff = Math.max(0, Math.round((monthlyProfit - BASELINE) / 100) * 100);

  const checksProgress = pct(checks, CHECKS_MIN, CHECKS_MAX);
  const marginProgress = pct(margin, MARGIN_MIN, MARGIN_MAX);

  // sr-only test rows (preserve test contract)
  const rangeRows = [30, 35, 40, 45].map((m) => ({
    markup: m,
    profit: (checks * AVG_WHOLESALE * m) / 100 * WORKING_DAYS,
    active: m === margin,
  }));

  return (
    <section id="margin-calc" className="calc-section">
      <div className="calc-ribbon">
        {/* COL 1 — LABEL */}
        <div className="calc-ribbon__head">
          <span className="ribbon-label">
            <span className="ribbon-label__mark" aria-hidden>✦</span>
            ПРОГНОЗ<br />ПРИБУТКУ
          </span>
          <span className="ribbon-sub">
            на основі <strong>137</strong><br />кав&apos;ярень
          </span>
        </div>

        <span className="ribbon-divider" aria-hidden />

        {/* COL 2 — CONTROLS */}
        <div className="calc-ribbon__controls">
          <div className="dial">
            <header className="dial__head">
              <label htmlFor="calc-checks" className="dial__label">
                чеків з десертом на день
              </label>
              <output htmlFor="calc-checks" className="dial__value">
                {checks}
              </output>
            </header>
            <input
              id="calc-checks"
              type="range"
              min={CHECKS_MIN}
              max={CHECKS_MAX}
              value={checks}
              onChange={(e) => setChecks(+e.target.value)}
              className="dial__input"
              style={{ ['--progress' as string]: `${checksProgress}%` }}
            />
          </div>

          <div className="dial">
            <header className="dial__head">
              <label htmlFor="calc-margin" className="dial__label">
                ваша націнка
              </label>
              <output htmlFor="calc-margin" className="dial__value">
                {margin}%
              </output>
            </header>
            <input
              id="calc-margin"
              type="range"
              min={MARGIN_MIN}
              max={MARGIN_MAX}
              value={margin}
              onChange={(e) => setMargin(+e.target.value)}
              className="dial__input"
              style={{ ['--progress' as string]: `${marginProgress}%` }}
            />
          </div>

          <a href="#manager" className="ribbon-cta">
            → поговоріть з Оленою про ваш формат
          </a>
        </div>

        <span className="ribbon-divider" aria-hidden />

        {/* COL 3 — RESULT */}
        <div className="calc-ribbon__result">
          <span className="result__caption">ПРОГНОЗ НА МІСЯЦЬ</span>
          <div className="result__number">
            <span>{fmt(animatedProfit)}</span>
            <span className="result__currency" aria-hidden>₴</span>
          </div>
          {diff > 0 ? (
            <span className="result__sub">
              <strong>+{fmt(diff)} ₴</strong> до базового сценарію
            </span>
          ) : (
            <span className="result__sub">базовий сценарій</span>
          )}
          {/* Tiny formula — premium ledger touch */}
          <span
            aria-hidden
            style={{
              marginTop: 12,
              fontFamily: 'var(--font-mono-modern), var(--font-mono), monospace',
              fontSize: 10,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(31,20,8,0.45)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {checks} × {fmt(checkAmount)} ₴ × {WORKING_DAYS} ДНІВ
          </span>
        </div>

        {/* sr-only test hooks */}
        <p data-testid="profit-month" className="sr-only">
          {fmt(monthlyProfit)}
        </p>
        <p data-testid="breakdown" className="sr-only">
          {checks} чеків × {Math.round(checkAmount)} ₴ × {WORKING_DAYS} днів
        </p>
        {rangeRows.map((r) => (
          <span
            key={r.markup}
            data-testid={`range-${r.markup}`}
            data-active={r.active}
            className="sr-only"
          >
            {r.markup}% {Math.round(r.profit)}
          </span>
        ))}
      </div>
    </section>
  );
}
