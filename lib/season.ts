// Season multiplier: high = warm season (May-Sep) +20% attach
export type Season = 'standard' | 'high';

export function seasonMultiplier(s: Season): number {
  return s === 'high' ? 1.2 : 1.0;
}

export function isHighSeason(date = new Date()): boolean {
  const m = date.getMonth(); // 0-based
  return m >= 4 && m <= 8; // May (4) — September (8)
}
