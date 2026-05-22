'use client';

interface Props {
  value: string | number;
  speed?: number;
  className?: string;
}

/**
 * Typewriter — currently disabled per STOP rule (instant number swap).
 * Keeping the component shape so call sites continue to work.
 */
export function Typewriter({ value, className }: Props) {
  return <span className={className}>{String(value)}</span>;
}
