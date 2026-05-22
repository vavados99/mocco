'use client';
import { useEffect, useState } from 'react';
import { Grain } from './Grain';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { CursorBlob } from '@/components/motion/CursorBlob';

export function DeferredOverlays() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let id: number;
    if (w.requestIdleCallback) {
      id = w.requestIdleCallback(() => setReady(true), { timeout: 1500 });
    } else {
      id = window.setTimeout(() => setReady(true), 1200);
    }
    return () => {
      if (w.requestIdleCallback && w.cancelIdleCallback) w.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);
  if (!ready) return null;
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <CursorBlob />
      <Grain />
    </>
  );
}
