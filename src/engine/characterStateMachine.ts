import type { CameraFocusId } from './cameraPresets';
import type { LightingPhaseId } from './timePhases';

export type CharacterAction =
  | 'entering'
  | 'seated-idle'
  | 'typing'
  | 'coffee-sip'
  | 'thinking'
  | 'stretching'
  | 'extended-wave'
  | 'walking'
  | 'presenting'
  | 'petting'
  | 'try-on';

export type CharacterFacing = 'work' | 'front' | 'left' | 'right';

export type GazeDirection =
  | 'center'
  | 'left'
  | 'up-left'
  | 'up'
  | 'up-right'
  | 'right'
  | 'down-right';

export type HeadphonesMode = 'around-neck' | 'on-ears';

export type EmoteSymbol = 'code' | 'coffee' | 'idea' | 'music' | 'sparkle' | null;

export interface CharacterWaypoint {
  x: number;
  y: number;
  facing: CharacterFacing;
  speech?: string;
}

export interface GazeTransform {
  headRotateDeg: number;
  headShiftX: number;
  headShiftY: number;
  glassesShiftX: number;
  glassesShiftY: number;
}

export const ENTRANCE_START_WAYPOINT: CharacterWaypoint = {
  x: 1470,
  y: 696,
  facing: 'left',
};

export const ZONE_WAYPOINTS: Record<CameraFocusId | 'pet', CharacterWaypoint> = {
  full: {
    x: 800,
    y: 634,
    facing: 'work',
  },
  desk: {
    x: 800,
    y: 634,
    facing: 'front',
    speech: 'Pull up a chair — here is my story & workspace.',
  },
  shelves: {
    x: 386,
    y: 678,
    facing: 'left',
    speech: 'Pick any object on the shelves to inspect the build!',
  },
  wardrobe: {
    x: 1278,
    y: 686,
    facing: 'right',
    speech: 'Click any jacket or hat to let me try it on!',
  },
  wall: {
    x: 668,
    y: 656,
    facing: 'right',
    speech: 'Papers, awards, and a few favorite milestones.',
  },
  contact: {
    x: 1146,
    y: 682,
    facing: 'front',
    speech: "Let's build something together!",
  },
  pet: {
    x: 1126,
    y: 702,
    facing: 'right',
  },
};

export function getInitialCharacterAction(isReducedMotion: boolean): CharacterAction {
  return isReducedMotion ? 'seated-idle' : 'typing';
}

/**
 * Clamps any clicked SVG point inside the walkable studio floor/rug area
 * so click-to-follow movement stays physically grounded and smooth.
 */
export function clampFloorFollowTarget(svgX: number, svgY: number): { x: number; y: number } {
  const x = Math.round(Math.max(365, Math.min(1295, svgX)));
  // Keep vertical position grounded nicely on the foreground floor/rug plane
  const y = Math.round(Math.max(664, Math.min(718, svgY)));
  return { x, y };
}

export function getWaypointForFocus(target: CameraFocusId | 'pet'): CharacterWaypoint {
  return ZONE_WAYPOINTS[target];
}

export function getHeadphonesMode(phaseId: LightingPhaseId): HeadphonesMode {
  return phaseId === 'dusk' || phaseId === 'night' ? 'on-ears' : 'around-neck';
}

/**
 * Deterministic clock-aware idle cycle so the character feels genuinely alive across the day:
 * - Dawn / Morning: frequent coffee sips + brisk typing
 * - Midday: focused coding + lean-back thinking
 * - Golden Hour: coding + relaxing overhead stretch
 * - Dusk / Night: cozy lo-fi coding + thinking + late-night stretch
 */
const CLOCK_IDLE_PATTERNS: Record<
  LightingPhaseId,
  readonly ('typing' | 'coffee-sip' | 'thinking' | 'stretching')[]
