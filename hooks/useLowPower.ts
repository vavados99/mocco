'use client';
import { useEffect, useState } from 'react';
import { isLowPowerDevice } from '@/lib/env';

export function useLowPower() {
  const [low, setLow] = useState(false);
  useEffect(() => { setLow(isLowPowerDevice()); }, []);
  return low;
}
