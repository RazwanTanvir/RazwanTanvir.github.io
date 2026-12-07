import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_CHARACTER_APPEARANCE,
  WARDROBE_OUTFITS,
  type CharacterAppearance,
  type WardrobeHatId,
  type WardrobeOutfitId,
} from '../data/characterProfile';
import type { CameraFocusId } from '../engine/cameraPresets';
import {
  ENTRANCE_START_WAYPOINT,
  computeWalkDurationMs,
  getEmoteForAction,
  getHeadphonesMode,
  getInitialCharacterAction,
  getWaypointForFocus,
  pickClockAwareIdleAction,
  resolveGazeFromHoverTitle,
  type CharacterAction,
  type CharacterFacing,
  type EmoteSymbol,
  type GazeDirection,
  type HeadphonesMode,
} from '../engine/characterStateMachine';
import type { LightingPhaseId } from '../engine/timePhases';

interface UseStudioCharacterOptions {
  activeFocus: CameraFocusId;
  phaseId: LightingPhaseId;
  hoverTitle: string | null;
  isReducedMotion: boolean;
}

export interface StudioCharacterController {
  appearance: CharacterAppearance;
  x: number;
  y: number;
  facing: CharacterFacing;
  action: CharacterAction;
  walkDurationMs: number;
  isSeated: boolean;
  isCarryingBox: boolean;
  isMugInHand: boolean;
  chairSlideOffset: number;
  headphonesMode: HeadphonesMode;
  gaze: GazeDirection;
  emote: EmoteSymbol;
  speechBubble: string | null;
  equippedOutfit: WardrobeOutfitId;
  equippedHat: WardrobeHatId;
  tryOnTick: number;
  triggerPetInteraction: () => void;
  tryOnOutfit: (outfitId: WardrobeOutfitId) => void;
  tryOnHat: (hatId: WardrobeHatId) => void;
  resetOutfit: () => void;
  waveHello: () => void;
}

const WELCOME_SPEECH = "Hi, I'm Razwan. Welcome to my workspace. Look around.";