> = {
  dawn: ['coffee-sip', 'typing', 'coffee-sip', 'stretching', 'typing'],
  morning: ['typing', 'coffee-sip', 'typing', 'thinking', 'coffee-sip'],
  midday: ['typing', 'thinking', 'typing', 'coffee-sip', 'typing'],
  golden: ['typing', 'stretching', 'thinking', 'typing', 'coffee-sip'],
  dusk: ['typing', 'thinking', 'stretching', 'typing'],
  night: ['typing', 'stretching', 'thinking', 'typing'],
};

export function pickClockAwareIdleAction(
  phaseId: LightingPhaseId,
  stepIndex: number,
): 'typing' | 'coffee-sip' | 'thinking' | 'stretching' {
  const pattern = CLOCK_IDLE_PATTERNS[phaseId];
  const idx = ((stepIndex % pattern.length) + pattern.length) % pattern.length;
  return pattern[idx];
}

export function getEmoteForAction(
  action: CharacterAction,
  phaseId: LightingPhaseId,
): EmoteSymbol {
  if (action === 'coffee-sip') return 'coffee';
  if (action === 'thinking') return 'idea';
  if (action === 'try-on') return 'sparkle';
  if (action === 'typing') {
    return phaseId === 'dusk' || phaseId === 'night' ? 'music' : 'code';
  }
  return null;
}

/**
 * Maps a hovered studio object's title/badge into a clean directional gaze target.
 */
export function resolveGazeFromHoverTitle(title: string | null | undefined): GazeDirection {
  if (!title) return 'center';
  const lower = title.toLowerCase();

  if (
    lower.includes('shelf') ||
    lower.includes('bookshelf') ||
    lower.includes('fhir') ||
    lower.includes('visa') ||
    lower.includes('tour map') ||
    lower.includes('inkposter') ||
    lower.includes('qubic') ||
    lower.includes('forktree')
  ) {
    return 'left';
  }
  if (lower.includes('window') || lower.includes('clock') || lower.includes('lamp')) {
    return 'up-left';
  }
  if (lower.includes('achievement') || lower.includes('wall')) {
    return 'up';
  }
  if (lower.includes('whiteboard') || lower.includes('calendar')) {
    return 'up-right';
  }
  if (lower.includes('wardrobe') || lower.includes('mailbox') || lower.includes('phone')) {
    return 'right';
  }
  if (lower.includes('companion') || lower.includes('pet')) {
    return 'down-right';
  }
  return 'center';
}

const GAZE_TRANSFORMS: Record<GazeDirection, GazeTransform> = {
  center: { headRotateDeg: 0, headShiftX: 0, headShiftY: 0, glassesShiftX: 0, glassesShiftY: 0 },
  left: { headRotateDeg: -9, headShiftX: -3.5, headShiftY: 0, glassesShiftX: -4.2, glassesShiftY: 0 },
  'up-left': { headRotateDeg: -7, headShiftX: -2.5, headShiftY: -2, glassesShiftX: -3.2, glassesShiftY: -2.5 },
  up: { headRotateDeg: 0, headShiftX: 0, headShiftY: -3, glassesShiftX: 0, glassesShiftY: -3.2 },
  'up-right': { headRotateDeg: 7, headShiftX: 2.5, headShiftY: -2, glassesShiftX: 3.2, glassesShiftY: -2.5 },
  right: { headRotateDeg: 9, headShiftX: 3.5, headShiftY: 0, glassesShiftX: 4.2, glassesShiftY: 0 },
  'down-right': { headRotateDeg: 6, headShiftX: 2.5, headShiftY: 2.2, glassesShiftX: 2.8, glassesShiftY: 2.5 },
};

export function getGazeTransform(gaze: GazeDirection): GazeTransform {
  return GAZE_TRANSFORMS[gaze];
}

/**
 * Computes smooth proportional walking duration (ms) across studio coordinates.
 */
export function computeWalkDurationMs(
  fromX: number,
  toX: number,
  isReducedMotion: boolean,
  fromY = 0,
  toY = 0,
): number {
  if (isReducedMotion) return 0;
  const dist = Math.hypot(toX - fromX, toY - fromY);
  if (dist < 14) return 0;
  return Math.round(Math.min(1250, Math.max(520, dist * 1.75)));
}
