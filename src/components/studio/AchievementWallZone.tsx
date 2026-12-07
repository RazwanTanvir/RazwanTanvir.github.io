import type { CameraFocusId } from '../../engine/cameraPresets';
import type { StudioLightingState } from '../../engine/lightingEngine';
import type { HoverHandler } from './types';

interface AchievementWallZoneProps {
  lighting: StudioLightingState;
  activeFocus: CameraFocusId;
  onSelectFocus: (focus: CameraFocusId) => void;
  onHover: HoverHandler;
}

/**
 * Layer 1 — Back Center Feature Wall (Directly Above Desk Monitors):
 * - 3 Brushed-Gold Matted Frames (Publications & Major Awards) w/ sequential glass shimmer
 * - Floating Oak Trophy Ledge (ICPC Cup, FTFL Plaque, Hanging Ribbon Medal)
 * - Framed Corkboard w/ 5 Playful Wobbling Pastel Sticky Notes
 */
export function AchievementWallZone({
  lighting,
  activeFocus,
  onSelectFocus,
  onHover,
}: AchievementWallZoneProps) {
  const isWallFocused = activeFocus === 'wall';

  return (
    <g
      id="studio-achievement-wall"
      role="button"
      tabIndex={0}
      aria-label="Achievement Wall: Gold-framed research papers, trophy ledge, and milestone sticky-note corkboard. Click to inspect."
      className={`studio-interactive ${isWallFocused ? 'award-wall-focused' : ''}`}
      onClick={() => onSelectFocus(isWallFocused ? 'full' : 'wall')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectFocus(isWallFocused ? 'full' : 'wall');
        }
      }}
      onMouseMove={(e) =>
        onHover({
          title: 'Achievement Wall',
          subtitle: 'Published papers, ICPC trophy ledge & milestone sticky notes',
          badge: 'Zone 4',
          clientX: e.clientX,
          clientY: e.clientY,
        })
      }
      onMouseLeave={() => onHover(null)}
    >
      <defs>
        <clipPath id="award-frame-clip-1">
          <rect x="692" y="124" width="76" height="86" />
        </clipPath>
        <clipPath id="award-frame-clip-2">
          <rect x="802" y="114" width="126" height="90" />
        </clipPath>
        <clipPath id="award-frame-clip-3">
          <rect x="962" y="124" width="76" height="86" />
        </clipPath>
      </defs>

      {/* ==================== 3 GOLD-FRAMED AWARDS & PAPERS ==================== */}
      {/* Frame 1 (Left Portrait — Published Paper) */}
      <g>
        <rect
          x={685 + lighting.shadowDx * 0.22}
          y={117 + lighting.shadowDy * 0.25}
          width="90"
          height="100"
          rx="3"
          fill={lighting.shadowColor}
        />
        <rect x="685" y="117" width="90" height="100" rx="3" fill="#D4A359" stroke="#2B2523" strokeWidth="1.8" />
        <rect x="692" y="124" width="76" height="86" fill="#FBF7F1" stroke="#B6843D" strokeWidth="1" />
        {/* Miniature paper layout */}
        <rect x="702" y="135" width="56" height="5" rx="1.5" fill="#2B2523" opacity="0.72" />
        <rect x="702" y="146" width="44" height="3.5" rx="1" fill="#8C5A3C" opacity="0.55" />
        <rect x="702" y="156" width="56" height="3" rx="1" fill="#C9BAA7" />
        <rect x="702" y="163" width="52" height="3" rx="1" fill="#C9BAA7" />
        <rect x="702" y="170" width="46" height="3" rx="1" fill="#C9BAA7" />
        {/* Tiny gold ribbon seal */}
        <circle cx="750" cy="192" r="7" fill="#C86D51" stroke="#2B2523" strokeWidth="1" />
        <circle cx="750" cy="192" r="3.5" fill="#F4B860" />
        {/* Glass shimmer */}
        <g clipPath="url(#award-frame-clip-1)" pointerEvents="none">
          <polygon
            points="672,124 696,124 676,210 652,210"
            fill="#FFFFFF"
            opacity="0.45"
            className="frame-sheen-1"
          />
        </g>
      </g>

      {/* Frame 2 (Center Featured Landscape — DJournal / Flagship Honor) */}
      <g>
        <rect
          x={795 + lighting.shadowDx * 0.22}
          y={107 + lighting.shadowDy * 0.25}
          width="140"
          height="104"
          rx="3"
          fill={lighting.shadowColor}
        />
        <rect x="795" y="107" width="140" height="104" rx="3" fill="#D4A359" stroke="#2B2523" strokeWidth="2" />
        <rect x="802" y="114" width="126" height="90" fill="#FBF7F1" stroke="#B6843D" strokeWidth="1.2" />
        <rect x="809" y="121" width="112" height="76" fill="none" stroke="#E8DCCB" strokeWidth="1.4" />
        {/* Decorative Header & Citation Graphic */}
        <rect x="832" y="131" width="66" height="6" rx="2" fill="#1F7A7A" />
        <rect x="822" y="143" width="86" height="3.5" rx="1" fill="#8C5A3C" opacity="0.6" />
        <rect x="828" y="152" width="74" height="3" rx="1" fill="#C9BAA7" />
        <rect x="834" y="159" width="62" height="3" rx="1" fill="#C9BAA7" />
        {/* Gold rosette emblem */}
        <circle cx="865" cy="180" r="8.5" fill="#F4B860" stroke="#2B2523" strokeWidth="1.1" />
        <circle cx="865" cy="180" r="4.5" fill="#C86D51" />
        <g clipPath="url(#award-frame-clip-2)" pointerEvents="none">
          <polygon
            points="775,114 805,114 785,204 755,204"
            fill="#FFFFFF"
            opacity="0.48"
            className="frame-sheen-2"
          />
        </g>
      </g>

      {/* Frame 3 (Right Portrait — Research / Academic Honor) */}
      <g>
        <rect
          x={955 + lighting.shadowDx * 0.22}
          y={117 + lighting.shadowDy * 0.25}
          width="90"
          height="100"
          rx="3"
          fill={lighting.shadowColor}
        />
        <rect x="955" y="117" width="90" height="100" rx="3" fill="#D4A359" stroke="#2B2523" strokeWidth="1.8" />
        <rect x="962" y="124" width="76" height="86" fill="#FBF7F1" stroke="#B6843D" strokeWidth="1" />
        <rect x="972" y="135" width="56" height="5" rx="1.5" fill="#2B2523" opacity="0.72" />
        <rect x="972" y="146" width="46" height="3.5" rx="1" fill="#1F7A7A" opacity="0.75" />
        <rect x="972" y="156" width="56" height="3" rx="1" fill="#C9BAA7" />
        <rect x="972" y="163" width="48" height="3" rx="1" fill="#C9BAA7" />
        <circle cx="1000" cy="189" r="7" fill="#6E8B6B" stroke="#2B2523" strokeWidth="1" />
        <g clipPath="url(#award-frame-clip-3)" pointerEvents="none">
          <polygon
            points="942,124 966,124 946,210 922,210"
            fill="#FFFFFF"
            opacity="0.45"
            className="frame-sheen-3"
          />
        </g>
      </g>

      {/* ==================== FLOATING OAK TROPHY LEDGE ==================== */}
      <g id="award-trophy-ledge">
        {/* Shadow beneath ledge */}
        <rect x="686" y="346" width="206" height="12" rx="2" fill={lighting.shadowColor} />
        {/* Floating Oak Ledge */}
        <rect x="682" y="336" width="210" height="11" rx="2.5" fill="#A67251" stroke="#2B2523" strokeWidth="1.6" />
        <line x1="686" y1="338" x2="888" y2="338" stroke="#DAB58C" strokeWidth="1.5" />

        {/* Trophy 1: Sculpted Brass ICPC Cup */}
        <g>
          <rect x="716" y="328" width="28" height="8" rx="1.5" fill="#4A403C" stroke="#2B2523" strokeWidth="1.2" />
          <rect x="726" y="317" width="8" height="11" fill="#D4A359" stroke="#2B2523" strokeWidth="1.2" />
          <path
            d="M715 294 H745 L741 314 C740 319 720 319 719 314 Z"
            fill="#F4B860"
            stroke="#2B2523"
            strokeWidth="1.5"
          />
          <path d="M715 299 C707 299 707 310 718 310" fill="none" stroke="#D4A359" strokeWidth="2.4" />
          <path d="M745 299 C753 299 753 310 742 310" fill="none" stroke="#D4A359" strokeWidth="2.4" />
        </g>

        {/* Trophy 2: Modern Acrylic & Teal Award Plaque (FTFL / Dean's List) */}
        <g>
          <rect x="774" y="329" width="32" height="7" rx="1.5" fill="#6A412A" stroke="#2B2523" strokeWidth="1.2" />
          <polygon points="779,296 801,292 804,329 776,329" fill="#D7EDED" stroke="#1F7A7A" strokeWidth="1.6" />
          <circle cx="790" cy="308" r="5" fill="#F4B860" />
          <line x1="783" y1="319" x2="797" y2="319" stroke="#1F7A7A" strokeWidth="1.8" />
        </g>

        {/* Trophy 3: Hanging Ribbon Medal */}
        <g>
          <line x1="854" y1="274" x2="846" y2="302" stroke="#1F7A7A" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="854" y1="274" x2="862" y2="302" stroke="#C86D51" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="854" cy="274" r="3" fill="#2B2523" />
          <circle cx="854" cy="311" r="11" fill="#F4B860" stroke="#2B2523" strokeWidth="1.5" />
          <circle cx="854" cy="311" r="6" fill="#EDD095" />
        </g>
      </g>

      {/* ==================== FRAMED MILESTONE CORKBOARD ==================== */}
      <g id="award-corkboard">
        <rect
          x={916 + lighting.shadowDx * 0.2}
          y={234 + lighting.shadowDy * 0.24}
          width="154"
          height="122"
          rx="4"
          fill={lighting.shadowColor}
        />
        {/* Oak outer frame */}
        <rect x="916" y="234" width="154" height="122" rx="4" fill="#A67251" stroke="#2B2523" strokeWidth="1.8" />
        {/* Warm natural cork interior */}
        <rect x="924" y="242" width="138" height="106" rx="2" fill="#CFA173" stroke="#7A4C32" strokeWidth="1.2" />

        {/* Subtle cork texture dots */}
        <g fill="#A8764A" opacity="0.45">
          <circle cx="938" cy="256" r="1.2" />
          <circle cx="984" cy="252" r="1.1" />
          <circle cx="1044" cy="260" r="1.3" />
          <circle cx="950" cy="336" r="1.2" />
          <circle cx="1018" cy="338" r="1.1" />
        </g>

        {/* 5 Playfully Tilted Wobbling Sticky Notes */}
        <g className="sticky-note">
          <g transform="rotate(-4 950 274)">
            <rect x="934" y="254" width="34" height="34" rx="2" fill="#FBE4A0" stroke="#2B2523" strokeWidth="1.2" />
            <line x1="940" y1="268" x2="962" y2="268" stroke="#6C605A" strokeWidth="1.6" />
            <line x1="940" y1="275" x2="958" y2="275" stroke="#6C605A" strokeWidth="1.4" />
            <circle cx="951" cy="258" r="2.8" fill="#C86D51" stroke="#2B2523" strokeWidth="0.8" />
          </g>
        </g>

        <g className="sticky-note">
          <g transform="rotate(3 996 270)">
            <rect x="979" y="252" width="34" height="34" rx="2" fill="#D7EDED" stroke="#2B2523" strokeWidth="1.2" />
            <line x1="985" y1="266" x2="1006" y2="266" stroke="#155858" strokeWidth="1.6" />
            <line x1="985" y1="273" x2="1001" y2="273" stroke="#155858" strokeWidth="1.4" />
            <circle cx="996" cy="256" r="2.8" fill="#1F7A7A" stroke="#2B2523" strokeWidth="0.8" />
          </g>
        </g>

        <g className="sticky-note">
          <g transform="rotate(-2 1038 274)">
            <rect x="1021" y="256" width="32" height="32" rx="2" fill="#F5CFC2" stroke="#2B2523" strokeWidth="1.2" />
            <line x1="1027" y1="269" x2="1046" y2="269" stroke="#6C605A" strokeWidth="1.6" />
            <line x1="1027" y1="276" x2="1042" y2="276" stroke="#6C605A" strokeWidth="1.4" />
            <circle cx="1037" cy="260" r="2.8" fill="#C86D51" stroke="#2B2523" strokeWidth="0.8" />
          </g>
        </g>

        <g className="sticky-note">
          <g transform="rotate(4 968 318)">
            <rect x="950" y="300" width="36" height="34" rx="2" fill="#DCE9D5" stroke="#2B2523" strokeWidth="1.2" />
            <line x1="956" y1="314" x2="979" y2="314" stroke="#4E6B4C" strokeWidth="1.6" />
            <line x1="956" y1="321" x2="973" y2="321" stroke="#4E6B4C" strokeWidth="1.4" />
            <circle cx="968" cy="304" r="2.8" fill="#1F7A7A" stroke="#2B2523" strokeWidth="0.8" />
          </g>
        </g>

        <g className="sticky-note">
          <g transform="rotate(-3 1022 318)">
            <rect x="1004" y="301" width="38" height="34" rx="2" fill="#FBF7F1" stroke="#2B2523" strokeWidth="1.2" />
            <line x1="1010" y1="315" x2="1034" y2="315" stroke="#8C5A3C" strokeWidth="1.6" />
            <line x1="1010" y1="322" x2="1028" y2="322" stroke="#8C5A3C" strokeWidth="1.4" />
            <circle cx="1023" cy="305" r="2.8" fill="#F4B860" stroke="#2B2523" strokeWidth="0.8" />
          </g>
        </g>
      </g>
    </g>
  );
}
