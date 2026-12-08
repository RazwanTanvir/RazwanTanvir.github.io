import { motion } from 'motion/react';
import {
  WARDROBE_OUTFITS,
  type CharacterAppearance,
  type WardrobeHatId,
  type WardrobeOutfitId,
} from '../../data/characterProfile';
import type { CharacterPoseTargets } from '../../engine/characterPoseSolver';
import type {
  CharacterFacing,
  GazeTransform,
  HeadphonesMode,
} from '../../engine/characterStateMachine';

const JOINT_SPRING = { type: 'spring' as const, stiffness: 210, damping: 22, mass: 0.85 };
const LOCAL_PIVOT_STYLE = { transformOrigin: '0px 0px', transformBox: 'view-box' as const };

interface CharacterHeadProps {
  appearance: CharacterAppearance;
  gazeTransform: GazeTransform;
  headphonesMode: HeadphonesMode;
  equippedHat: WardrobeHatId;
  showBackView: boolean;
  isReducedMotion: boolean;
}

interface CharacterTorsoProps {
  appearance: CharacterAppearance;
  equippedOutfit: WardrobeOutfitId;
  headphonesMode: HeadphonesMode;
  showBackView: boolean;
}

interface CharacterArticulatedArmsProps {
  appearance: CharacterAppearance;
  equippedOutfit: WardrobeOutfitId;
  pose: CharacterPoseTargets;
  isReducedMotion: boolean;
}

interface CharacterArticulatedLegsProps {
  isWalking: boolean;
  isSeated: boolean;
  showBackView: boolean;
  isReducedMotion: boolean;
}

/**
 * Soft-3D Sculpted Faceless Head anchored cleanly at neck pivot (0, -96).
 * Uses hierarchical local (0, 0) coordinates so spring gaze rotations stay locked to the neck.
 */
