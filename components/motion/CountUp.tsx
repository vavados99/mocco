'use client';
import { useEffect, useRef, useState } from 'react';

interface Props {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  separator?: string;
  className?: string;
}

function formatValue(end: number, prefix: string, suffix: string, decimals: number, separator: string) {
  return prefix + end.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, separator) + suffix;
}

export function CountUp({ end, duration = 1.6, prefix = '', suffix = '', decimals = 0, separator = ' ', className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!ref.current || done) return;
    const el = ref.current;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.textContent = formatValue(end, prefix, suffix, decimals, separator);
      setDone(true);
      return;
    }
    let timer: ReturnType<typeof setTimeout> | null = null;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !done && !timer) {
          timer = setTimeout(() => {
            import('countup.js').then(({ CountUp: C }) => {
              // Reset textContent to 0 before starting so animation visible
              el.textContent = formatValue(0, prefix, suffix, decimals, separator);
              const cu = new C(el, end, { duration, decimalPlaces: decimals, separator, prefix, suffix });
              if (!cu.error) cu.start();
              else el.textContent = formatValue(end, prefix, suffix, decimals, separator);
              setDone(true);
              obs.disconnect();
            }).catch(() => {
              el.textContent = formatValue(end, prefix, suffix, decimals, separator);
              setDone(true);
            });
          }, 200);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
    obs.observe(el);
    return () => { obs.disconnect(); if (timer) clearTimeout(timer); };
  }, [end, duration, prefix, suffix, decimals, separator, done]);

  // Render real value as fallback — guarantees correct number visible even if
  // IntersectionObserver fails to fire (fast scroll past, hydration race, etc).
  // countup.js animation overrides textContent when triggered.
  return <span ref={ref} className={className}>{formatValue(end, prefix, suffix, decimals, separator)}</span>;
}
