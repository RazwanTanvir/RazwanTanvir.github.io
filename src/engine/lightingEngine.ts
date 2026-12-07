import {
  LIGHTING_KEYFRAMES,
  type LightingKeyframe,
  type LightingPhaseId,
  type RGB,
  type RGBA,
} from './timePhases';

export const MINUTES_PER_DAY = 1440;

export interface Point2D {
  x: number;
  y: number;
}

export interface CelestialGeometry {
  sun: {
    x: number;
    y: number;
    opacity: number;
    visible: boolean;
    progress: number; // 0..1 across daylight arc
  };
  moon: {
    x: number;
    y: number;
    opacity: number;
    visible: boolean;
    progress: number; // 0..1 across night arc
  };
  /** SVG polygon points projecting light from the window (290..540, 120..410) into the room */
  shaftPolygon: string;
  /** Projected bright patch falling onto the desk/floor plane */
  floorPatchPolygon: string;
  /** Horizontal light projection offset used to align mullion shadow lines */
  beamHorizontalReach: number;
}

export interface ClockAngles {
  hourDeg: number;
  minuteDeg: number;
  hours24: number;
  hours12: number;
  minutesPart: number;
  period: 'AM' | 'PM';
  formatted12h: string;
  formatted24h: string;
}

export interface StudioLightingState {
  minutes: number;
  phaseId: LightingPhaseId;
  phaseLabel: string;
  moodSummary: string;
  skyZenith: string;
  skyMid: string;
  skyHorizon: string;
  cloudColor: string;
  ambientWash: string;
  beamColor: string;
  beamOpacity: number;
  shadowColor: string;
  shadowDx: number;
  shadowDy: number;
  shadowBlur: number;
  autoLampIntensity: number;
  effectiveLampIntensity: number;
  isLampOn: boolean;
  screenBounce: number;
  starOpacity: number;
  windowJambGlow: string;
  dustMoteOpacity: number;
  isNightMood: boolean;
  cssVariables: Record<string, string>;
}

export function normalizeMinutes(minutes: number): number {
  const mod = minutes % MINUTES_PER_DAY;
  return mod < 0 ? mod + MINUTES_PER_DAY : mod;
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function lerpRgba(a: RGBA, b: RGBA, t: number): RGBA {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
    Number(lerp(a[3], b[3], t).toFixed(3)),
  ];
}

