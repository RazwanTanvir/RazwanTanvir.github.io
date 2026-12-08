import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { WARDROBE_OUTFITS } from '../../data/characterProfile';
import { solveCharacterPose } from '../../engine/characterPoseSolver';
import { getGazeTransform } from '../../engine/characterStateMachine';
import type { StudioLightingState } from '../../engine/lightingEngine';
import type { StudioCharacterController } from '../../hooks/useStudioCharacter';
import {
  CharacterArticulatedArms,
  CharacterArticulatedLegs,
  CharacterHead,
  CharacterTorso,
} from './CharacterParts';
import { CharacterSpeechBubble } from './CharacterSpeechBubble';
import type { HoverHandler } from './types';

interface StudioCharacterProps {
  character: StudioCharacterController;
  lighting: StudioLightingState;
  isReducedMotion: boolean;
  onHover: HoverHandler;
}

const TORSO_SPRING = { type: 'spring' as const, stiffness: 200, damping: 22, mass: 0.9 };

/**
 * Layer 2 Hero — Soft-3D Persistent Articulated Spring-Physics Character Rig ("Studio Razwan"):
 * - Smooth 3D horizontal swivel turn (scaleX: 1 -> 0.14 -> 1) when turning from the 43" curved monitor
 * - Fluid motion/react spring interpolation on every joint (zero 1-frame snaps!)
 * - Clearly visible 3D slate-indigo denim seated & standing legs + glazed-terracotta sneakers
 */
