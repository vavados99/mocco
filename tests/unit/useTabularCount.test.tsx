import { describe, it, expect } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useTabularCount } from '@/hooks/useTabularCount';

describe('useTabularCount', () => {
  it('starts at 0 and reaches target', async () => {
    const { result } = renderHook(() => useTabularCount(100, 100));
    expect(result.current).toBe(0);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 600));
    });
    await waitFor(() => expect(result.current).toBe(100), { timeout: 2000 });
  });

  it('handles target zero', () => {
    const { result } = renderHook(() => useTabularCount(0, 100));
    expect(result.current).toBe(0);
  });
});
