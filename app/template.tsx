'use client';
import { motion } from 'framer-motion';

/**
 * Next.js template — re-mounts on every route change.
 * Adds a soft editorial fade-up transition (350ms) between pages.
 * Reduced-motion users: framer-motion respects prefers-reduced-motion
 * automatically when configured below.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      // framer-motion checks prefers-reduced-motion globally via MotionConfig,
      // but inline transitions still animate — keep distance small (8px)
      // and rely on globals.css blanket transition-duration override for
      // reduced-motion users (which collapses this to ~0ms).
    >
      {children}
    </motion.div>
  );
}
