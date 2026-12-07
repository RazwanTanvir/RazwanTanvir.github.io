import {
  WARDROBE_OUTFITS,
  type CharacterAppearance,
  type WardrobeHatId,
  type WardrobeOutfitId,
} from '../../data/characterProfile';
import type {
  CharacterAction,
  CharacterFacing,
  GazeTransform,
  HeadphonesMode,
} from '../../engine/characterStateMachine';

interface CharacterHeadProps {
  appearance: CharacterAppearance;
  gazeTransform: GazeTransform;
  headphonesMode: HeadphonesMode;
  equippedHat: WardrobeHatId;
  facing: CharacterFacing;
}

interface CharacterTorsoProps {
  appearance: CharacterAppearance;
  equippedOutfit: WardrobeOutfitId;
  headphonesMode: HeadphonesMode;
  action: CharacterAction;
}

interface CharacterArmsProps {
  appearance: CharacterAppearance;
  equippedOutfit: WardrobeOutfitId;
  action: CharacterAction;
  facing: CharacterFacing;
}

interface CharacterLegsProps {
  appearance: CharacterAppearance;
  isWalking: boolean;
  isSeated: boolean;
}

/**
 * Modular Faceless Head Silhouette:
 * Zero eyes, nose, or mouth — recognizable through hair silhouette, glasses + shifting glint,
 * jawline beard contour, headphones (around-neck by day, on-ears at night), and optional grad cap.
 */
