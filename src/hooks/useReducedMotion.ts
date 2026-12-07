import { useCallback, useEffect, useState } from 'react';

export type MotionPreference = 'system' | 'reduced' | 'full';

export function useReducedMotion() {
  const [preference, setPreference] = useState<MotionPreference>('system');
  const [systemPrefersReduced, setSystemPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setSystemPrefersReduced(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const isReducedMotion =
    preference === 'reduced' || (preference === 'system' && systemPrefersReduced);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-reduced-motion',
      preference === 'system' ? 'system' : isReducedMotion ? 'true' : 'false',
    );
  }, [preference, isReducedMotion]);

  const toggleReducedMotion = useCallback(() => {
    setPreference((prev) => {
      if (prev === 'system') return systemPrefersReduced ? 'full' : 'reduced';
      return prev === 'reduced' ? 'full' : 'reduced';
    });
  }, [systemPrefersReduced]);

  return {
    preference,
    isReducedMotion,
    toggleReducedMotion,
  };
}
