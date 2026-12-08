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
 * Layer 1 — Sculpted Soft-3D Achievement Wall (Back Center):
 * - 3 Mitered Brushed-Gold Gallery Frames w/ Recessed Mat Shadows & Glass Shimmer
 * - 3D Oak Trophy Ledge holding Sculpted Metallic ICPC Chalice, Frosted Crystal Award & Embossed Ribbon Medal
 * - Recessed 3D Corkboard w/ Curled-Corner Shaded Sticky Notes & Glossy Domed Pushpins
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
      aria-label="Achievement Wall: Gold-framed research papers, 3D trophy ledge, and milestone sticky-note corkboard. Click to inspect."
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
          subtitle: 'Published papers, 3D trophy ledge & milestone sticky notes',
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

      {/* ==================== 3 MITERED 3D BRUSHED-GOLD FRAMES ==================== */}
      {/* Frame 1 (Left Portrait — Published Paper) */}
      <g filter="url(#soft-shadow-md)">
        <rect x="685" y="117" width="90" height="100" rx="3.5" fill="url(#mat-gold-metallic)" stroke="#7A5219" strokeWidth="1" strokeOpacity="0.55" />
        {/* Recessed archival mat + inner bevel depth */}
        <rect x="692" y="124" width="76" height="86" fill="#FCF9F4" stroke="#B6A590" strokeWidth="1.2" />
        <rect x="693.5" y="125.5" width="73" height="4" fill="#2B2523" opacity="0.07" />
        {/* Document layout */}
        <rect x="702" y="135" width="56" height="5" rx="1.5" fill="#2B2523" opacity="0.78" />
        <rect x="702" y="146" width="44" height="3.5" rx="1" fill="#8C5A3C" opacity="0.58" />
        <rect x="702" y="156" width="56" height="3" rx="1" fill="#C9BAA7" />
        <rect x="702" y="163" width="52" height="3" rx="1" fill="#C9BAA7" />
        <rect x="702" y="170" width="46" height="3" rx="1" fill="#C9BAA7" />
        {/* 3D Embossed Wax & Gold Seal */}
        <circle cx="750" cy="192" r="7.5" fill="url(#mat-terracotta-cyl)" />
        <circle cx="750" cy="192" r="4" fill="url(#mat-gold-cylinder)" />
        {/* Subtle static diagonal glass sheen */}
        <polygon points="692,124 726,124 692,174" fill="#FFFFFF" opacity="0.22" pointerEvents="none" />
        <g clipPath="url(#award-frame-clip-1)" pointerEvents="none">
          <polygon points="672,124 696,124 676,210 652,210" fill="#FFFFFF" opacity="0.52" className="frame-sheen-1" />
        </g>
      </g>

      {/* Frame 2 (Center Featured Landscape — DJournal / Flagship Honor) */}
      <g filter="url(#soft-shadow-md)">
        <rect x="795" y="107" width="140" height="104" rx="4" fill="url(#mat-gold-metallic)" stroke="#7A5219" strokeWidth="1.1" strokeOpacity="0.55" />
        <rect x="802" y="114" width="126" height="90" fill="#FCF9F4" stroke="#B6A590" strokeWidth="1.2" />
        <rect x="803.5" y="115.5" width="123" height="4.5" fill="#2B2523" opacity="0.07" />
        <rect x="810" y="122" width="110" height="74" fill="none" stroke="#E8DCCB" strokeWidth="1.4" />
        <rect x="832" y="131" width="66" height="6" rx="2" fill="url(#mat-teal-gloss)" />
        <rect x="822" y="143" width="86" height="3.5" rx="1" fill="#8C5A3C" opacity="0.6" />
        <rect x="828" y="152" width="74" height="3" rx="1" fill="#C9BAA7" />
        <rect x="834" y="159" width="62" height="3" rx="1" fill="#C9BAA7" />
        {/* 3D Gold Rosette Emblem */}
        <circle cx="865" cy="180" r="9" fill="url(#mat-gold-cylinder)" />
        <circle cx="865" cy="180" r="4.8" fill="url(#mat-terracotta-cyl)" />
        <polygon points="802,114 846,114 802,172" fill="#FFFFFF" opacity="0.22" pointerEvents="none" />
        <g clipPath="url(#award-frame-clip-2)" pointerEvents="none">
          <polygon points="775,114 805,114 785,204 755,204" fill="#FFFFFF" opacity="0.55" className="frame-sheen-2" />
        </g>
      </g>

      {/* Frame 3 (Right Portrait — Research / Academic Honor) */}
      <g filter="url(#soft-shadow-md)">
        <rect x="955" y="117" width="90" height="100" rx="3.5" fill="url(#mat-gold-metallic)" stroke="#7A5219" strokeWidth="1" strokeOpacity="0.55" />
        <rect x="962" y="124" width="76" height="86" fill="#FCF9F4" stroke="#B6A590" strokeWidth="1.2" />
        <rect x="963.5" y="125.5" width="73" height="4" fill="#2B2523" opacity="0.07" />
        <rect x="972" y="135" width="56" height="5" rx="1.5" fill="#2B2523" opacity="0.78" />
        <rect x="972" y="146" width="46" height="3.5" rx="1" fill="#1F7A7A" opacity="0.8" />
        <rect x="972" y="156" width="56" height="3" rx="1" fill="#C9BAA7" />
        <rect x="972" y="163" width="48" height="3" rx="1" fill="#C9BAA7" />
        <circle cx="1000" cy="189" r="7.5" fill="url(#mat-leaf-3d)" />
        <circle cx="1000" cy="189" r="3.5" fill="url(#mat-gold-cylinder)" />
        <polygon points="962,124 996,124 962,174" fill="#FFFFFF" opacity="0.22" pointerEvents="none" />
        <g clipPath="url(#award-frame-clip-3)" pointerEvents="none">
          <polygon points="942,124 966,124 946,210 922,210" fill="#FFFFFF" opacity="0.52" className="frame-sheen-3" />
        </g>
      </g>

      {/* ==================== 3D FLOATING OAK TROPHY LEDGE & SCULPTED PRIZES ==================== */}
      <g id="award-trophy-ledge">
        {/* 3D Floating Oak Ledge */}
        <g filter="url(#soft-shadow-md)">
          <polygon points="682,336 892,336 896,341 678,341" fill="url(#mat-oak-frame)" />
          <rect x="678" y="341" width="218" height="8" rx="2" fill="url(#mat-walnut-front)" />
          <line x1="680" y1="341.5" x2="894" y2="341.5" stroke="#F8E2C4" strokeWidth="1.2" opacity="0.65" />
        </g>

        {/* Prize 1: Turned 3D Metallic Gold ICPC Chalice Cup */}
        <g filter="url(#soft-shadow-sm)">
          <ellipse cx="730" cy="338" rx="16" ry="3" fill="#221710" opacity="0.3" />
          {/* Beveled glossy mahogany base + tiny brass plate */}
          <polygon points="714,337 746,337 743,327 717,327" fill="url(#mat-walnut-front)" />
          <rect x="723" y="330" width="14" height="4" rx="0.8" fill="url(#mat-gold-metallic)" />
          {/* Turned metallic stem */}
          <path d="M726 327 Q730 321 726 315 H734 Q730 321 734 327 Z" fill="url(#mat-gold-cylinder)" />
          {/* Sculpted 3D handles */}
          <path d="M715 297 C705 297 705 312 718 311" fill="none" stroke="url(#mat-gold-metallic)" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M745 297 C755 297 755 312 742 311" fill="none" stroke="url(#mat-gold-metallic)" strokeWidth="2.8" strokeLinecap="round" />
          {/* Turned metallic cup bowl */}
          <path d="M713 292 H747 L742 314 C740 320 720 320 718 314 Z" fill="url(#mat-gold-cylinder)" />
          {/* Cup rim + gleaming white highlight */}
          <ellipse cx="730" cy="292" rx="17" ry="3.2" fill="#FFF2C2" stroke="#B67F30" strokeWidth="0.9" />
          <path d="M723 297 L725 313" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
        </g>

        {/* Prize 2: Bevel-Cut Frosted 3D Crystal Obelisk Award (FTFL / Dean's List) */}
        <g filter="url(#soft-shadow-sm)">
          <ellipse cx="791" cy="338" rx="17" ry="3" fill="#221710" opacity="0.28" />
          <polygon points="773,337 809,337 806,329 776,329" fill="url(#mat-walnut-front)" />
          {/* Main frosted crystal front facet */}
          <polygon points="779,293 801,288 805,329 776,329" fill="url(#mat-crystal-award)" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.8" />
          {/* Side specular glass bevel */}
          <polygon points="801,288 807,292 809,329 805,329" fill="#2A8C96" opacity="0.72" />
          {/* Floating etched gold star emblem */}
          <circle cx="790" cy="307" r="5.5" fill="url(#mat-gold-cylinder)" />
          <line x1="783" y1="319" x2="797" y2="319" stroke="#155858" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          <line x1="782" y1="296" x2="780" y2="324" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        </g>

        {/* Prize 3: Layered 3D Grosgrain Ribbon & Embossed Gold Medal */}
        <g filter="url(#soft-shadow-sm)">
          <line x1="854" y1="274" x2="845" y2="303" stroke="#1F7A7A" strokeWidth="5" strokeLinecap="round" />
          <line x1="854" y1="274" x2="863" y2="303" stroke="#C86D51" strokeWidth="5" strokeLinecap="round" />
          {/* Brass wall peg */}
          <circle cx="854" cy="274" r="3.4" fill="url(#mat-gold-metallic)" />
          {/* Embossed 3D Metallic Gold Medallion */}
          <circle cx="854" cy="312" r="12" fill="url(#mat-gold-cylinder)" stroke="#8F5F1E" strokeWidth="0.9" />
          <circle cx="854" cy="312" r="8.2" fill="none" stroke="#FFF4D2" strokeWidth="1.2" opacity="0.85" />
          <polygon
            points="854,306 855.8,310 860,310.5 856.8,313.2 857.6,317.4 854,315.4 850.4,317.4 851.2,313.2 848,310.5 852.2,310"
            fill="#FFF7DC"
          />
        </g>
      </g>

      {/* ==================== 3D RECESSED CORKBOARD & CURLED STICKY NOTES ==================== */}
      <g id="award-corkboard" filter="url(#soft-shadow-md)">
        {/* Mitered 3D Oak Frame */}
        <rect x="916" y="234" width="154" height="122" rx="5" fill="url(#mat-oak-frame)" stroke="#6A412A" strokeWidth="1.1" strokeOpacity="0.45" />
        {/* Recessed Cork Surface + Inner Top/Left Frame Shadow */}
        <rect x="924" y="242" width="138" height="106" rx="2.5" fill="url(#mat-cork-3d)" />
        <rect x="924" y="242" width="138" height="5" fill="#4A2B18" opacity="0.18" />
        <rect x="924" y="242" width="5" height="106" fill="#4A2B18" opacity="0.14" />

        {/* 5 Dimensional Curled-Corner Sticky Notes w/ Glossy 3D Domed Pushpins */}
        <g className="sticky-note" filter="url(#soft-shadow-sm)">
          <g transform="rotate(-4 950 274)">
            <path d="M934 254 H968 V282 Q967 288 960 288 H934 Z" fill="url(#mat-paper-sticky-yellow)" />
            <line x1="940" y1="268" x2="962" y2="268" stroke="#6C605A" strokeWidth="1.5" opacity="0.7" />
            <line x1="940" y1="275" x2="958" y2="275" stroke="#6C605A" strokeWidth="1.3" opacity="0.55" />
            {/* 3D Glossy Pushpin */}
            <circle cx="951" cy="259" r="3.4" fill="url(#mat-terracotta-cyl)" />
            <circle cx="950" cy="257.8" r="1.1" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>

        <g className="sticky-note" filter="url(#soft-shadow-sm)">
          <g transform="rotate(3 996 270)">
            <path d="M979 252 H1013 V280 Q1012 286 1005 286 H979 Z" fill="url(#mat-paper-sticky-teal)" />
            <line x1="985" y1="266" x2="1006" y2="266" stroke="#155858" strokeWidth="1.5" opacity="0.7" />
            <line x1="985" y1="273" x2="1001" y2="273" stroke="#155858" strokeWidth="1.3" opacity="0.55" />
            <circle cx="996" cy="257" r="3.4" fill="url(#mat-teal-gloss)" />
            <circle cx="995" cy="255.8" r="1.1" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>

        <g className="sticky-note" filter="url(#soft-shadow-sm)">
          <g transform="rotate(-2 1038 274)">
            <path d="M1021 256 H1053 V282 Q1052 288 1045 288 H1021 Z" fill="url(#mat-paper-sticky-blush)" />
            <line x1="1027" y1="269" x2="1046" y2="269" stroke="#6C605A" strokeWidth="1.5" opacity="0.7" />
            <line x1="1027" y1="276" x2="1042" y2="276" stroke="#6C605A" strokeWidth="1.3" opacity="0.55" />
            <circle cx="1037" cy="261" r="3.4" fill="url(#mat-terracotta-cyl)" />
            <circle cx="1036" cy="259.8" r="1.1" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>

        <g className="sticky-note" filter="url(#soft-shadow-sm)">
          <g transform="rotate(4 968 318)">
            <path d="M950 300 H986 V328 Q985 334 978 334 H950 Z" fill="url(#mat-paper-sticky-sage)" />
            <line x1="956" y1="314" x2="979" y2="314" stroke="#4E6B4C" strokeWidth="1.5" opacity="0.7" />
            <line x1="956" y1="321" x2="973" y2="321" stroke="#4E6B4C" strokeWidth="1.3" opacity="0.55" />
            <circle cx="968" cy="305" r="3.4" fill="url(#mat-teal-gloss)" />
            <circle cx="967" cy="303.8" r="1.1" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>

        <g className="sticky-note" filter="url(#soft-shadow-sm)">
          <g transform="rotate(-3 1022 318)">
            <path d="M1004 301 H1042 V329 Q1041 335 1034 335 H1004 Z" fill="#FFFDF9" />
            <line x1="1010" y1="315" x2="1034" y2="315" stroke="#8C5A3C" strokeWidth="1.5" opacity="0.7" />
            <line x1="1010" y1="322" x2="1028" y2="322" stroke="#8C5A3C" strokeWidth="1.3" opacity="0.55" />
            <circle cx="1023" cy="306" r="3.4" fill="url(#mat-gold-cylinder)" />
            <circle cx="1022" cy="304.8" r="1.1" fill="#FFFFFF" opacity="0.85" />
          </g>
        </g>
      </g>

      {/* Subtle ambient depth accent on wall depending on lighting */}
      <g opacity={lighting.isNightMood ? 0.14 : 0} pointerEvents="none">
        <rect x="680" y="102" width="396" height="258" rx="8" fill="#FFE2A8" filter="url(#shaft-soft-blur)" />
      </g>
    </g>
  );
}
