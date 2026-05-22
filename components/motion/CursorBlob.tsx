'use client';
import { useEffect, useRef, useState } from 'react';

export function CursorBlob() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !isDesktop) return;
    setEnabled(true);
    let raf = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      // Check if cursor is over a dark-toned section
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      let cur: HTMLElement | null = el;
      let inDark = false;
      while (cur) {
        if (cur.dataset && cur.dataset.tone === 'dark') {
          inDark = true;
          break;
        }
        cur = cur.parentElement;
      }
      setVisible(inDark);
    };
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (ref.current) ref.current.style.transform = `translate(${x - 100}px, ${y - 100}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[55] w-[200px] h-[200px] rounded-full animate-cursor-blob mix-blend-soft-light"
      style={{
        background: 'radial-gradient(circle, rgba(212, 82, 30, 0.18) 0%, transparent 60%)',
        filter: 'blur(20px)',
        opacity: visible ? 1 : 0,
        transition: 'opacity 220ms ease-out',
      }}
    />
  );
}
