'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode, ElementType } from 'react';

interface Props {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}

export function Reveal({ children, delay = 0, as: Tag = 'div', className }: Props) {
  const reduced = useReducedMotion();
  if (reduced) {
    const T = Tag as any;
    return <T className={className}>{children}</T>;
  }
  const M = (motion as any)[typeof Tag === 'string' ? Tag : 'div'] ?? motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1], delay }}
    >
      {children}
    </M>
  );
}