export function CharacterHead({
  appearance,
  gazeTransform,
  headphonesMode,
  equippedHat,
  facing,
}: CharacterHeadProps) {
  const { skinTone, skinShadow, hairStyle, hairColor, glasses, glassesColor, facialHair } =
    appearance;
  const sideBias = facing === 'left' ? -3 : facing === 'right' ? 3 : facing === 'work' ? 2 : 0;
  const gx = gazeTransform.glassesShiftX + sideBias;
  const gy = gazeTransform.glassesShiftY;

  return (
    <g
      id="character-head-group"
      style={{
        transform: `translate(${gazeTransform.headShiftX}px, ${gazeTransform.headShiftY}px) rotate(${gazeTransform.headRotateDeg}deg)`,
        transformOrigin: '0px -96px',
        transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Neck & Chin Shadow */}
      <rect
        x="-8"
        y="-102"
        width="16"
        height="18"
        rx="6"
        fill={skinTone}
        stroke="#2B2523"
        strokeWidth="1.8"
      />
      <ellipse cx="0" cy="-97" rx="8" ry="4" fill={skinShadow} opacity="0.7" />

      {/* Ears */}
      <circle cx="-21" cy="-118" r="5.5" fill={skinTone} stroke="#2B2523" strokeWidth="1.8" />
      <circle cx="21" cy="-118" r="5.5" fill={skinTone} stroke="#2B2523" strokeWidth="1.8" />

      {/* Clean Editorial Faceless Head Oval */}
      <rect
        x="-21"
        y="-143"
        width="42"
        height="48"
        rx="20"
        fill={skinTone}
        stroke="#2B2523"
        strokeWidth="2"
      />

      {/* Subtle Warm Cheekbone / Rim Shading (Zero Facial Features) */}
      <path
        d="M-19 -110 C-19 -98 19 -98 19 -110"
        fill="none"
        stroke={skinShadow}
        strokeWidth="2.5"
        opacity="0.32"
      />

      {/* Optional Faceless Jawline Beard / Stubble Silhouette */}
      {facialHair === 'trimmed-beard' && (
        <path
          d="M-20.5 -114 C-20 -100 -10 -94 0 -94 C10 -94 20 -100 20.5 -114 C17 -105 9 -101 0 -101 C-9 -101 -17 -105 -20.5 -114 Z"
          fill={hairColor}
          opacity="0.92"
        />
      )}
      {facialHair === 'light-stubble' && (
        <path
          d="M-19.5 -113 C-19 -100 -9 -95 0 -95 C9 -95 19 -100 19.5 -113 C16 -106 8 -103 0 -103 C-8 -103 -16 -106 -19.5 -113 Z"
          fill={hairColor}
          opacity="0.28"
        />
      )}

      {/* Hair Silhouette Presets */}
      {hairStyle === 'short-textured' && (
        <g>
          <path
            d="M-22 -121 C-24 -138 -14 -150 2 -150 C16 -150 25 -139 22 -121 C18 -131 11 -134 3 -133 C-6 -132 -15 -132 -22 -121 Z"
            fill={hairColor}
            stroke="#2B2523"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Textured top volume tuft */}
          <path
            d="M-12 -145 Q-2 -154 11 -146 Q18 -143 20 -134"
            fill={hairColor}
            stroke="#2B2523"
            strokeWidth="1.6"
          />
          <path
            d="M-8 -141 Q2 -145 10 -140"
            fill="none"
            stroke="#564C49"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      )}
      {hairStyle === 'side-part' && (
        <path
          d="M-22 -120 C-23 -140 -12 -150 4 -149 C19 -148 24 -137 22 -120 C17 -133 4 -135 -8 -131 C-14 -129 -19 -126 -22 -120 Z"
          fill={hairColor}
          stroke="#2B2523"
          strokeWidth="1.8"
        />
      )}
      {hairStyle === 'wavy-medium' && (
        <path
          d="M-24 -114 C-26 -138 -15 -153 2 -152 C19 -151 27 -138 24 -114 C20 -126 12 -134 1 -132 C-10 -130 -18 -126 -24 -114 Z"
          fill={hairColor}
          stroke="#2B2523"
          strokeWidth="1.8"
        />
      )}
      {hairStyle === 'curly-crop' && (
        <g fill={hairColor} stroke="#2B2523" strokeWidth="1.6">
          <circle cx="-13" cy="-140" r="8" />
          <circle cx="-2" cy="-145" r="9" />
          <circle cx="10" cy="-142" r="8.5" />
          <circle cx="18" cy="-133" r="6.5" />
          <circle cx="-18" cy="-131" r="6" />
        </g>
      )}

      {/* Signature Glasses Frame + Shifting Glints (Tracks Hover Gaze!) */}
      {glasses !== 'none' && (
        <g
          id="character-glasses"
          style={{
            transform: `translate(${gx}px, ${gy}px)`,
            transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {glasses === 'round' ? (
            <g>
              {/* Left & Right Lenses */}
              <circle
                cx="-8.5"
                cy="-119"
                r="7.2"
                fill="#FFFFFF"
                fillOpacity="0.22"
                stroke={glassesColor}
                strokeWidth="2.1"
              />
              <circle
                cx="8.5"
                cy="-119"
                r="7.2"
                fill="#FFFFFF"
                fillOpacity="0.22"
                stroke={glassesColor}
                strokeWidth="2.1"
              />
              {/* Bridge */}
              <path d="M-1.5 -119 Q0 -121 1.5 -119" fill="none" stroke={glassesColor} strokeWidth="2" />
              {/* Diagonal crisp glass glints */}
              <line x1="-11.5" y1="-122" x2="-7" y2="-117" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />
              <line x1="5.5" y1="-122" x2="10" y2="-117" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />
            </g>
          ) : (
            <g>
              <rect
                x="-15.5"
                y="-124"
                width="13.5"
                height="9.5"
                rx="2.5"
                fill="#FFFFFF"
                fillOpacity="0.22"
                stroke={glassesColor}
                strokeWidth="2.1"
              />
              <rect
                x="2"
                y="-124"
                width="13.5"
                height="9.5"
                rx="2.5"
                fill="#FFFFFF"
                fillOpacity="0.22"
                stroke={glassesColor}
                strokeWidth="2.1"
              />
              <line x1="-2" y1="-119.5" x2="2" y2="-119.5" stroke={glassesColor} strokeWidth="2" />
              <line x1="-12" y1="-122" x2="-8" y2="-117.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.82" />
              <line x1="5.5" y1="-122" x2="9.5" y2="-117.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.82" />
            </g>
          )}
        </g>
      )}

      {/* Nighttime / Dusk Over-Ear Headphones ON EARS */}
      {headphonesMode === 'on-ears' && (
        <g id="character-headphones-ears">
          <path
            d="M-23 -119 C-24 -154 24 -154 23 -119"
            fill="none"
            stroke={appearance.headphonesColor}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          {/* Left Earcup */}
          <rect
            x="-28"
            y="-127"
            width="8.5"
            height="17"
            rx="4"
            fill={appearance.headphonesColor}
            stroke="#1A1615"
            strokeWidth="1.5"
          />
          <rect x="-26.5" y="-123" width="3" height="9" rx="1.5" fill={appearance.headphonesAccent} />
          {/* Right Earcup */}
          <rect
            x="19.5"
            y="-127"
            width="8.5"
            height="17"
            rx="4"
            fill={appearance.headphonesColor}
            stroke="#1A1615"
            strokeWidth="1.5"
          />
          <rect x="23.5" y="-123" width="3" height="9" rx="1.5" fill={appearance.headphonesAccent} />
        </g>
      )}

      {/* Optional Wardrobe Try-On Graduation Mortarboard Cap */}
      {equippedHat === 'ms-cs-baylor' && (
        <g id="character-grad-cap" transform="translate(0, -4)">
          <rect x="-13" y="-148" width="26" height="9" rx="2" fill="#2B2523" stroke="#1A1615" strokeWidth="1.3" />
          <polygon
            points="0,-160 28,-150 0,-142 -28,-150"
            fill="#2B2523"
            stroke="#1A1615"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-150" r="2.2" fill="#F4B860" />
          <path
            d="M0 -150 L20 -147 L23 -133"
            fill="none"
            stroke="#F4B860"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="23" cy="-132" r="2.6" fill="#F4B860" />
        </g>
      )}
    </g>
  );
}

/**
 * Character Torso with Swappable Wardrobe Outfits & Daytime Around-Neck Headphones.
 */
export function CharacterTorso({
  appearance,
  equippedOutfit,
  headphonesMode,
  action,
}: CharacterTorsoProps) {
  const outfit = WARDROBE_OUTFITS[equippedOutfit];

  return (
    <g id="character-torso-group" className={action === 'stretching' ? 'char-stretch-torso' : undefined}>
      {/* Main Torso Silhouette */}
      <path
        d="M-31 -82 C-31 -93 -14 -96 0 -96 C14 -96 31 -93 31 -82 L35 -10 C35 -2 24 2 0 2 C-24 2 -35 -2 -35 -10 Z"
        fill={outfit.primaryColor}
        stroke="#2B2523"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Side Ambient Shadow */}
      <path
        d="M20 -88 C28 -86 31 -82 35 -10 C35 -3 28 0 18 1 L17 -88 Z"
        fill={outfit.shadeColor}
        opacity="0.45"
      />

      {/* Style-Specific Outfit Details */}
      {outfit.style === 'hoodie' && (
        <g>
          {/* Hood collar curve */}
          <path
            d="M-16 -93 Q0 -80 16 -93"
            fill="none"
            stroke={outfit.shadeColor}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Cream hoodie drawstrings */}
          <line x1="-6" y1="-84" x2="-7" y2="-61" stroke={outfit.trimColor} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="6" y1="-84" x2="7" y2="-63" stroke={outfit.trimColor} strokeWidth="2.2" strokeLinecap="round" />
          {/* Front kangaroo pocket line */}
          <path
            d="M-18 -24 H18 L22 -8 H-22 Z"
            fill={outfit.shadeColor}
            fillOpacity="0.35"
            stroke="#2B2523"
            strokeWidth="1.2"
          />
        </g>
      )}

      {outfit.style === 'chore-coat' && (
        <g>
          {/* Structured collar + button placket + brass buttons */}
          <polygon points="-13,-94 0,-82 -8,-78 -18,-86" fill={outfit.shadeColor} stroke="#2B2523" strokeWidth="1.3" />
          <polygon points="13,-94 0,-82 8,-78 18,-86" fill={outfit.shadeColor} stroke="#2B2523" strokeWidth="1.3" />
          <line x1="0" y1="-82" x2="0" y2="1" stroke="#2B2523" strokeWidth="1.5" />
          <circle cx="0" cy="-68" r="2.2" fill={outfit.trimColor} />
          <circle cx="0" cy="-48" r="2.2" fill={outfit.trimColor} />
          <circle cx="0" cy="-28" r="2.2" fill={outfit.trimColor} />
          {/* Chest utility pocket */}
          <rect x="9" y="-66" width="13" height="14" rx="2" fill={outfit.shadeColor} stroke="#2B2523" strokeWidth="1.2" />
        </g>
      )}

      {outfit.style === 'jacket' && (
        <g>
          {/* Clean bomber zip + cream tee peek */}
          <polygon points="-10,-95 10,-95 0,-77" fill={outfit.trimColor} />
          <line x1="0" y1="-78" x2="0" y2="1" stroke="#2B2523" strokeWidth="1.8" />
          <line x1="-22" y1="-34" x2="-12" y2="-18" stroke="#2B2523" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="22" y1="-34" x2="12" y2="-18" stroke="#2B2523" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}

      {outfit.style === 'overshirt' && (
        <g>
          {/* Open overshirt over cream tee */}
          <rect x="-11" y="-94" width="22" height="94" fill={outfit.trimColor} />
          <line x1="-11" y1="-94" x2="-11" y2="1" stroke="#2B2523" strokeWidth="1.5" />
          <line x1="11" y1="-94" x2="11" y2="1" stroke="#2B2523" strokeWidth="1.5" />
          <rect x="-24" y="-66" width="10" height="11" rx="1.5" fill={outfit.shadeColor} stroke="#2B2523" strokeWidth="1.1" />
        </g>
      )}

      {/* Daytime Around-Neck Headphones */}
      {headphonesMode === 'around-neck' && (
        <g id="character-headphones-neck">
          <path
            d="M-15 -91 C-14 -74 14 -74 15 -91"
            fill="none"
            stroke={appearance.headphonesColor}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <rect
            x="-20"
            y="-88"
            width="9.5"
            height="13.5"
            rx="4"
            transform="rotate(14 -15 -81)"
            fill={appearance.headphonesColor}
            stroke="#1A1615"
            strokeWidth="1.4"
          />
          <circle cx="-15.5" cy="-81" r="2.6" fill={appearance.headphonesAccent} />
          <rect
            x="10.5"
            y="-88"
            width="9.5"
            height="13.5"
            rx="4"
            transform="rotate(-14 15 -81)"
            fill={appearance.headphonesColor}
            stroke="#1A1615"
            strokeWidth="1.4"
          />
          <circle cx="15.5" cy="-81" r="2.6" fill={appearance.headphonesAccent} />
        </g>
      )}
    </g>
  );
}

/**
 * Articulated Arms + Contextual Props (Typing, Sipping Terracotta Mug, Stretching,
 * Waving, Pointing at Zones, Petting, and Carrying "STUDIO" Cardboard Entrance Box).
 */
export function CharacterArms({
  appearance,
  equippedOutfit,
  action,
  facing,
}: CharacterArmsProps) {
  const outfit = WARDROBE_OUTFITS[equippedOutfit];
  const sleeve = outfit.primaryColor;
  const hand = appearance.skinTone;

  // 1. Entrance Carrying Cardboard Studio Box
  if (action === 'entering') {
    return (
      <g id="character-arms-box">
        {/* Cardboard Studio Box */}
        <g transform="translate(-32, -62)">
          <rect x="0" y="0" width="54" height="38" rx="3" fill="#C79A6B" stroke="#2B2523" strokeWidth="1.8" />
          <rect x="0" y="0" width="54" height="10" fill="#B68454" stroke="#2B2523" strokeWidth="1.4" />
          <rect x="21" y="0" width="12" height="16" fill="#EFE6D8" opacity="0.78" />
          <text
            x="27"
            y="27"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="#4A321F"
          >
            STUDIO
          </text>
        </g>
        {/* Holding arms */}
        <path
          d="M-26 -76 C-38 -58 -38 -42 -26 -38"
          fill="none"
          stroke={sleeve}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M-26 -76 C-38 -58 -38 -42 -26 -38"
          fill="none"
          stroke="#2B2523"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="-24" cy="-38" r="6" fill={hand} stroke="#2B2523" strokeWidth="1.6" />
        <path
          d="M24 -76 C30 -58 28 -44 18 -38"
          fill="none"
          stroke={sleeve}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="17" cy="-38" r="6" fill={hand} stroke="#2B2523" strokeWidth="1.6" />
      </g>
    );
  }

  // 2. Typing / Working Comfortably at Desk (Relaxed elbows + forearms at desk height, well below chin)
  if (action === 'typing' || action === 'seated-idle') {
    return (
      <g id="character-arms-typing">
        <g className={action === 'typing' ? 'char-arm-type-l' : undefined}>
          <path
            d="M-30 -76 C-44 -56 -44 -34 -22 -42"
            fill="none"
            stroke="#2B2523"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M-30 -76 C-44 -56 -44 -34 -22 -42"
            fill="none"
            stroke={sleeve}
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          <circle cx="-19" cy="-43" r="5.6" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
        </g>
        <g className={action === 'typing' ? 'char-arm-type-r' : undefined}>
          <path
            d="M30 -76 C44 -56 44 -34 22 -42"
            fill="none"
            stroke="#2B2523"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M30 -76 C44 -56 44 -34 22 -42"
            fill="none"
            stroke={sleeve}
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          <circle cx="19" cy="-43" r="5.6" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
        </g>
      </g>
    );
  }

  // 3. Coffee Sip (Left arm relaxed on armrest; Right arm smoothly lifts matching Terracotta Mug!)
  if (action === 'coffee-sip') {
    return (
      <g id="character-arms-coffee">
        {/* Left arm relaxed downward on armrest */}
        <path
          d="M-30 -76 C-42 -54 -40 -32 -26 -24"
          fill="none"
          stroke="#2B2523"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M-30 -76 C-42 -54 -40 -32 -26 -24"
          fill="none"
          stroke={sleeve}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <circle cx="-25" cy="-23" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />

        {/* Animated Right Arm Lifting Terracotta Coffee Mug */}
        <g className="char-sip-arm">
          <path
            d="M30 -76 C46 -58 46 -46 32 -54"
            fill="none"
            stroke="#2B2523"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M30 -76 C46 -58 46 -46 32 -54"
            fill="none"
            stroke={sleeve}
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          {/* Matching Glazed Terracotta Mug */}
          <rect x="20" y="-74" width="18" height="20" rx="3" fill="#C86D51" stroke="#2B2523" strokeWidth="1.5" />
          <ellipse cx="29" cy="-73" rx="9" ry="2.6" fill="#F6EFE6" stroke="#2B2523" strokeWidth="1.2" />
          <circle cx="31" cy="-58" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
        </g>
      </g>
    );
  }

  // 4. Thoughtful Chin-Rest Pose (Left arm relaxed, right hand raised gently near chin)
  if (action === 'thinking') {
    return (
      <g id="character-arms-thinking">
        <path
          d="M-30 -76 C-42 -54 -40 -32 -24 -26"
          fill="none"
          stroke="#2B2523"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M-30 -76 C-42 -54 -40 -32 -24 -26"
          fill="none"
          stroke={sleeve}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <circle cx="-23" cy="-25" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
        <path
          d="M30 -76 C46 -62 36 -82 14 -92"
          fill="none"
          stroke="#2B2523"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M30 -76 C46 -62 36 -82 14 -92"
          fill="none"
          stroke={sleeve}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="-93" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
      </g>
    );
  }

  // 5. Cozy Overhead Stretch
  if (action === 'stretching') {
    return (
      <g id="character-arms-stretching" className="char-stretch-torso">
        <path
          d="M-28 -78 C-44 -106 -40 -144 -20 -164"
          fill="none"
          stroke="#2B2523"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M-28 -78 C-44 -106 -40 -144 -20 -164"
          fill="none"
          stroke={sleeve}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <circle cx="-19" cy="-165" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
        <path
          d="M28 -78 C44 -106 40 -144 20 -164"
          fill="none"
          stroke="#2B2523"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M28 -78 C44 -106 40 -144 20 -164"
          fill="none"
          stroke={sleeve}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <circle cx="19" cy="-165" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
      </g>
    );
  }

  // 6. Friendly Wave (Contact / Extended Idle)
  if (action === 'extended-wave' || (action === 'presenting' && facing === 'front')) {
    return (
      <g id="character-arms-wave">
        {/* Left arm relaxed */}
        <path
          d="M-29 -76 C-38 -52 -36 -30 -28 -18"
          fill="none"
          stroke="#2B2523"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M-29 -76 C-38 -52 -36 -30 -28 -18"
          fill="none"
          stroke={sleeve}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <circle cx="-27" cy="-16" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />

        {/* Right arm raised & cheerfully waving */}
        <g className="char-wave-arm">
          <path
            d="M28 -78 C46 -92 54 -116 48 -138"
            fill="none"
            stroke="#2B2523"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M28 -78 C46 -92 54 -116 48 -138"
            fill="none"
            stroke={sleeve}
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          <circle cx="48" cy="-140" r="6.2" fill={hand} stroke="#2B2523" strokeWidth="1.6" />
        </g>
      </g>
    );
  }

  // 7. Petting Companion
  if (action === 'petting') {
    return (
      <g id="character-arms-petting">
        <path
          d="M-28 -74 C-34 -50 -32 -28 -24 -16"
          fill="none"
          stroke="#2B2523"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M-28 -74 C-34 -50 -32 -28 -24 -16"
          fill="none"
          stroke={sleeve}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <path
          d="M28 -72 C48 -46 56 -16 62 0"
          fill="none"
          stroke="#2B2523"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M28 -72 C48 -46 56 -16 62 0"
          fill="none"
          stroke={sleeve}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <circle cx="63" cy="2" r="6" fill={hand} stroke="#2B2523" strokeWidth="1.6" />
      </g>
    );
  }

  // 8. Presenting a Zone (Pointing Left at Shelves, or Right at Wardrobe / Wall!)
  if (action === 'presenting' || action === 'try-on') {
    const pointLeft = facing === 'left';
    return (
      <g id="character-arms-presenting">
        {pointLeft ? (
          <>
            <path
              d="M-28 -78 C-48 -90 -60 -106 -64 -118"
              fill="none"
              stroke="#2B2523"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M-28 -78 C-48 -90 -60 -106 -64 -118"
              fill="none"
              stroke={sleeve}
              strokeWidth="10.5"
              strokeLinecap="round"
            />
            <circle cx="-65" cy="-120" r="6" fill={hand} stroke="#2B2523" strokeWidth="1.6" />
            <path
              d="M28 -76 C36 -52 34 -28 28 -16"
              fill="none"
              stroke="#2B2523"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M28 -76 C36 -52 34 -28 28 -16"
              fill="none"
              stroke={sleeve}
              strokeWidth="10.5"
              strokeLinecap="round"
            />
            <circle cx="28" cy="-14" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <path
              d="M-28 -76 C-36 -52 -34 -28 -28 -16"
              fill="none"
              stroke="#2B2523"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M-28 -76 C-36 -52 -34 -28 -28 -16"
              fill="none"
              stroke={sleeve}
              strokeWidth="10.5"
              strokeLinecap="round"
            />
            <circle cx="-28" cy="-14" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
            <path
              d="M28 -78 C48 -90 60 -106 64 -118"
              fill="none"
              stroke="#2B2523"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M28 -78 C48 -90 60 -106 64 -118"
              fill="none"
              stroke={sleeve}
              strokeWidth="10.5"
              strokeLinecap="round"
            />
            <circle cx="65" cy="-120" r="6" fill={hand} stroke="#2B2523" strokeWidth="1.6" />
          </>
        )}
      </g>
    );
  }

  // Default Walking / Relaxed Standing Arms
  return (
    <g id="character-arms-default">
      <path
        d="M-29 -76 C-38 -52 -36 -28 -28 -16"
        fill="none"
        stroke="#2B2523"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M-29 -76 C-38 -52 -36 -28 -28 -16"
        fill="none"
        stroke={sleeve}
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <circle cx="-28" cy="-14" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
      <path
        d="M29 -76 C38 -52 36 -28 28 -16"
        fill="none"
        stroke="#2B2523"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M29 -76 C38 -52 36 -28 28 -16"
        fill="none"
        stroke={sleeve}
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <circle cx="28" cy="-14" r="5.5" fill={hand} stroke="#2B2523" strokeWidth="1.5" />
    </g>
  );
}

/**
 * Standing Legs & Studio Sneakers (Animated During Walk Cycle, Tucked Cleanly Under Desk When Seated).
 */
export function CharacterLegs({ appearance, isWalking, isSeated }: CharacterLegsProps) {
  if (isSeated) {
    // Tucked seated thigh silhouette resting naturally on chair cushion
    return (
      <g id="character-legs-seated">
        <rect
          x="-28"
          y="-6"
          width="56"
          height="16"
          rx="8"
          fill={appearance.pantsColor}
          stroke="#2B2523"
          strokeWidth="1.8"
        />
      </g>
    );
  }

  return (
    <g id="character-legs-standing">
      {/* Left Leg */}
      <g className={isWalking ? 'char-leg-l' : undefined}>
        <rect
          x="-22"
          y="-4"
          width="17"
          height="78"
          rx="8"
          fill={appearance.pantsColor}
          stroke="#2B2523"
          strokeWidth="2"
        />
        {/* Studio Sneaker */}
        <path
          d="M-24 72 H-3 C-1 72 1 82 -3 84 H-26 C-28 82 -26 72 -24 72 Z"
          fill={appearance.shoeColor}
          stroke="#2B2523"
          strokeWidth="1.8"
        />
        <line x1="-25" y1="83" x2="-3" y2="83" stroke="#FBF7F1" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Right Leg */}
      <g className={isWalking ? 'char-leg-r' : undefined}>
        <rect
          x="5"
          y="-4"
          width="17"
          height="78"
          rx="8"
          fill={appearance.pantsColor}
          stroke="#2B2523"
          strokeWidth="2"
        />
        <path
          d="M3 72 H24 C26 72 28 82 24 84 H1 C-1 82 1 72 3 72 Z"
          fill={appearance.shoeColor}
          stroke="#2B2523"
          strokeWidth="1.8"
        />
        <line x1="2" y1="83" x2="24" y2="83" stroke="#FBF7F1" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  );
}
