import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  computeCelestialGeometry,
  computeClockAngles,
  computeLightingState,
  getMinutesInTimezone,
  normalizeMinutes,
  type CelestialGeometry,
  type ClockAngles,
  type StudioLightingState,
} from '../engine/lightingEngine';

export type ClockMode = 'live-texas' | 'live-visitor' | 'manual';

export const TEXAS_TIMEZONE = 'America/Chicago';

export interface StudioClockController {
  mode: ClockMode;
  minutes: number;
  timezoneLabel: string;
  angles: ClockAngles;
  lighting: StudioLightingState;
  celestial: CelestialGeometry;
  lampOverride: boolean | null;
  rainEnabled: boolean;
  setMode: (mode: Exclude<ClockMode, 'manual'>) => void;
  setManualMinutes: (minutes: number) => void;
  toggleLamp: () => void;
  resetLampAuto: () => void;
  toggleRain: () => void;
}

function readLiveMinutes(mode: Exclude<ClockMode, 'manual'>): number {
  return mode === 'live-texas'
    ? getMinutesInTimezone(new Date(), TEXAS_TIMEZONE)
    : getMinutesInTimezone(new Date());
}

/**
 * Single source of truth for room clock time, wall clock hand angles,
 * window sun/moon ephemeris, lighting CSS variables, and desk lamp state.
 * Defaults to Texas (America/Chicago) live time as requested.
 */
export function useStudioClock(defaultMode: Exclude<ClockMode, 'manual'> = 'live-texas'): StudioClockController {
  const [mode, setModeState] = useState<ClockMode>(defaultMode);
  const [minutes, setMinutes] = useState<number>(() => readLiveMinutes(defaultMode));
  const [lampOverride, setLampOverride] = useState<boolean | null>(null);
  const [rainEnabled, setRainEnabled] = useState<boolean>(false);

  useEffect(() => {
    if (mode === 'manual') return;

    const syncNow = () => {
      setMinutes(readLiveMinutes(mode));
    };

    syncNow();
    const intervalId = window.setInterval(syncNow, 15_000);
    return () => window.clearInterval(intervalId);
  }, [mode]);

  const setMode = useCallback((nextMode: Exclude<ClockMode, 'manual'>) => {
    setModeState(nextMode);
    setMinutes(readLiveMinutes(nextMode));
  }, []);

  const setManualMinutes = useCallback((nextMinutes: number) => {
    setModeState('manual');
    setMinutes(normalizeMinutes(nextMinutes));
  }, []);

  const lighting = useMemo(
    () => computeLightingState(minutes, lampOverride),
    [minutes, lampOverride],
  );

  const celestial = useMemo(() => computeCelestialGeometry(minutes), [minutes]);
  const angles = useMemo(() => computeClockAngles(minutes), [minutes]);

  const toggleLamp = useCallback(() => {
    setLampOverride((prev) => {
      if (prev === null) {
        return !lighting.isLampOn;
      }
      return !prev;
    });
  }, [lighting.isLampOn]);

  const resetLampAuto = useCallback(() => {
    setLampOverride(null);
  }, []);

  const toggleRain = useCallback(() => {
    setRainEnabled((prev) => !prev);
  }, []);

  const timezoneLabel =
    mode === 'live-texas'
      ? 'Texas (CT)'
      : mode === 'live-visitor'
        ? 'Your Local Time'
        : 'Time Travel (Manual)';

  return {
    mode,
    minutes,
    timezoneLabel,
    angles,
    lighting,
    celestial,
    lampOverride,
    rainEnabled,
    setMode,
    setManualMinutes,
    toggleLamp,
    resetLampAuto,
    toggleRain,
  };
}