export function CharacterHead({
  appearance,
  gazeTransform,
  headphonesMode,
  equippedHat,
  showBackView,
  isReducedMotion,
}: CharacterHeadProps) {
  const { skinShadow, hairStyle, hairColor, facialHair } = appearance;

  return (
    <g transform="translate(0, -96)">
      <motion.g
        id="character-head-group"
        style={LOCAL_PIVOT_STYLE}
        animate={{
          x: gazeTransform.headShiftX,
          y: gazeTransform.headShiftY,
          rotate: gazeTransform.headRotateDeg,
        }}
        transition={isReducedMotion ? { duration: 0 } : JOINT_SPRING}
      >
        {/* 3D Cylindrical Neck & Warm Chin/Nape AO */}
        <rect
          x="-8"
          y="-6"
          width="16"
          height="18"
          rx="6"
          fill="url(#mat-skin-3d)"
          stroke="#6B4229"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <ellipse cx="0" cy="-1" rx="8" ry="4" fill={skinShadow} opacity="0.55" />

        {/* Soft-3D Ears */}
        <circle cx="-21" cy="-22" r="5.5" fill="url(#mat-skin-3d)" stroke="#6B4229" strokeWidth="1" strokeOpacity="0.45" />
        <circle cx="21" cy="-22" r="5.5" fill="url(#mat-skin-3d)" stroke="#6B4229" strokeWidth="1" strokeOpacity="0.45" />

        {showBackView ? (
          /* ==================== SOFT-3D REAR VIEW (FACING 43" CURVED MONITOR) ==================== */
          <g id="character-head-back">
            <rect
              x="-21.5"
              y="-49"
              width="43"
              height="49"
              rx="21"
              fill="url(#mat-hair-3d)"
              stroke="#161211"
              strokeWidth="1.1"
              strokeOpacity="0.55"
            />
            <path d="M-15 -5 Q0 1 15 -5 L12 0 Q0 4 -12 0 Z" fill="url(#mat-skin-3d)" />
            <path
              d="M-11 -41 Q0 -48 12 -40"
              fill="none"
              stroke="#6C605C"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        ) : (
          /* ==================== SOFT-3D FACELESS FRONT VIEW (NO GLASSES) ==================== */
          <g id="character-head-front">
            <rect
              x="-21"
              y="-47"
              width="42"
              height="48"
              rx="20.5"
              fill="url(#mat-skin-3d)"
              stroke="#6B4229"
              strokeWidth="1.1"
              strokeOpacity="0.45"
            />
            <ellipse cx="-7" cy="-28" rx="7" ry="10" fill="#FFFFFF" opacity="0.14" />

            {facialHair === 'trimmed-beard' && (
              <path
                d="M-20.5 -18 C-20 -4 -10 2 0 2 C10 2 20 -4 20.5 -18 C17 -9 9 -5 0 -5 C-9 -5 -17 -9 -20.5 -18 Z"
                fill="url(#mat-hair-3d)"
                opacity="0.94"
              />
            )}
            {facialHair === 'light-stubble' && (
              <path
                d="M-19.5 -17 C-19 -4 -9 1 0 1 C9 1 19 -4 19.5 -17 C16 -10 8 -7 0 -7 C-8 -7 -16 -10 -19.5 -17 Z"
                fill={hairColor}
                opacity="0.28"
              />
            )}

            {hairStyle === 'short-textured' && (
              <g>
                <path
                  d="M-22 -25 C-24 -42 -14 -54 2 -54 C16 -54 25 -43 22 -25 C18 -35 11 -38 3 -37 C-6 -36 -15 -36 -22 -25 Z"
                  fill="url(#mat-hair-3d)"
                  stroke="#161211"
                  strokeWidth="1.1"
                  strokeOpacity="0.55"
                  strokeLinejoin="round"
                />
                <path d="M-12 -49 Q-2 -58 11 -50 Q18 -47 20 -38" fill="url(#mat-hair-3d)" />
                <path
                  d="M-8 -45 Q2 -50 11 -44"
                  fill="none"
                  stroke="#6C605C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  opacity="0.65"
                />
              </g>
            )}
            {hairStyle === 'side-part' && (
              <path
                d="M-22 -24 C-23 -44 -12 -54 4 -53 C19 -52 24 -41 22 -24 C17 -37 4 -39 -8 -35 C-14 -33 -19 -30 -22 -24 Z"
                fill="url(#mat-hair-3d)"
              />
            )}
            {hairStyle === 'wavy-medium' && (
              <path
                d="M-24 -18 C-26 -42 -15 -57 2 -56 C19 -55 27 -42 24 -18 C20 -30 12 -38 1 -36 C-10 -34 -18 -30 -24 -18 Z"
                fill="url(#mat-hair-3d)"
              />
            )}
            {hairStyle === 'curly-crop' && (
              <g fill="url(#mat-hair-3d)">
                <circle cx="-13" cy="-44" r="8" />
                <circle cx="-2" cy="-49" r="9" />
                <circle cx="10" cy="-46" r="8.5" />
                <circle cx="18" cy="-37" r="6.5" />
                <circle cx="-18" cy="-35" r="6" />
              </g>
            )}
          </g>
        )}

        {/* Nighttime / Dusk 3D Over-Ear Headphones */}
        {headphonesMode === 'on-ears' && (
          <g id="character-headphones-ears">
            <path
              d="M-23 -23 C-24 -58 24 -58 23 -23"
              fill="none"
              stroke="url(#mat-brushed-metal)"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <rect x="-28" y="-31" width="8.5" height="17" rx="4" fill="url(#mat-brushed-metal)" />
            <rect x="-26.5" y="-27" width="3" height="9" rx="1.5" fill="url(#mat-terracotta-cyl)" />
            <rect x="19.5" y="-31" width="8.5" height="17" rx="4" fill="url(#mat-brushed-metal)" />
            <rect x="23.5" y="-27" width="3" height="9" rx="1.5" fill="url(#mat-terracotta-cyl)" />
          </g>
        )}

        {/* Optional 3D Wardrobe Try-On Graduation Cap */}
        {equippedHat === 'ms-cs-baylor' && (
          <g id="character-grad-cap" transform="translate(0, -4)" filter="url(#soft-shadow-sm)">
            <rect x="-13" y="-52" width="26" height="9" rx="2" fill="url(#mat-brushed-metal)" />
            <polygon
              points="0,-64 28,-54 0,-46 -28,-54"
              fill="url(#mat-brushed-metal)"
              stroke="#5C534E"
              strokeWidth="0.8"
            />
            <circle cx="0" cy="-54" r="2.4" fill="url(#mat-gold-cylinder)" />
            <path
              d="M0 -54 L20 -51 L23 -37"
              fill="none"
              stroke="url(#mat-gold-metallic)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="23" cy="-36" r="2.8" fill="url(#mat-gold-cylinder)" />
          </g>
        )}
      </motion.g>
    </g>
  );
}

/**
 * Soft-3D Pillow-Shaded Character Torso with Swappable Wardrobe Outfits.
 */
export function CharacterTorso({
  appearance,
  equippedOutfit,
  headphonesMode,
  showBackView,
}: CharacterTorsoProps) {
  const outfit = WARDROBE_OUTFITS[equippedOutfit];

  return (
    <g id="character-torso-group">
      <path
        d="M-31 -82 C-31 -93 -14 -96 0 -96 C14 -96 31 -93 31 -82 L35 -10 C35 -2 24 2 0 2 C-24 2 -35 -2 -35 -10 Z"
        fill={outfit.primaryColor}
        stroke="#2B2523"
        strokeWidth="1.1"
        strokeOpacity="0.42"
        strokeLinejoin="round"
      />
      <path
        d="M-27 -84 C-24 -90 -14 -92 -6 -92 L-10 -6 C-22 -6 -29 -10 -30 -16 Z"
        fill="#FFFFFF"
        opacity="0.14"
      />
      <path
        d="M17 -90 C26 -88 31 -82 35 -10 C35 -3 27 0 16 1 L15 -90 Z"
        fill={outfit.shadeColor}
        opacity="0.52"
      />

      {showBackView ? (
        <g id="character-torso-back">
          {outfit.style === 'hoodie' ? (
            <path
              d="M-19 -94 C-22 -73 -12 -63 0 -63 C12 -63 22 -73 19 -94 Q0 -84 -19 -94 Z"
              fill={outfit.shadeColor}
              stroke="#2B2523"
              strokeWidth="1"
              strokeOpacity="0.38"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M-29 -72 Q0 -66 29 -72"
              fill="none"
              stroke={outfit.shadeColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
          {headphonesMode === 'around-neck' && (
            <g id="character-headphones-neck">
              <path
                d="M-16 -92 Q0 -84 16 -92"
                fill="none"
                stroke={appearance.headphonesColor}
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>
      ) : (
        <g id="character-torso-front">
          {outfit.style === 'hoodie' && (
            <g>
              <path
                d="M-16 -93 Q0 -80 16 -93"
                fill="none"
                stroke={outfit.shadeColor}
                strokeWidth="4.6"
                strokeLinecap="round"
              />
              <line x1="-6" y1="-84" x2="-7" y2="-61" stroke={outfit.trimColor} strokeWidth="2.2" strokeLinecap="round" />
              <line x1="6" y1="-84" x2="7" y2="-63" stroke={outfit.trimColor} strokeWidth="2.2" strokeLinecap="round" />
              <path
                d="M-18 -24 H18 L22 -8 H-22 Z"
                fill={outfit.shadeColor}
                fillOpacity="0.36"
                stroke="#2B2523"
                strokeWidth="0.9"
                strokeOpacity="0.35"
              />
            </g>
          )}

          {outfit.style === 'chore-coat' && (
            <g>
              <polygon points="-13,-94 0,-82 -8,-78 -18,-86" fill={outfit.shadeColor} />
              <polygon points="13,-94 0,-82 8,-78 18,-86" fill={outfit.shadeColor} />
              <line x1="0" y1="-82" x2="0" y2="1" stroke="#155858" strokeWidth="1.4" />
              <circle cx="0" cy="-68" r="2.3" fill="url(#mat-gold-cylinder)" />
              <circle cx="0" cy="-48" r="2.3" fill="url(#mat-gold-cylinder)" />
              <circle cx="0" cy="-28" r="2.3" fill="url(#mat-gold-cylinder)" />
              <rect x="9" y="-66" width="13" height="14" rx="2" fill={outfit.shadeColor} />
            </g>
          )}

          {outfit.style === 'jacket' && (
            <g>
              <polygon points="-10,-95 10,-95 0,-77" fill={outfit.trimColor} />
              <line x1="0" y1="-78" x2="0" y2="1" stroke="#6B2F1F" strokeWidth="1.6" />
              <line x1="-22" y1="-34" x2="-12" y2="-18" stroke="#6B2F1F" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="22" y1="-34" x2="12" y2="-18" stroke="#6B2F1F" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          )}

          {outfit.style === 'overshirt' && (
            <g>
              <rect x="-11" y="-94" width="22" height="94" fill={outfit.trimColor} />
              <line x1="-11" y1="-94" x2="-11" y2="1" stroke="#6A412A" strokeWidth="1.2" opacity="0.6" />
              <line x1="11" y1="-94" x2="11" y2="1" stroke="#6A412A" strokeWidth="1.2" opacity="0.6" />
              <rect x="-24" y="-66" width="10" height="11" rx="1.5" fill={outfit.shadeColor} />
            </g>
          )}

          {headphonesMode === 'around-neck' && (
            <g id="character-headphones-neck">
              <path
                d="M-15 -91 C-14 -74 14 -74 15 -91"
                fill="none"
                stroke="url(#mat-brushed-metal)"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <rect
                x="-20"
                y="-88"
                width="9.5"
                height="13.5"
                rx="4"
                transform="rotate(14 -15 -81)"
                fill="url(#mat-brushed-metal)"
              />
              <circle cx="-15.5" cy="-81" r="2.7" fill="url(#mat-terracotta-cyl)" />
              <rect
                x="10.5"
                y="-88"
                width="9.5"
                height="13.5"
                rx="4"
                transform="rotate(-14 15 -81)"
                fill="url(#mat-brushed-metal)"
              />
              <circle cx="15.5" cy="-81" r="2.7" fill="url(#mat-terracotta-cyl)" />
            </g>
          )}
        </g>
      )}
    </g>
  );
}

/**
 * Persistent Spring-Articulated Arms using true hierarchical local (0, 0) joint pivots:
 * Every shoulder (-29, -80 / +29, -80) and elbow (0, +29) rotates mathematically around
 * its exact anatomical socket so arms NEVER detach or float at any angle!
 */
export function CharacterArticulatedArms({
  equippedOutfit,
  pose,
  isReducedMotion,
}: CharacterArticulatedArmsProps) {
  const outfit = WARDROBE_OUTFITS[equippedOutfit];
  const sleeve = outfit.primaryColor;
  const sleeveShade = outfit.shadeColor;

  const leftShoulderAnim = pose.isWalking
    ? { rotate: [16, -16, 16] }
    : pose.isTyping
      ? { rotate: [pose.leftArmDeg - 3, pose.leftArmDeg + 3, pose.leftArmDeg - 3] }
      : { rotate: pose.leftArmDeg };

  const rightShoulderAnim = pose.isWalking
    ? { rotate: [-16, 16, -16] }
    : pose.isWavingRight
      ? { rotate: [pose.rightArmDeg - 12, pose.rightArmDeg + 14, pose.rightArmDeg - 12] }
      : pose.isTyping
        ? { rotate: [pose.rightArmDeg + 3, pose.rightArmDeg - 3, pose.rightArmDeg + 3] }
        : { rotate: pose.rightArmDeg };

  const loopTransition = (duration: number) =>
    isReducedMotion
      ? { duration: 0 }
      : { duration, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <g id="character-arms-persistent">
      {/* LEFT ARM anchored at exact left shoulder (-29, -80) */}
      <g transform="translate(-29, -80)">
        <motion.g
          style={LOCAL_PIVOT_STYLE}
          animate={leftShoulderAnim}
          transition={
            pose.isWalking
              ? loopTransition(0.46)
              : pose.isTyping
                ? loopTransition(0.44)
                : isReducedMotion
                  ? { duration: 0 }
                  : JOINT_SPRING
          }
        >
          {/* Upper Arm centered on shoulder socket (0, 0) */}
          <rect
            x="-6.2"
            y="-5"
            width="12.4"
            height="36"
            rx="6.2"
            fill={sleeve}
            stroke="#2B2523"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <rect x="-4" y="-2" width="3.4" height="27" rx="1.7" fill="#FFFFFF" opacity="0.16" />

          {/* Left Forearm anchored at exact left elbow (0, +29) */}
          <g transform="translate(0, 29)">
            <motion.g
              style={LOCAL_PIVOT_STYLE}
              animate={{ rotate: pose.leftForearmBendDeg }}
              transition={isReducedMotion ? { duration: 0 } : JOINT_SPRING}
            >
              <rect
                x="-5.8"
                y="-4"
                width="11.6"
                height="32"
                rx="5.8"
                fill={sleeve}
                stroke="#2B2523"
                strokeWidth="1"
                strokeOpacity="0.4"
              />
              <rect x="-5.8" y="23" width="11.6" height="5" rx="2" fill={sleeveShade} opacity="0.65" />
              <circle
                cx="0"
                cy="30"
                r="5.8"
                fill="url(#mat-skin-3d)"
                stroke="#6B4229"
                strokeWidth="0.9"
                strokeOpacity="0.45"
              />
            </motion.g>
          </g>
        </motion.g>
      </g>

      {/* RIGHT ARM anchored at exact right shoulder (+29, -80) */}
      <g transform="translate(29, -80)">
        <motion.g
          style={LOCAL_PIVOT_STYLE}
          animate={rightShoulderAnim}
          transition={
            pose.isWalking
              ? loopTransition(0.46)
              : pose.isWavingRight
                ? loopTransition(0.68)
                : pose.isTyping
                  ? loopTransition(0.38)
                  : isReducedMotion
                    ? { duration: 0 }
                    : JOINT_SPRING
          }
        >
          {/* Upper Arm centered on shoulder socket (0, 0) */}
          <rect
            x="-6.2"
            y="-5"
            width="12.4"
            height="36"
            rx="6.2"
            fill={sleeve}
            stroke="#2B2523"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <rect x="1.2" y="-2" width="3.4" height="27" rx="1.7" fill={sleeveShade} opacity="0.45" />

          {/* Right Forearm anchored at exact right elbow (0, +29) */}
          <g transform="translate(0, 29)">
            <motion.g
              style={LOCAL_PIVOT_STYLE}
              animate={{
                rotate: pose.showMugInRightHand
                  ? [pose.rightForearmBendDeg, pose.rightForearmBendDeg - 16, pose.rightForearmBendDeg]
                  : pose.rightForearmBendDeg,
              }}
              transition={
                pose.showMugInRightHand
                  ? loopTransition(2.2)
                  : isReducedMotion
                    ? { duration: 0 }
                    : JOINT_SPRING
              }
            >
              <rect
                x="-5.8"
                y="-4"
                width="11.6"
                height="32"
                rx="5.8"
                fill={sleeve}
                stroke="#2B2523"
                strokeWidth="1"
                strokeOpacity="0.4"
              />
              <rect x="-5.8" y="23" width="11.6" height="5" rx="2" fill={sleeveShade} opacity="0.65" />

              {pose.showMugInRightHand && (
                <g transform="translate(0, 29) rotate(95)">
                  <rect x="-8" y="-9" width="16" height="18" rx="3.5" fill="url(#mat-terracotta-cyl)" />
                  <ellipse cx="0" cy="-8" rx="8" ry="2.2" fill="#F6EFE6" />
                </g>
              )}

              <circle
                cx="0"
                cy="30"
                r="5.8"
                fill="url(#mat-skin-3d)"
                stroke="#6B4229"
                strokeWidth="0.9"
                strokeOpacity="0.45"
              />
            </motion.g>
          </g>
        </motion.g>
      </g>
    </g>
  );
}

/**
 * Soft-3D Slate-Indigo Denim Legs + Rolled Oat Cuffs + 3D Glazed-Terracotta Sneakers:
 * Uses hierarchical local hip pivots so walking stride never drifts from the pelvis.
 */
export function CharacterArticulatedLegs({
  isWalking,
  isSeated,
  showBackView,
  isReducedMotion,
}: CharacterArticulatedLegsProps) {
  const walkLoop = isReducedMotion
    ? { duration: 0 }
    : { duration: 0.46, repeat: Infinity, ease: 'easeInOut' as const };

  if (isSeated) {
    const legSpread = showBackView ? 25 : 22;
    return (
      <g id="character-legs-seated">
        <ellipse cx={-legSpread - 2} cy="91" rx="14" ry="4.5" fill="#221710" opacity="0.28" />
        <ellipse cx={legSpread + 2} cy="91" rx="14" ry="4.5" fill="#221710" opacity="0.28" />

        <rect
          x="-30"
          y="-6"
          width="60"
          height="20"
          rx="9"
          fill="url(#mat-denim-cyl)"
          stroke="#1F2C3B"
          strokeWidth="1"
          strokeOpacity="0.45"
        />

        {/* LEFT 3D SEATED LEG */}
        <g>
          <rect
            x={-legSpread - 9}
            y="8"
            width="18.5"
            height="66"
            rx="8.5"
            fill="url(#mat-denim-cyl)"
            stroke="#1F2C3B"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x={-legSpread - 9.5} y="67" width="19.5" height="6.5" rx="3" fill="#EFE6D8" />
          <path
            d={`M${-legSpread - 12} 73 H${-legSpread + 9} C${-legSpread + 12} 73 ${-legSpread + 13} 86 ${-legSpread + 9} 88 H${-legSpread - 13} C${-legSpread - 16} 86 ${-legSpread - 14} 73 ${-legSpread - 12} 73 Z`}
            fill="url(#mat-terracotta-cyl)"
            stroke="#5A281A"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x={-legSpread - 13.5} y="84.5" width="24" height="4.5" rx="2.2" fill="#FFFDF9" />
        </g>

        {/* RIGHT 3D SEATED LEG */}
        <g>
          <rect
            x={legSpread - 9.5}
            y="8"
            width="18.5"
            height="66"
            rx="8.5"
            fill="url(#mat-denim-cyl)"
            stroke="#1F2C3B"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x={legSpread - 10} y="67" width="19.5" height="6.5" rx="3" fill="#EFE6D8" />
          <path
            d={`M${legSpread - 9} 73 H${legSpread + 12} C${legSpread + 14} 73 ${legSpread + 16} 86 ${legSpread + 13} 88 H${legSpread - 9} C${legSpread - 13} 86 ${legSpread - 12} 73 ${legSpread - 9} 73 Z`}
            fill="url(#mat-terracotta-cyl)"
            stroke="#5A281A"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x={legSpread - 10.5} y="84.5" width="24" height="4.5" rx="2.2" fill="#FFFDF9" />
        </g>
      </g>
    );
  }

  // Standing / Fluid Spring-Walking 3D Denim Legs anchored cleanly at local hip pivots
  return (
    <g id="character-legs-standing">
      <g transform="translate(-13.5, 0)">
        <motion.g
          style={LOCAL_PIVOT_STYLE}
          animate={isWalking ? { rotate: [-16, 16, -16], y: [0, -3, 0] } : { rotate: 0, y: 0 }}
          transition={isWalking ? walkLoop : isReducedMotion ? { duration: 0 } : JOINT_SPRING}
        >
          <rect
            x="-9"
            y="-4"
            width="18"
            height="74"
            rx="8.5"
            fill="url(#mat-denim-cyl)"
            stroke="#1F2C3B"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x="-9.5" y="64" width="19" height="6" rx="2.8" fill="#EFE6D8" />
          <path
            d="M-11.5 70 H10.5 C12.5 70 14.5 82 10.5 84 H-13.5 C-15.5 82 -13.5 70 -11.5 70 Z"
            fill="url(#mat-terracotta-cyl)"
            stroke="#5A281A"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x="-14" y="81" width="26" height="4.5" rx="2.2" fill="#FFFDF9" />
        </motion.g>
      </g>

      <g transform="translate(13.5, 0)">
        <motion.g
          style={LOCAL_PIVOT_STYLE}
          animate={isWalking ? { rotate: [16, -16, 16], y: [-3, 0, -3] } : { rotate: 0, y: 0 }}
          transition={isWalking ? walkLoop : isReducedMotion ? { duration: 0 } : JOINT_SPRING}
        >
          <rect
            x="-9"
            y="-4"
            width="18"
            height="74"
            rx="8.5"
            fill="url(#mat-denim-cyl)"
            stroke="#1F2C3B"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x="-9.5" y="64" width="19" height="6" rx="2.8" fill="#EFE6D8" />
          <path
            d="M-10.5 70 H11.5 C13.5 70 15.5 82 13.5 84 H-10.5 C-14.5 82 -12.5 70 -10.5 70 Z"
            fill="url(#mat-terracotta-cyl)"
            stroke="#5A281A"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <rect x="-12" y="81" width="26" height="4.5" rx="2.2" fill="#FFFDF9" />
        </motion.g>
      </g>
    </g>
  );
}

export type { CharacterFacing };
