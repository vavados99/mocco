'use client';
// ProductionTicker v3 — Premium palette break ribbon.
// Two variants: 'mantra' (✦ jewel separator, default) and 'operational' (→ chain separator).
// Slow 60s scroll, pause on hover, reduced-motion safe.

import { useEffect, useState } from 'react';

type Variant = 'mantra' | 'operational';

interface Props {
  items: string[];
  variant?: Variant;
  ariaLabel?: string;
}

export function ProductionTicker({ items, variant = 'mantra', ariaLabel }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const start = () => { if (!cancelled) setReady(true); };
    const w = window as any;
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(start, { timeout: 1500 });
      return () => { cancelled = true; if (typeof w.cancelIdleCallback === 'function') w.cancelIdleCallback(id); };
    }
    const t = setTimeout(start, 1500);
    return () => { cancelled = true; clearTimeout(t); };
  }, []);

  if (!items?.length) return null;

  // CLS reserve
  if (!ready) {
    return (
      <div
        aria-hidden
        className={`tikker tikker--${variant}`}
        style={{ height: '3.5rem' }}
      />
    );
  }

  const doubled = [...items, ...items];
  const sep = variant === 'operational' ? '→' : '✦';

  return (
    <div
      aria-label={ariaLabel ?? (variant === 'operational' ? 'Виробничий ритм' : 'Бренд-мантра Mocco')}
      className={`tikker tikker--${variant}`}
      tabIndex={0}
    >
      <div className="tikker-track">
        {doubled.map((it, i) => (
          <span key={i} className="tikker-item">
            <span className="tikker-text">{it}</span>
            <span aria-hidden className="tikker-sep">{sep}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
