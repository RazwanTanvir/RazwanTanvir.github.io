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
  clampFloorFollowTarget,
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
  isFacingMonitor: boolean;
  isMugInHand: boolean;
  chairSlideOffset: number;
  headphonesMode: HeadphonesMode;
  gaze: GazeDirection;
  emote: EmoteSymbol;
  speechBubble: string | null;
  equippedOutfit: WardrobeOutfitId;
  equippedHat: WardrobeHatId;
  tryOnTick: number;
  followStudioPoint: (svgX: number, svgY: number) => void;
  triggerPetInteraction: () => void;
  tryOnOutfit: (outfitId: WardrobeOutfitId) => void;
  tryOnHat: (hatId: WardrobeHatId) => void;
  resetOutfit: () => void;
  waveHello: () => void;
}

const WELCOME_SPEECH = "Hi, I'm Razwan. Click anywhere & I'll turn around to show you!";
const TURN_PREP_MS = 280;

export function useStudioCharacter({
  activeFocus,
  phaseId,
  hoverTitle,
  isReducedMotion,
}: UseStudioCharacterOptions): StudioCharacterController {
  const deskHome = getWaypointForFocus('full');

  const [action, setAction] = useState<CharacterAction>(() =>
    getInitialCharacterAction(isReducedMotion),
  );
  const [position, setPosition] = useState<{ x: number; y: number }>({
    x: deskHome.x,
    y: deskHome.y,
  });
  const [facing, setFacing] = useState<CharacterFacing>('work');
  const [isSeated, setIsSeated] = useState<boolean>(true);
  const [walkDurationMs, setWalkDurationMs] = useState<number>(0);
  const [speechBubble, setSpeechBubble] = useState<string | null>(WELCOME_SPEECH);
  const [equippedOutfit, setEquippedOutfit] = useState<WardrobeOutfitId>('default');
  const [equippedHat, setEquippedHat] = useState<WardrobeHatId>('none');
  const [tryOnTick, setTryOnTick] = useState<number>(0);
  const [idleStep, setIdleStep] = useState<number>(0);

  const posRef = useRef(position);
  posRef.current = position;
  const facingRef = useRef(facing);
  facingRef.current = facing;
  const isSeatedRef = useRef(isSeated);
  isSeatedRef.current = isSeated;
  const isFirstMountRef = useRef(true);

  const turnTimerRef = useRef<number | null>(null);
  const locomotionTimerRef = useRef<number | null>(null);
  const speechTimerRef = useRef<number | null>(null);
  const petTimerRef = useRef<number | null>(null);

  const clearTimer = (ref: React.MutableRefObject<number | null>) => {
    if (ref.current !== null) {
      window.clearTimeout(ref.current);
      ref.current = null;
    }
  };

  const clearMotionTimers = useCallback(() => {
    clearTimer(turnTimerRef);
    clearTimer(locomotionTimerRef);
    clearTimer(petTimerRef);
  }, []);

  const showTemporarySpeech = useCallback((text: string | null, durationMs = 4200) => {
    clearTimer(speechTimerRef);
    setSpeechBubble(text);
    if (text && durationMs > 0) {
      speechTimerRef.current = window.setTimeout(() => {
        setSpeechBubble((current) => (current === text ? null : current));
      }, durationMs);
    }
  }, []);

  // Auto-fade initial welcome bubble after 4.6s
  useEffect(() => {
    speechTimerRef.current = window.setTimeout(() => {
      setSpeechBubble((curr) => (curr === WELCOME_SPEECH ? null : curr));
    }, 4600);
    return () => clearTimer(speechTimerRef);
  }, []);

  /**
   * Smooth 2-stage movement helper:
   * If currently facing the monitor ('work'), first turns smoothly toward the visitor ('front')
   * for a crisp beat (220ms) before standing and gliding to the target waypoint.
   */
  const moveSmoothlyTo = useCallback(
    (
      targetX: number,
      targetY: number,
      arrivalFacing: CharacterFacing,
      arrivalAction: CharacterAction,
      seatOnArrival: boolean,
      onArrived?: () => void,
    ) => {
      clearMotionTimers();

      const beginWalk = () => {
        const current = posRef.current;
        const duration = computeWalkDurationMs(
          current.x,
          targetX,
          isReducedMotion,
          current.y,
          targetY,
        );

        if (duration > 0) {
          setIsSeated(false);
          setAction('walking');
          setFacing(targetX < current.x ? 'left' : 'right');
          setWalkDurationMs(duration);
          setPosition({ x: targetX, y: targetY });

          locomotionTimerRef.current = window.setTimeout(() => {
            setWalkDurationMs(0);
            setIsSeated(seatOnArrival);
            setFacing(arrivalFacing);
            setAction(arrivalAction);
            onArrived?.();
          }, duration);
        } else {
          setWalkDurationMs(0);
          setIsSeated(seatOnArrival);
          setPosition({ x: targetX, y: targetY });
          setFacing(arrivalFacing);
          setAction(arrivalAction);
          onArrived?.();
        }
      };

      const needsTurnBackFirst =
        !isReducedMotion && isSeatedRef.current && facingRef.current === 'work' && !seatOnArrival;

      if (needsTurnBackFirst) {
        // Smooth swivel back toward visitor before standing up to follow!
        setFacing('front');
        setAction('seated-idle');
        turnTimerRef.current = window.setTimeout(beginWalk, TURN_PREP_MS);
      } else {
        beginWalk();
      }
    },
    [clearMotionTimers, isReducedMotion],
  );

  // 1. Zone locomotion whenever activeFocus changes
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }

    const target = getWaypointForFocus(activeFocus);
    const seatOnArrival = activeFocus === 'full' || activeFocus === 'desk';
    const arrivalAction: CharacterAction =
      activeFocus === 'full'
        ? isReducedMotion
          ? 'seated-idle'
          : 'typing'
        : 'presenting';

    moveSmoothlyTo(target.x, target.y, target.facing, arrivalAction, seatOnArrival, () => {
      if (target.speech) {
        showTemporarySpeech(target.speech, activeFocus === 'contact' ? 0 : 4000);
      } else if (activeFocus === 'full') {
        showTemporarySpeech(null);
      }
    });
  }, [activeFocus, isReducedMotion, moveSmoothlyTo, showTemporarySpeech]);

  // 2. Click-anywhere-in-room: character turns back from monitor & smoothly walks to follow!
  const followStudioPoint = useCallback(
    (svgX: number, svgY: number) => {
      const clamped = clampFloorFollowTarget(svgX, svgY);
      showTemporarySpeech(null);
      moveSmoothlyTo(clamped.x, clamped.y, 'front', 'presenting', false);
    },
    [moveSmoothlyTo, showTemporarySpeech],
  );

  // 3. Clock-aware seated idle loop while working at the 43" curved monitor
  useEffect(() => {
    if (isReducedMotion || activeFocus !== 'full' || !isSeated || facing !== 'work') return;
    if (action === 'walking' || action === 'petting' || action === 'try-on') return;

    const cycleMs = action === 'coffee-sip' ? 3200 : action === 'stretching' ? 3000 : 5400;
    const timer = window.setTimeout(() => {
      const nextStep = idleStep + 1;
      setIdleStep(nextStep);
      setAction(pickClockAwareIdleAction(phaseId, nextStep));
    }, cycleMs);

    return () => window.clearTimeout(timer);
  }, [action, activeFocus, facing, idleStep, isReducedMotion, isSeated, phaseId]);

  // 4. Extended 45-second idle wave nudge when visitor hasn't interacted
  useEffect(() => {
    if (isReducedMotion || activeFocus !== 'full') return;

    let idleTimer: number | null = null;
    const armTimer = () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setFacing('front');
        setAction('extended-wave');
        showTemporarySpeech('Still exploring? Click anywhere or drag the clock!', 5000);
      }, 45_000);
    };

    const onActivity = () => armTimer();
    armTimer();
    window.addEventListener('pointerdown', onActivity, { passive: true });
    window.addEventListener('keydown', onActivity, { passive: true });
    return () => {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      window.removeEventListener('pointerdown', onActivity);
      window.removeEventListener('keydown', onActivity);
    };
  }, [activeFocus, isReducedMotion, showTemporarySpeech]);

  // 5. Pet Companion Interaction: turn back, walk smoothly over to pet, then return cleanly
  const triggerPetInteraction = useCallback(() => {
    const petSpot = getWaypointForFocus('pet');
    moveSmoothlyTo(petSpot.x, petSpot.y, 'right', 'petting', false, () => {
      showTemporarySpeech('Good kitty!', 2000);
      petTimerRef.current = window.setTimeout(() => {
        if (activeFocus === 'full') {
          const home = getWaypointForFocus('full');
          moveSmoothlyTo(
            home.x,
            home.y,
            'work',
            isReducedMotion ? 'seated-idle' : 'typing',
            true,
          );
        } else {
          setFacing('front');
          setAction('presenting');
        }
      }, 1750);
    });
  }, [activeFocus, isReducedMotion, moveSmoothlyTo, showTemporarySpeech]);

  // 6. Wardrobe Outfit & Hat Try-On
  const tryOnOutfit = useCallback(
    (outfitId: WardrobeOutfitId) => {
      setEquippedOutfit(outfitId);
      setTryOnTick((t) => t + 1);
      setFacing('front');
      setAction('try-on');
      const outfit = WARDROBE_OUTFITS[outfitId];
      showTemporarySpeech(`Trying on: ${outfit.label}!`, 2800);

      clearTimer(locomotionTimerRef);
      locomotionTimerRef.current = window.setTimeout(() => {
        setAction(isSeatedRef.current ? 'seated-idle' : 'presenting');
      }, 650);
    },
    [showTemporarySpeech],
  );

  const tryOnHat = useCallback(
    (hatId: WardrobeHatId) => {
      setEquippedHat((prev) => (prev === hatId ? 'none' : hatId));
      setTryOnTick((t) => t + 1);
      setFacing('front');
      setAction('try-on');
      showTemporarySpeech(
        hatId === 'ms-cs-baylor' ? 'M.S. CS — Baylor University!' : 'Hat stowed away.',
        2800,
      );

      clearTimer(locomotionTimerRef);
      locomotionTimerRef.current = window.setTimeout(() => {
        setAction(isSeatedRef.current ? 'seated-idle' : 'presenting');
      }, 650);
    },
    [showTemporarySpeech],
  );

  const resetOutfit = useCallback(() => {
    setEquippedOutfit('default');
    setEquippedHat('none');
    setTryOnTick((t) => t + 1);
    showTemporarySpeech('Back to the comfy studio hoodie.', 2400);
  }, [showTemporarySpeech]);

  // Clicking directly on the character makes him smoothly swivel around & wave!
  const waveHello = useCallback(() => {
    clearMotionTimers();
    setFacing('front');
    setAction('extended-wave');
    showTemporarySpeech('Hey there! Click anywhere in the room and I will follow.', 3800);

    locomotionTimerRef.current = window.setTimeout(() => {
      if (activeFocus === 'full' && isSeatedRef.current) {
        setFacing('work');
        setAction(isReducedMotion ? 'seated-idle' : 'typing');
      } else {
        setAction('presenting');
      }
    }, 3400);
  }, [activeFocus, clearMotionTimers, isReducedMotion, showTemporarySpeech]);

  useEffect(() => {
    return () => {
      clearMotionTimers();
      clearTimer(speechTimerRef);
    };
  }, [clearMotionTimers]);

  const isFacingMonitor = isSeated && facing === 'work';
  const isMugInHand = isSeated && action === 'coffee-sip';
  const chairSlideOffset = isSeated ? 0 : 12;
  const headphonesMode: HeadphonesMode = getHeadphonesMode(phaseId);

  const gaze: GazeDirection = useMemo(() => {
    if (action === 'walking') return 'center';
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
    isFacingMonitor,
    isMugInHand,
    chairSlideOffset,
    headphonesMode,
    gaze,
    emote,
    speechBubble,
    equippedOutfit,
    equippedHat,
    tryOnTick,
    followStudioPoint,
    triggerPetInteraction,
    tryOnOutfit,
    tryOnHat,
    resetOutfit,
    waveHello,
  };
}
