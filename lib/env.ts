export function isLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  // @ts-expect-error connection is non-standard
  const conn = navigator.connection;
  const cores = navigator.hardwareConcurrency ?? 8;
  if (cores < 4) return true;
  if (conn?.saveData) return true;
  if (conn?.effectiveType && /^(slow-2g|2g|3g)$/.test(conn.effectiveType)) return true;
  return false;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
