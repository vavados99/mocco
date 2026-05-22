export const ease = {
  glaze:  [0.22, 1, 0.36, 1] as const,
  pour:   [0.16, 1, 0.3, 1]  as const,
  settle: [0.34, 1, 0.64, 1] as const,
  cream:  [0.65, 0, 0.35, 1] as const,
  whip:   [0.83, 0, 0.17, 1] as const,
  snap:   [0.5, 0, 0.1, 1]   as const,
  melt:   [0.7, 0, 0.84, 0]  as const,
} as const;

export const dur = {
  instant:    0.08,
  micro:      0.18,
  ui:         0.32,
  narrativeSm: 0.6,
  narrative:   0.9,
  narrativeLg: 1.2,
  cinemaSm:   2.0,
  cinema:     3.0,
  cinemaLg:   4.0,
} as const;

export type EaseToken = keyof typeof ease;
export type DurToken  = keyof typeof dur;
