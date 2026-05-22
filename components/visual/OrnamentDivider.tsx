'use client';
import { useEffect, useRef, useState } from 'react';

interface Props {
  /** Inline style overrides (position, top/bottom, width, etc.) */
  style?: React.CSSProperties;
  className?: string;
  /** Optional center motif inside the divider (e.g. "✦") */
  motif?: string;
}

/**
 * Gold hairline divider that sweeps from center outward (scaleX 0→1)
 * the first time it enters viewport. Respects prefers-reduced-motion
 * (instantly visible, no animation). Single IntersectionObserver per node.
 */
export function OrnamentDivider({ style, className, motif }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (shown) return;
    const el = ref.current;
    if (!el) return;
    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -10% 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shown]);

  return (
    <span
      ref={ref}
      aria-hidden
      className={className}
      style={{
        display: 'block',
        position: 'absolute',
        height: 1,
        background:
          'linear-gradient(90deg, transparent, rgba(184,134,11,0.4) 30%, rgba(184,134,11,0.4) 70%, transparent)',
        transform: shown ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'center',
        transition: 'transform 1200ms cubic-bezier(0.22, 0.61, 0.36, 1)',
        ...style,
      }}
    >
      {motif && (
        <span
          aria-hidden
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) scale(${shown ? 1 : 0})`,
            transition: 'transform 600ms 700ms cubic-bezier(0.22, 0.61, 0.36, 1)',
            color: 'var(--gold)',
            fontSize: 10,
            background: 'var(--bg)',
            padding: '0 10px',
            lineHeight: 1,
          }}
        >
          {motif}
        </span>
      )}
    </span>
  );
}
