import { WARDROBE_OUTFITS } from '../../data/characterProfile';
import { getGazeTransform } from '../../engine/characterStateMachine';
import type { StudioLightingState } from '../../engine/lightingEngine';
import type { StudioCharacterController } from '../../hooks/useStudioCharacter';
import { CharacterArms, CharacterHead, CharacterLegs, CharacterTorso } from './CharacterParts';
import { CharacterSpeechBubble } from './CharacterSpeechBubble';
import type { HoverHandler } from './types';

interface StudioCharacterProps {
  character: StudioCharacterController;
  lighting: StudioLightingState;
  onHover: HoverHandler;
}

/**
 * Layer 2 Hero — Stylized Faceless Character ("Studio Razwan"):
 * - Smooth proportional locomotion across all studio zones
 * - Hover gaze tracking (head turn + shifting glasses glint)
 * - Clock-aware idle behaviors & nighttime over-ear headphones
 * - Live Wardrobe outfit & graduation-cap try-on with sparkle puff
 * - Inherits Layer-3 dynamic ambient lighting, sunbeams & desk lamp glow automatically
 */
export function StudioCharacter({ character, lighting, onHover }: StudioCharacterProps) {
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

  const isWalking = action === 'walking' || action === 'entering';
  const gazeTransform = getGazeTransform(gaze);
  const armsBehindTorso = false;
  const outfitMeta = WARDROBE_OUTFITS[equippedOutfit];

  return (
    <g
      id="studio-faceless-character"
      role="button"
      tabIndex={0}
      aria-label={`Studio character Razwan wearing ${outfitMeta.label}${equippedHat !== 'none' ? ' and graduation cap' : ''}. Click to say hi!`}
      className="studio-interactive"
      style={{
        transform: `translate3d(${x}px, ${y}px, 0)`,
        transition:
          walkDurationMs > 0
            ? `transform ${walkDurationMs}ms cubic-bezier(0.32, 0.04, 0.24, 1)`
            : 'transform 260ms ease-out',
      }}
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
          subtitle: `Wearing ${outfitMeta.label} · Click to say hi!`,
          badge: headphonesMode === 'on-ears' ? 'Lo-Fi Mode' : 'Working',
          clientX: e.clientX,
          clientY: e.clientY,
        });
      }}
      onMouseLeave={() => onHover(null)}
    >
      {/* Grounded Floor Shadow When Standing or Walking */}
      {!isSeated && (
        <ellipse
          cx={lighting.shadowDx * 0.35}
          cy={86}
          rx="34"
          ry="10"
          fill="#2B2523"
          opacity={lighting.isNightMood ? 0.38 : 0.22}
        />
      )}

      {/* Body Wrapper (Gentle Walking Bounce When Moving Across Room) */}
      <g className={isWalking ? 'char-walking-body' : undefined}>
        <CharacterLegs appearance={appearance} isWalking={isWalking} isSeated={isSeated} />

        {armsBehindTorso && (
          <CharacterArms
            appearance={appearance}
            equippedOutfit={equippedOutfit}
            action={action}
            facing={facing}
          />
        )}

        <CharacterTorso
          appearance={appearance}
          equippedOutfit={equippedOutfit}
          headphonesMode={headphonesMode}
          action={action}
        />

        {!armsBehindTorso && (
          <CharacterArms
            appearance={appearance}
            equippedOutfit={equippedOutfit}
            action={action}
            facing={facing}
          />
        )}

        <CharacterHead
          appearance={appearance}
          gazeTransform={gazeTransform}
          headphonesMode={headphonesMode}
          equippedHat={equippedHat}
          facing={facing}
        />
      </g>

      {/* Try-On Outfit Sparkle Puff Burst */}
      {tryOnTick > 0 && (
        <g key={tryOnTick} className="char-sparkle-burst" pointerEvents="none">
          <circle cx="-48" cy="-84" r="6" fill="#F4B860" stroke="#2B2523" strokeWidth="1.2" />
          <circle cx="52" cy="-94" r="7" fill="#FBF7F1" stroke="#2B2523" strokeWidth="1.2" />
          <circle cx="-44" cy="-34" r="5" fill="#2FA4A4" stroke="#2B2523" strokeWidth="1.1" />
          <circle cx="48" cy="-38" r="5.5" fill="#C86D51" stroke="#2B2523" strokeWidth="1.1" />
          <path
            d="M0 -168 L4 -158 L14 -154 L4 -150 L0 -140 L-4 -150 L-14 -154 L-4 -158 Z"
            fill="#F4B860"
            stroke="#2B2523"
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* Speech Bubble & Minimal Floating Emotes */}
      <CharacterSpeechBubble
        text={speechBubble}
        emote={emote}
        characterX={x}
        hasHat={equippedHat !== 'none'}
      />
    </g>
  );
}