export function StudioCharacter({
  character,
  lighting,
  isReducedMotion,
  onHover,
}: StudioCharacterProps) {
  const {
    appearance,
    x,
    y,
    facing,
    action,
    walkDurationMs,
    isSeated,
    headphonesMode,
    gaze,
    emote,
    speechBubble,
    equippedOutfit,
    equippedHat,
    tryOnTick,
  } = character;

  const targetBackView = facing === 'work';
  const [renderedBackView, setRenderedBackView] = useState<boolean>(targetBackView);
  const [turnScaleX, setTurnScaleX] = useState<number>(1);

  // Smooth 3D horizontal swivel transition whenever switching between back-facing monitor & front view
  useEffect(() => {
    if (targetBackView === renderedBackView) return;

    if (isReducedMotion) {
      setRenderedBackView(targetBackView);
      setTurnScaleX(1);
      return;
    }

    setTurnScaleX(0.14);
    const midpointTimer = window.setTimeout(() => {
      setRenderedBackView(targetBackView);
      setTurnScaleX(1);
    }, 140);

    return () => window.clearTimeout(midpointTimer);
  }, [isReducedMotion, renderedBackView, targetBackView]);

  const isWalking = action === 'walking' || action === 'entering';
  const gazeTransform = getGazeTransform(gaze);
  const pose = solveCharacterPose(action, facing);
  const armsBehindTorso = renderedBackView && (action === 'typing' || action === 'seated-idle');
  const outfitMeta = WARDROBE_OUTFITS[equippedOutfit];

  return (
    <motion.g
      id="studio-faceless-character"
      role="button"
      tabIndex={0}
      aria-label={`Studio character Razwan wearing ${outfitMeta.label}${equippedHat !== 'none' ? ' and graduation cap' : ''}. Click to say hi!`}
      className="studio-interactive"
      initial={false}
      animate={{ x, y }}
      transition={
        isReducedMotion
          ? { duration: 0 }
          : walkDurationMs > 0
            ? { duration: walkDurationMs / 1000, ease: [0.25, 0.08, 0.2, 1] }
            : { type: 'spring', stiffness: 180, damping: 24 }
      }
      onClick={(e) => {
        e.stopPropagation();
        character.waveHello();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          character.waveHello();
        }
      }}
      onMouseMove={(e) => {
        e.stopPropagation();
        onHover({
          title: 'Razwan (Studio Avatar)',
          subtitle: `Wearing ${outfitMeta.label} · Click anywhere & I will follow!`,
          badge: headphonesMode === 'on-ears' ? 'Lo-Fi Mode' : 'Working',
          clientX: e.clientX,
          clientY: e.clientY,
        });
      }}
      onMouseLeave={() => onHover(null)}
    >
      {/* Grounded Floor Shadow When Standing or Walking */}
      {!isSeated && (
        <motion.ellipse
          cx={lighting.shadowDx * 0.35}
          cy={88}
          rx="36"
          ry="10.5"
          fill="#221710"
          animate={isWalking ? { scaleX: [0.92, 1.06, 0.92], opacity: lighting.isNightMood ? 0.42 : 0.25 } : { scaleX: 1, opacity: lighting.isNightMood ? 0.38 : 0.22 }}
          transition={
            isWalking && !isReducedMotion
              ? { duration: 0.46, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.25 }
          }
        />
      )}

      {/* Smooth 3D Swivel Turn + Soft Walking Bounce Container */}
      <motion.g
        filter="url(#soft-shadow-sm)"
        style={{ transformOrigin: '0px 0px', transformBox: 'view-box' }}
        animate={{
          scaleX: turnScaleX,
          y: isWalking && !isReducedMotion ? [0, -5, 0] : pose.torsoOffsetY,
          rotate: pose.torsoLeanDeg,
        }}
        transition={
          isWalking && !isReducedMotion
            ? {
                y: { duration: 0.46, repeat: Infinity, ease: 'easeInOut' },
                scaleX: { duration: 0.16, ease: 'easeInOut' },
                rotate: TORSO_SPRING,
              }
            : isReducedMotion
              ? { duration: 0 }
              : {
                  scaleX: { type: 'spring', stiffness: 320, damping: 24 },
                  y: TORSO_SPRING,
                  rotate: TORSO_SPRING,
                }
        }
      >
        <CharacterArticulatedLegs
          isWalking={isWalking}
          isSeated={isSeated}
          showBackView={renderedBackView}
          isReducedMotion={isReducedMotion}
        />

        {armsBehindTorso && (
          <CharacterArticulatedArms
            appearance={appearance}
            equippedOutfit={equippedOutfit}
            pose={pose}
            isReducedMotion={isReducedMotion}
          />
        )}

        <CharacterTorso
          appearance={appearance}
          equippedOutfit={equippedOutfit}
          headphonesMode={headphonesMode}
          showBackView={renderedBackView}
        />

        {!armsBehindTorso && (
          <CharacterArticulatedArms
            appearance={appearance}
            equippedOutfit={equippedOutfit}
            pose={pose}
            isReducedMotion={isReducedMotion}
          />
        )}

        <CharacterHead
          appearance={appearance}
          gazeTransform={gazeTransform}
          headphonesMode={headphonesMode}
          equippedHat={equippedHat}
          showBackView={renderedBackView}
          isReducedMotion={isReducedMotion}
        />
      </motion.g>

      {/* Try-On Outfit Sparkle Puff Burst */}
      {tryOnTick > 0 && (
        <g key={tryOnTick} className="char-sparkle-burst" pointerEvents="none">
          <circle cx="-48" cy="-84" r="6" fill="url(#mat-gold-cylinder)" />
          <circle cx="52" cy="-94" r="7" fill="#FFFDF9" />
          <circle cx="-44" cy="-34" r="5" fill="url(#mat-teal-gloss)" />
          <circle cx="48" cy="-38" r="5.5" fill="url(#mat-terracotta-cyl)" />
          <path
            d="M0 -168 L4 -158 L14 -154 L4 -150 L0 -140 L-4 -150 L-14 -154 L-4 -158 Z"
            fill="url(#mat-gold-cylinder)"
          />
        </g>
      )}

      {/* Speech Bubble & Minimal Floating Emotes (Not mirrored during 3D turn!) */}
      <CharacterSpeechBubble
        text={speechBubble}
        emote={emote}
        characterX={x}
        hasHat={equippedHat !== 'none'}
      />
    </motion.g>
  );
}