function toRgbCss(c: RGB): string {
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

function toRgbaCss(c: RGBA): string {
  return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${c[3]})`;
}

/**
 * Returns surrounding keyframes (prev, next) and linear progress t in [0, 1]
 * wrapping seamlessly around midnight (1439 -> 0).
 */
function findKeyframeSegment(minutes: number): {
  prev: LightingKeyframe;
  next: LightingKeyframe;
  t: number;
} {
  const m = normalizeMinutes(minutes);
  const frames = LIGHTING_KEYFRAMES;

  for (let i = 0; i < frames.length; i++) {
    const curr = frames[i];
    const next = frames[(i + 1) % frames.length];

    if (i < frames.length - 1) {
      if (m >= curr.anchorMinutes && m < next.anchorMinutes) {
        const span = next.anchorMinutes - curr.anchorMinutes;
        return { prev: curr, next, t: (m - curr.anchorMinutes) / span };
      }
    } else {
      // Wrap segment: last frame (night @ 1380) -> first frame (dawn @ 360)
      const span = MINUTES_PER_DAY - curr.anchorMinutes + next.anchorMinutes;
      const offset = m >= curr.anchorMinutes ? m - curr.anchorMinutes : MINUTES_PER_DAY - curr.anchorMinutes + m;
      return { prev: curr, next, t: offset / span };
    }
  }

  return { prev: frames[0], next: frames[1], t: 0 };
}

/**
 * Determines the human-readable active lighting phase label matching the blueprint clock ranges.
 */
export function getPhaseIdForMinutes(minutes: number): LightingPhaseId {
  const m = normalizeMinutes(minutes);
  if (m >= 330 && m < 480) return 'dawn'; // 05:30 – 07:59
  if (m >= 480 && m < 690) return 'morning'; // 08:00 – 11:29
  if (m >= 690 && m < 960) return 'midday'; // 11:30 – 15:59
  if (m >= 960 && m < 1126) return 'golden'; // 16:00 – 18:45
  if (m >= 1126 && m < 1246) return 'dusk'; // 18:46 – 20:45
  return 'night'; // 20:46 – 05:29
}

/**
 * Computes smoothly interpolated color-theory & lighting variables for any minute in [0, 1439].
 */
export function computeLightingState(
  rawMinutes: number,
  manualLampOverride: boolean | null = null,
): StudioLightingState {
  const minutes = normalizeMinutes(rawMinutes);
  const { prev, next, t: rawT } = findKeyframeSegment(minutes);
  const t = smoothstep(rawT);

  const phaseId = getPhaseIdForMinutes(minutes);
  const activePhaseMeta = LIGHTING_KEYFRAMES.find((f) => f.id === phaseId) ?? prev;

  const skyZenith = toRgbCss(lerpRgb(prev.skyZenith, next.skyZenith, t));
  const skyMid = toRgbCss(lerpRgb(prev.skyMid, next.skyMid, t));
  const skyHorizon = toRgbCss(lerpRgb(prev.skyHorizon, next.skyHorizon, t));
  const cloudColor = toRgbaCss(lerpRgba(prev.cloudColor, next.cloudColor, t));
  const ambientWash = toRgbaCss(lerpRgba(prev.ambientWash, next.ambientWash, t));
  const beamColor = toRgbCss(lerpRgb(prev.beamColor, next.beamColor, t));
  const beamOpacity = Number(lerp(prev.beamOpacity, next.beamOpacity, t).toFixed(3));
  const shadowColor = toRgbaCss(lerpRgba(prev.shadowColor, next.shadowColor, t));
  const shadowDx = Number(lerp(prev.shadowDx, next.shadowDx, t).toFixed(1));
  const shadowDy = Number(lerp(prev.shadowDy, next.shadowDy, t).toFixed(1));
  const shadowBlur = Number(lerp(prev.shadowBlur, next.shadowBlur, t).toFixed(1));
  const autoLampIntensity = Number(lerp(prev.autoLampIntensity, next.autoLampIntensity, t).toFixed(3));
  const screenBounce = Number(lerp(prev.screenBounce, next.screenBounce, t).toFixed(3));
  const starOpacity = Number(lerp(prev.starOpacity, next.starOpacity, t).toFixed(3));
  const windowJambGlow = toRgbaCss(lerpRgba(prev.windowJambGlow, next.windowJambGlow, t));
  const dustMoteOpacity = Number(lerp(prev.dustMoteOpacity, next.dustMoteOpacity, t).toFixed(3));

  const effectiveLampIntensity =
    manualLampOverride === true ? 1 : manualLampOverride === false ? 0 : autoLampIntensity;
  const isLampOn = effectiveLampIntensity >= 0.3;
  const isNightMood = phaseId === 'dusk' || phaseId === 'night';

  const cssVariables: Record<string, string> = {
    '--sky-zenith': skyZenith,
    '--sky-mid': skyMid,
    '--sky-horizon': skyHorizon,
    '--ambient-wash': ambientWash,
    '--beam-color': beamColor,
    '--beam-opacity': String(beamOpacity),
    '--shadow-dx': `${shadowDx}px`,
    '--shadow-dy': `${shadowDy}px`,
    '--shadow-blur': `${shadowBlur}px`,
    '--shadow-color': shadowColor,
    '--lamp-intensity': String(effectiveLampIntensity),
    '--screen-bounce': String(screenBounce),
    '--star-opacity': String(starOpacity),
    '--window-jamb-glow': windowJambGlow,
  };

  return {
    minutes,
    phaseId,
    phaseLabel: activePhaseMeta.label,
    moodSummary: activePhaseMeta.moodSummary,
    skyZenith,
    skyMid,
    skyHorizon,
    cloudColor,
    ambientWash,
    beamColor,
    beamOpacity,
    shadowColor,
    shadowDx,
    shadowDy,
    shadowBlur,
    autoLampIntensity,
    effectiveLampIntensity,
    isLampOn,
    screenBounce,
    starOpacity,
    windowJambGlow,
    dustMoteOpacity,
    isNightMood,
    cssVariables,
  };
}

/**
 * Computes exact sun/moon positions inside the Window bounds (x: 290..540, y: 120..410)
 * and the volumetric directional window light-shaft polygon projecting into the room.
 */
export function computeCelestialGeometry(rawMinutes: number): CelestialGeometry {
  const m = normalizeMinutes(rawMinutes);

  // Sun daylight window: 05:30 (330) -> 19:15 (1155)
  const SUN_RISE = 330;
  const SUN_SET = 1155;
  const sunVisible = m >= SUN_RISE && m <= SUN_SET;
  const sunProgress = sunVisible ? clamp01((m - SUN_RISE) / (SUN_SET - SUN_RISE)) : 0;
  const sunX = Number((312 + sunProgress * 206).toFixed(1));
  const sunY = Number((392 - Math.sin(Math.PI * sunProgress) * 238).toFixed(1));
  const sunFadeIn = smoothstep((m - SUN_RISE) / 45);
  const sunFadeOut = smoothstep((SUN_SET - m) / 50);
  const sunOpacity = sunVisible ? Number(Math.min(sunFadeIn, sunFadeOut).toFixed(3)) : 0;

  // Moon night window: 19:00 (1140) -> 05:45 (345) wrapping midnight
  const MOON_RISE = 1140;
  const MOON_SET = 345;
  const MOON_SPAN = MINUTES_PER_DAY - MOON_RISE + MOON_SET; // 645 mins
  const moonVisible = m >= MOON_RISE || m <= MOON_SET;
  const moonOffset = m >= MOON_RISE ? m - MOON_RISE : MINUTES_PER_DAY - MOON_RISE + m;
  const moonProgress = moonVisible ? clamp01(moonOffset / MOON_SPAN) : 0;
  const moonX = Number((320 + moonProgress * 190).toFixed(1));
  const moonY = Number((332 - Math.sin(Math.PI * moonProgress) * 165).toFixed(1));
  const moonFadeIn = smoothstep(moonOffset / 55);
  const moonFadeOut = smoothstep((MOON_SPAN - moonOffset) / 55);
  const moonOpacity = moonVisible ? Number(Math.min(moonFadeIn, moonFadeOut).toFixed(3)) : 0;

  // Compute directional light shaft reach across the room:
  // Long dramatic sweep at dawn & golden hour, compact steep drop near midday, gentle glow at night.
  let reach = 210;
  if (sunVisible) {
    // Low sun near edges -> long horizontal throw; high midday sun -> tight throw
    const elevation = Math.sin(Math.PI * sunProgress); // 0 at horizon, 1 at solar noon
    const dirBias = sunProgress < 0.5 ? 280 : 420;
    reach = Math.round(135 + (1 - elevation) * dirBias);
  } else {
    reach = Math.round(150 + Math.sin(Math.PI * moonProgress) * 65);
  }

  // Volumetric shaft anchored to window inner opening (296..534, 128..404)
  const floorLeftX = 296 + Math.round(reach * 0.55);
  const floorRightX = Math.min(1380, 534 + reach);
  const floorBottomY = 768;
  const floorTopY = 628;

  const shaftPolygon = [
    `296,404`,
    `296,128`,
    `534,128`,
    `${floorRightX},${floorTopY}`,
    `${floorRightX - 58},${floorBottomY}`,
    `${floorLeftX},${floorBottomY}`,
  ].join(' ');

  const floorPatchPolygon = [
    `${floorLeftX + 12},${floorTopY + 14}`,
    `${floorRightX - 10},${floorTopY + 14}`,
    `${floorRightX - 66},${floorBottomY - 6}`,
    `${floorLeftX - 24},${floorBottomY - 6}`,
  ].join(' ');

  return {
    sun: {
      x: sunX,
      y: sunY,
      opacity: sunOpacity,
      visible: sunVisible,
      progress: Number(sunProgress.toFixed(3)),
    },
    moon: {
      x: moonX,
      y: moonY,
      opacity: moonOpacity,
      visible: moonVisible,
      progress: Number(moonProgress.toFixed(3)),
    },
    shaftPolygon,
    floorPatchPolygon,
    beamHorizontalReach: reach,
  };
}

/**
 * Converts studio minutes (0..1439) to exact analog wall clock hand rotations and formatted labels.
 */
export function computeClockAngles(rawMinutes: number): ClockAngles {
  const m = normalizeMinutes(rawMinutes);
  const totalWholeMinutes = Math.floor(m);
  const hours24 = Math.floor(totalWholeMinutes / 60);
  const minutesPart = totalWholeMinutes % 60;
  const period: 'AM' | 'PM' = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  const hourDeg = Number((((m % 720) / 720) * 360).toFixed(2));
  const minuteDeg = Number((((m % 60) / 60) * 360).toFixed(2));

  const pad = (n: number) => String(n).padStart(2, '0');
  const formatted12h = `${hours12}:${pad(minutesPart)} ${period}`;
  const formatted24h = `${pad(hours24)}:${pad(minutesPart)}`;

  return {
    hourDeg,
    minuteDeg,
    hours24,
    hours12,
    minutesPart,
    period,
    formatted12h,
    formatted24h,
  };
}

/**
 * Reads current minutes-since-midnight in a specified IANA timezone (default: Texas America/Chicago).
 */
export function getMinutesInTimezone(date: Date = new Date(), timeZone?: string): number {
  if (!timeZone) {
    return date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60;
  }

  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).formatToParts(date);

    const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const hour = hourRaw === 24 ? 0 : hourRaw;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const second = Number(parts.find((p) => p.type === 'second')?.value ?? '0');
    return normalizeMinutes(hour * 60 + minute + second / 60);
  } catch {
    return date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60;
  }
}
