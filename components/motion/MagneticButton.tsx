'use client';
import { useRef, ReactNode, MouseEvent } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Props {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function MagneticButton({ children, className, href, onClick, ariaLabel }: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy);
    if (dist < 80) {
      (ref.current as HTMLElement).style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
    } else {
      (ref.current as HTMLElement).style.transform = '';
    }
  };
  const handleLeave = () => {
    if (ref.current) (ref.current as HTMLElement).style.transform = '';
  };

  const common = {
    className,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    onClick,
    'aria-label': ariaLabel,
    style: { transition: 'transform 200ms cubic-bezier(.22,.61,.36,1)' },
  };

  if (href) {
    return <a ref={ref as any} href={href} {...common}>{children}</a>;
  }
  return <button ref={ref as any} type="button" {...common}>{children}</button>;
}
