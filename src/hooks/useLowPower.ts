import { useState } from 'react';

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

/** Conservative heuristic: only flags genuinely constrained devices. */
export function useLowPower(): boolean {
  const [low] = useState(() => {
    if (typeof navigator === 'undefined') return false;
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as NavigatorWithMemory).deviceMemory ?? 8;
    return memory <= 4 || cores <= 2;
  });
  return low;
}