import { describe, it, expect } from 'vitest';
import { ease, dur } from '@/lib/ease';

describe('ease tokens', () => {
  it('exposes glaze, pour, cream cubic-bezier arrays', () => {
    expect(ease.glaze).toEqual([0.22, 1, 0.36, 1]);
    expect(ease.pour).toEqual([0.16, 1, 0.3, 1]);
    expect(ease.cream).toEqual([0.65, 0, 0.35, 1]);
  });
  it('exposes durations in seconds', () => {
    expect(dur.micro).toBe(0.18);
    expect(dur.ui).toBe(0.32);
    expect(dur.narrative).toBe(0.9);
  });
});
