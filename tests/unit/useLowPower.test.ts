import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useLowPower } from '@/hooks/useLowPower';

describe('useLowPower', () => {
  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  });

  it('returns false when device is capable', async () => {
    vi.stubGlobal('navigator', { hardwareConcurrency: 8, connection: { effectiveType: '4g', saveData: false } });
    const { result } = renderHook(() => useLowPower());
    await waitFor(() => expect(result.current).toBe(false));
  });

  it('returns true when hardwareConcurrency < 4', async () => {
    vi.stubGlobal('navigator', { hardwareConcurrency: 2, connection: { effectiveType: '4g', saveData: false } });
    const { result } = renderHook(() => useLowPower());
    await waitFor(() => expect(result.current).toBe(true));
  });

  it('returns true when connection saves data', async () => {
    vi.stubGlobal('navigator', { hardwareConcurrency: 8, connection: { effectiveType: '4g', saveData: true } });
    const { result } = renderHook(() => useLowPower());
    await waitFor(() => expect(result.current).toBe(true));
  });

  it('returns true on 3g connection', async () => {
    vi.stubGlobal('navigator', { hardwareConcurrency: 8, connection: { effectiveType: '3g', saveData: false } });
    const { result } = renderHook(() => useLowPower());
    await waitFor(() => expect(result.current).toBe(true));
  });

  it('returns true on slow-2g connection', async () => {
    vi.stubGlobal('navigator', { hardwareConcurrency: 8, connection: { effectiveType: 'slow-2g', saveData: false } });
    const { result } = renderHook(() => useLowPower());
    await waitFor(() => expect(result.current).toBe(true));
  });
});
