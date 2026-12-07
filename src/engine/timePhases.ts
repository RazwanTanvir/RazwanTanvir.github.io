export type LightingPhaseId = 'dawn' | 'morning' | 'midday' | 'golden' | 'dusk' | 'night';

export type RGB = readonly [number, number, number];
export type RGBA = readonly [number, number, number, number];

export interface LightingKeyframe {
  id: LightingPhaseId;
  label: string;
  shortLabel: string;
  anchorMinutes: number; // 0..1439
  presetMinutes: number; // Quick-select time for scrubber pill
  moodSummary: string;
  skyZenith: RGB;
  skyMid: RGB;
  skyHorizon: RGB;
  cloudColor: RGBA;
  ambientWash: RGBA;
  beamColor: RGB;
  beamOpacity: number;
  shadowColor: RGBA;
  shadowDx: number;
  shadowDy: number;
  shadowBlur: number;
  autoLampIntensity: number; // 0..1
  screenBounce: number; // 0..1
  starOpacity: number; // 0..1
  windowJambGlow: RGBA;
  dustMoteOpacity: number; // 0..1
}

/**
 * 6 carefully color-graded lighting phases anchored across the 24-hour cycle.
 * Ordered ascending by anchorMinutes (circular interpolation wraps night -> dawn).
 */
export const LIGHTING_KEYFRAMES: readonly LightingKeyframe[] = [
  {
    id: 'dawn',
    label: 'Dawn',
    shortLabel: 'Dawn',
    anchorMinutes: 360, // 06:00
    presetMinutes: 375, // 06:15
    moodSummary: 'Soft apricot sunrise, cool lavender shadows, fresh coffee steam.',
    skyZenith: [141, 164, 200],
    skyMid: [222, 182, 174],
    skyHorizon: [247, 198, 163],
    cloudColor: [255, 224, 198, 0.78],
    ambientWash: [247, 196, 158, 0.08],
    beamColor: [255, 212, 163],
    beamOpacity: 0.24,
    shadowColor: [77, 70, 99, 0.22],
    shadowDx: 16,
    shadowDy: 10,
    shadowBlur: 18,
    autoLampIntensity: 0.22,
    screenBounce: 0.12,
    starOpacity: 0.08,
    windowJambGlow: [255, 216, 174, 0.52],
    dustMoteOpacity: 0.55,
  },
  {
    id: 'morning',
    label: 'Morning',
    shortLabel: 'Morning',
    anchorMinutes: 570, // 09:30
    presetMinutes: 570, // 09:30
    moodSummary: 'Crisp pastel sky, angled daylight beams, bright clear studio.',
    skyZenith: [130, 196, 232],
    skyMid: [179, 222, 242],
    skyHorizon: [251, 245, 234],
    cloudColor: [255, 253, 248, 0.88],
    ambientWash: [255, 250, 242, 0.0],
    beamColor: [255, 247, 228],
    beamOpacity: 0.28,
    shadowColor: [64, 56, 52, 0.18],
    shadowDx: 10,
    shadowDy: 11,
    shadowBlur: 14,
    autoLampIntensity: 0,
    screenBounce: 0,
    starOpacity: 0,
    windowJambGlow: [255, 248, 230, 0.44],
    dustMoteOpacity: 0.75,
  },
  {
    id: 'midday',
    label: 'Midday',
    shortLabel: 'Midday',
    anchorMinutes: 810, // 13:30
    presetMinutes: 780, // 13:00
    moodSummary: 'High clear sun, true studio material colors, compact grounded shadows.',
    skyZenith: [104, 184, 228],
    skyMid: [152, 210, 240],
    skyHorizon: [215, 238, 248],
    cloudColor: [255, 255, 255, 0.92],
    ambientWash: [255, 255, 255, 0.0],
    beamColor: [255, 252, 240],
    beamOpacity: 0.2,
    shadowColor: [43, 37, 35, 0.16],
    shadowDx: 3,
    shadowDy: 12,
    shadowBlur: 12,
    autoLampIntensity: 0,
    screenBounce: 0,
    starOpacity: 0,
    windowJambGlow: [255, 253, 244, 0.35],
    dustMoteOpacity: 0.4,
  },
  {
    id: 'golden',
    label: 'Golden Hour',
    shortLabel: 'Golden',
    anchorMinutes: 1050, // 17:30
    presetMinutes: 1050, // 17:30
    moodSummary: 'Warm Texas coral-amber sunset, long sweeping honey sunbeams.',
    skyZenith: [123, 109, 158],
    skyMid: [232, 122, 93],
    skyHorizon: [247, 178, 103],
    cloudColor: [255, 194, 146, 0.82],
    ambientWash: [244, 155, 76, 0.15],
    beamColor: [255, 181, 90],
    beamOpacity: 0.38,
    shadowColor: [74, 46, 62, 0.26],
    shadowDx: 22,
    shadowDy: 10,
    shadowBlur: 20,
    autoLampIntensity: 0.35,
    screenBounce: 0.15,
    starOpacity: 0.05,
    windowJambGlow: [255, 186, 104, 0.68],
    dustMoteOpacity: 0.92,
  },
  {
    id: 'dusk',
    label: 'Blue Hour',
    shortLabel: 'Dusk',
    anchorMinutes: 1170, // 19:30
    presetMinutes: 1170, // 19:30
    moodSummary: 'Twilight cobalt sky, warm tungsten desk lamp illuminates the desk.',
    skyZenith: [36, 52, 94],
    skyMid: [66, 70, 114],
    skyHorizon: [130, 76, 107],
    cloudColor: [92, 82, 118, 0.5],
    ambientWash: [36, 48, 86, 0.32],
    beamColor: [98, 132, 196],
    beamOpacity: 0.14,
    shadowColor: [22, 28, 52, 0.32],
    shadowDx: -8,
    shadowDy: 10,
    shadowBlur: 22,
    autoLampIntensity: 0.92,
    screenBounce: 0.62,
    starOpacity: 0.58,
    windowJambGlow: [110, 140, 206, 0.34],
    dustMoteOpacity: 0.12,
  },
  {
    id: 'night',
    label: 'Late Night',
    shortLabel: 'Night',
    anchorMinutes: 1380, // 23:00
    presetMinutes: 1410, // 23:30
    moodSummary: 'Starry indigo sky, crescent moon, focused warm lamp halo & lo-fi glow.',
    skyZenith: [16, 24, 48],
    skyMid: [24, 36, 68],
    skyHorizon: [36, 52, 92],
    cloudColor: [44, 62, 104, 0.35],
    ambientWash: [15, 22, 44, 0.5],
    beamColor: [167, 196, 242],
    beamOpacity: 0.11,
    shadowColor: [10, 14, 28, 0.4],
    shadowDx: -10,
    shadowDy: 12,
    shadowBlur: 24,
    autoLampIntensity: 1.0,
    screenBounce: 0.88,
    starOpacity: 1.0,
    windowJambGlow: [148, 178, 232, 0.25],
    dustMoteOpacity: 0.05,
  },
] as const;

export const PHASE_BY_ID: Record<LightingPhaseId, LightingKeyframe> = Object.fromEntries(
  LIGHTING_KEYFRAMES.map((kf) => [kf.id, kf]),
) as Record<LightingPhaseId, LightingKeyframe>;