export function useStudioCharacter({
  activeFocus,
  phaseId,
  hoverTitle,
  isReducedMotion,
}: UseStudioCharacterOptions): StudioCharacterController {
  const [action, setAction] = useState<CharacterAction>(() =>
    getInitialCharacterAction(isReducedMotion),
  );
  const [position, setPosition] = useState<{ x: number; y: number }>(() =>
    isReducedMotion
      ? { x: getWaypointForFocus('full').x, y: getWaypointForFocus('full').y }
      : { x: ENTRANCE_START_WAYPOINT.x, y: ENTRANCE_START_WAYPOINT.y },
  );
  const [facing, setFacing] = useState<CharacterFacing>(() =>
    isReducedMotion ? 'work' : 'left',
  );
  const [walkDurationMs, setWalkDurationMs] = useState<number>(0);
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  const [equippedOutfit, setEquippedOutfit] = useState<WardrobeOutfitId>('default');
  const [equippedHat, setEquippedHat] = useState<WardrobeHatId>('none');
  const [tryOnTick, setTryOnTick] = useState<number>(0);
  const [idleStep, setIdleStep] = useState<number>(0);

  const posRef = useRef(position);
  posRef.current = position;
  const hasCompletedEntranceRef = useRef(isReducedMotion);
  const locomotionTimerRef = useRef<number | null>(null);
  const speechTimerRef = useRef<number | null>(null);
  const petTimerRef = useRef<number | null>(null);

  const clearTimer = (ref: React.MutableRefObject<number | null>) => {
    if (ref.current !== null) {
      window.clearTimeout(ref.current);
      ref.current = null;
    }
  };

  const showTemporarySpeech = useCallback((text: string | null, durationMs = 4200) => {
    clearTimer(speechTimerRef);
    setSpeechBubble(text);
    if (text && durationMs > 0) {
      speechTimerRef.current = window.setTimeout(() => {
        setSpeechBubble((current) => (current === text ? null : current));
      }, durationMs);
    }
  }, []);

  // 1. Page-load entrance sequence: carry box from studio door -> settle into desk chair
  useEffect(() => {
    if (hasCompletedEntranceRef.current) return;

    const desk = getWaypointForFocus('full');
    const startFrame = window.requestAnimationFrame(() => {
      setWalkDurationMs(1550);
      setPosition({ x: desk.x, y: desk.y });
      setFacing('left');
    });

    const arriveTimer = window.setTimeout(() => {
      hasCompletedEntranceRef.current = true;
      setWalkDurationMs(0);
      setFacing('work');
      setAction('typing');
      showTemporarySpeech(WELCOME_SPEECH, 4600);
    }, 1620);

    return () => {
      window.cancelAnimationFrame(startFrame);
      window.clearTimeout(arriveTimer);
    };
  }, [showTemporarySpeech]);

  // 2. Zone locomotion whenever activeFocus changes
  useEffect(() => {
    // Allow immediate arrival if user clicks a zone during entrance
    if (!hasCompletedEntranceRef.current && activeFocus === 'full') return;
    hasCompletedEntranceRef.current = true;

    clearTimer(locomotionTimerRef);
    clearTimer(petTimerRef);

    const target = getWaypointForFocus(activeFocus);
    const currentX = posRef.current.x;
    const duration = computeWalkDurationMs(currentX, target.x, isReducedMotion);

    if (duration > 0) {
      setAction('walking');
      setFacing(target.x < currentX ? 'left' : 'right');
      setWalkDurationMs(duration);
      setPosition({ x: target.x, y: target.y });

      locomotionTimerRef.current = window.setTimeout(() => {
        setWalkDurationMs(0);
        setFacing(target.facing);
        setAction(activeFocus === 'full' ? 'typing' : 'presenting');
        if (target.speech) {
          showTemporarySpeech(target.speech, activeFocus === 'contact' ? 0 : 4200);
        } else {
          showTemporarySpeech(null);
        }
      }, duration);
    } else {
      setWalkDurationMs(0);
      setPosition({ x: target.x, y: target.y });
      setFacing(target.facing);
      setAction(activeFocus === 'full' ? 'typing' : 'presenting');
      if (target.speech) {
        showTemporarySpeech(target.speech, activeFocus === 'contact' ? 0 : 4200);
      } else if (activeFocus === 'full') {
        showTemporarySpeech(null);
      }
    }

    return () => clearTimer(locomotionTimerRef);
  }, [activeFocus, isReducedMotion, showTemporarySpeech]);

  // 3. Clock-aware seated idle loop while at Desk in full room view
  useEffect(() => {
    if (isReducedMotion || activeFocus !== 'full') return;
    if (
      action === 'entering' ||
      action === 'walking' ||
      action === 'petting' ||
      action === 'try-on'
    ) {
      return;
    }

    const cycleMs = action === 'coffee-sip' ? 3200 : action === 'stretching' ? 3000 : 5400;
    const timer = window.setTimeout(() => {
      const nextStep = idleStep + 1;
      setIdleStep(nextStep);
      setFacing('work');
      setAction(pickClockAwareIdleAction(phaseId, nextStep));
    }, cycleMs);

    return () => window.clearTimeout(timer);
  }, [action, activeFocus, idleStep, isReducedMotion, phaseId]);

  // 4. Extended 45-second idle wave nudge when visitor hasn't interacted
  useEffect(() => {
    if (isReducedMotion || activeFocus !== 'full') return;

    let idleTimer: number | null = null;
    const armTimer = () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setFacing('front');
        setAction('extended-wave');
        showTemporarySpeech('Still exploring? Try dragging the wall clock!', 5000);
      }, 45_000);
    };

    const onActivity = () => {
      armTimer();
    };

    armTimer();
    window.addEventListener('pointerdown', onActivity, { passive: true });
    window.addEventListener('keydown', onActivity, { passive: true });
    return () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      window.removeEventListener('pointerdown', onActivity);
      window.removeEventListener('keydown', onActivity);
    };
  }, [activeFocus, isReducedMotion, showTemporarySpeech]);

  // 5. Pet Companion Interaction: walk over, crouch/pet, then return to desk if in full view
  const triggerPetInteraction = useCallback(() => {
    hasCompletedEntranceRef.current = true;
    clearTimer(locomotionTimerRef);
    clearTimer(petTimerRef);

    const petSpot = getWaypointForFocus('pet');
    const duration = computeWalkDurationMs(posRef.current.x, petSpot.x, isReducedMotion);

    const startPetting = () => {
      setWalkDurationMs(0);
      setFacing('right');
      setAction('petting');
      showTemporarySpeech('Good kitty!', 2000);

      petTimerRef.current = window.setTimeout(() => {
        if (activeFocus === 'full') {
          const home = getWaypointForFocus('full');
          const backDuration = computeWalkDurationMs(petSpot.x, home.x, isReducedMotion);
          if (backDuration > 0) {
            setAction('walking');
            setFacing('left');
            setWalkDurationMs(backDuration);
            setPosition({ x: home.x, y: home.y });
            locomotionTimerRef.current = window.setTimeout(() => {
              setWalkDurationMs(0);
              setFacing('work');
              setAction('typing');
            }, backDuration);
          } else {
            setPosition({ x: home.x, y: home.y });
            setFacing('work');
            setAction('typing');
          }
        } else {
          setAction('presenting');
        }
      }, 1750);
    };

    if (duration > 0) {
      setAction('walking');
      setFacing(petSpot.x < posRef.current.x ? 'left' : 'right');
      setWalkDurationMs(duration);
      setPosition({ x: petSpot.x, y: petSpot.y });
      locomotionTimerRef.current = window.setTimeout(startPetting, duration);
    } else {
      setPosition({ x: petSpot.x, y: petSpot.y });
      startPetting();
    }
  }, [activeFocus, isReducedMotion, showTemporarySpeech]);

  // 6. Wardrobe Outfit & Hat Try-On
  const tryOnOutfit = useCallback(
    (outfitId: WardrobeOutfitId) => {
      setEquippedOutfit(outfitId);
      setTryOnTick((t) => t + 1);
      setAction('try-on');
      const outfit = WARDROBE_OUTFITS[outfitId];
      showTemporarySpeech(`Trying on: ${outfit.label}!`, 2800);

      clearTimer(locomotionTimerRef);
      locomotionTimerRef.current = window.setTimeout(() => {
        setAction(activeFocus === 'full' ? 'typing' : 'presenting');
      }, 650);
    },
    [activeFocus, showTemporarySpeech],
  );

  const tryOnHat = useCallback(
    (hatId: WardrobeHatId) => {
      setEquippedHat((prev) => (prev === hatId ? 'none' : hatId));
      setTryOnTick((t) => t + 1);
      setAction('try-on');
      showTemporarySpeech(
        hatId === 'ms-cs-baylor' ? 'M.S. CS — Baylor University!' : 'Hat stowed away.',
        2800,
      );

      clearTimer(locomotionTimerRef);
      locomotionTimerRef.current = window.setTimeout(() => {
        setAction(activeFocus === 'full' ? 'typing' : 'presenting');
      }, 650);
    },
    [activeFocus, showTemporarySpeech],
  );

  const resetOutfit = useCallback(() => {
    setEquippedOutfit('default');
    setEquippedHat('none');
    setTryOnTick((t) => t + 1);
    showTemporarySpeech('Back to the comfy studio hoodie.', 2400);
  }, [showTemporarySpeech]);

  const waveHello = useCallback(() => {
    hasCompletedEntranceRef.current = true;
    setFacing('front');
    setAction('extended-wave');
    showTemporarySpeech("Hey there! Click any zone or drag the clock.", 3600);

    clearTimer(locomotionTimerRef);
    locomotionTimerRef.current = window.setTimeout(() => {
      if (activeFocus === 'full') {
        setFacing('work');
        setAction('typing');
      } else {
        setAction('presenting');
      }
    }, 3000);
  }, [activeFocus, showTemporarySpeech]);

  useEffect(() => {
    return () => {
      clearTimer(locomotionTimerRef);
      clearTimer(speechTimerRef);
      clearTimer(petTimerRef);
    };
  }, []);

  const isSeated =
    (activeFocus === 'full' || activeFocus === 'desk') &&
    action !== 'entering' &&
    action !== 'walking' &&
    action !== 'petting' &&
    Math.abs(position.x - getWaypointForFocus('full').x) < 10;

  const isCarryingBox = action === 'entering';
  const isMugInHand = isSeated && action === 'coffee-sip';
  const chairSlideOffset = isSeated ? 0 : 12;
  const headphonesMode: HeadphonesMode = getHeadphonesMode(phaseId);

  const gaze: GazeDirection = useMemo(() => {
    if (action === 'walking' || action === 'entering') return 'center';
    if (hoverTitle) return resolveGazeFromHoverTitle(hoverTitle);
    if (activeFocus === 'shelves') return 'up-left';
    if (activeFocus === 'wall') return 'up';
    if (activeFocus === 'wardrobe') return 'right';
    return 'center';
  }, [action, activeFocus, hoverTitle]);

  const emote: EmoteSymbol = useMemo(
    () => (speechBubble ? null : getEmoteForAction(action, phaseId)),
    [action, phaseId, speechBubble],
  );

  return {
    appearance: DEFAULT_CHARACTER_APPEARANCE,
    x: position.x,
    y: position.y,
    facing,
    action,
    walkDurationMs,
    isSeated,
    isCarryingBox,
    isMugInHand,
    chairSlideOffset,
    headphonesMode,
    gaze,
    emote,
    speechBubble,
    equippedOutfit,
    equippedHat,
    tryOnTick,
    triggerPetInteraction,
    tryOnOutfit,
    tryOnHat,
    resetOutfit,
    waveHello,
  };
}
