import { describe, expect, it } from 'vitest';
import {
  computeCelestialGeometry,
  computeClockAngles,
  computeLightingState,
  getMinutesInTimezone,
  getPhaseIdForMinutes,
  normalizeMinutes,
} from './lightingEngine';

describe('lightingEngine', () => {
  it('normalizes minutes cleanly into [0, 1440)', () => {
    expect(normalizeMinutes(0)).toBe(0);
    expect(normalizeMinutes(1440)).toBe(0);
    expect(normalizeMinutes(-30)).toBe(1410);
    expect(normalizeMinutes(1500)).toBe(60);
  });

  it('maps all 6 clock ranges to the expected lighting phase IDs', () => {
    expect(getPhaseIdForMinutes(375)).toBe('dawn'); // 06:15
    expect(getPhaseIdForMinutes(570)).toBe('morning'); // 09:30
    expect(getPhaseIdForMinutes(780)).toBe('midday'); // 13:00
    expect(getPhaseIdForMinutes(1050)).toBe('golden'); // 17:30
    expect(getPhaseIdForMinutes(1170)).toBe('dusk'); // 19:30
    expect(getPhaseIdForMinutes(1380)).toBe('night'); // 23:00
    expect(getPhaseIdForMinutes(120)).toBe('night'); // 02:00
  });

  it('interpolates seamlessly across midnight without discontinuities', () => {
    const beforeMidnight = computeLightingState(1439);
    const atMidnight = computeLightingState(0);

    expect(beforeMidnight.phaseId).toBe('night');
    expect(atMidnight.phaseId).toBe('night');
    expect(Math.abs(beforeMidnight.starOpacity - atMidnight.starOpacity)).toBeLessThan(0.02);
    expect(Math.abs(beforeMidnight.autoLampIntensity - atMidnight.autoLampIntensity)).toBeLessThan(
      0.02,
    );
  });

  it('automatically turns desk lamp ON at dusk/night and OFF at midday, respecting manual overrides', () => {
    const middayAuto = computeLightingState(780, null);
    expect(middayAuto.isLampOn).toBe(false);
    expect(middayAuto.effectiveLampIntensity).toBe(0);

    const middayForcedOn = computeLightingState(780, true);
    expect(middayForcedOn.isLampOn).toBe(true);
    expect(middayForcedOn.effectiveLampIntensity).toBe(1);

    const nightAuto = computeLightingState(1380, null);
    expect(nightAuto.isLampOn).toBe(true);
    expect(nightAuto.effectiveLampIntensity).toBeGreaterThan(0.9);

    const nightForcedOff = computeLightingState(1380, false);
    expect(nightForcedOff.isLampOn).toBe(false);
    expect(nightForcedOff.effectiveLampIntensity).toBe(0);
  });

  it('computes accurate sun/moon arcs and longer golden-hour light shafts than midday', () => {
    const midday = computeCelestialGeometry(750); // 12:30
    const golden = computeCelestialGeometry(1050); // 17:30
    const midnight = computeCelestialGeometry(0); // 00:00

    expect(midday.sun.visible).toBe(true);
    expect(midday.sun.opacity).toBe(1);
    expect(midday.moon.visible).toBe(false);
    expect(midday.sun.y).toBeLessThan(200);

    expect(golden.sun.visible).toBe(true);
    expect(golden.beamHorizontalReach).toBeGreaterThan(midday.beamHorizontalReach);

    expect(midnight.sun.visible).toBe(false);
    expect(midnight.moon.visible).toBe(true);
    expect(midnight.moon.opacity).toBe(1);
  });

  it('calculates exact analog wall clock hand rotations', () => {
    const midnight = computeClockAngles(0);
    expect(midnight.formatted12h).toBe('12:00 AM');
    expect(midnight.hourDeg).toBe(0);
    expect(midnight.minuteDeg).toBe(0);

    const threeAm = computeClockAngles(180);
    expect(threeAm.formatted12h).toBe('3:00 AM');
    expect(threeAm.hourDeg).toBe(90);
    expect(threeAm.minuteDeg).toBe(0);

    const threeThirtyPm = computeClockAngles(15 * 60 + 30);
    expect(threeThirtyPm.formatted12h).toBe('3:30 PM');
    expect(threeThirtyPm.hourDeg).toBe(105);
    expect(threeThirtyPm.minuteDeg).toBe(180);
  });

  it('reads valid Texas timezone minutes from a Date instance', () => {
    const sample = new Date('2026-12-07T18:30:00Z'); // 12:30 PM CST
    const texasMinutes = getMinutesInTimezone(sample, 'America/Chicago');
    expect(texasMinutes).toBeCloseTo(12 * 60 + 30, 0);
  });
});
