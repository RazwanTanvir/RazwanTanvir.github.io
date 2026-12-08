import type { StudioLightingState } from '../../engine/lightingEngine';

interface RoomShellProps {
  lighting: StudioLightingState;
}

/**
 * Layer 1 architectural shell of the 1600x900 2.5D elevated 3/4 Home Studio:
 * - Ceiling soffit & crown molding
 * - Back plaster wall + angled left/right walls with corner ambient occlusion
 * - Perspective walnut plank floor + painted cream baseboards
 * - Woven terracotta/oat/teal geometric kilim rug grounding the center desk
 */
export function RoomShell({ lighting }: RoomShellProps) {
  return (
    <g id="room-shell">
      <defs>
        {/* Subtle vertical warm plaster wall gradient */}
        <linearGradient id="wall-back-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9F3EA" />
          <stop offset="65%" stopColor="#F4EBDF" />
          <stop offset="100%" stopColor="#EADFD0" />
        </linearGradient>

        <linearGradient id="wall-left-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6D8C6" />
          <stop offset="80%" stopColor="#EFE4D6" />
          <stop offset="100%" stopColor="#E2D3BF" />
        </linearGradient>

        <linearGradient id="wall-right-grad" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#E2D3C0" />
          <stop offset="78%" stopColor="#ECE1D2" />
          <stop offset="100%" stopColor="#DFD0BC" />
        </linearGradient>

        {/* Warm hardwood walnut floor gradient */}
        <linearGradient id="floor-walnut-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9C6A4A" />
          <stop offset="35%" stopColor="#8E5C3E" />
          <stop offset="100%" stopColor="#774A30" />
        </linearGradient>

        {/* Soft ambient occlusion along wall-floor seam */}
        <linearGradient id="floor-ao-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2B2523" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2B2523" stopOpacity="0" />
        </linearGradient>

        {/* Subtle wall corner shadow gradients */}
        <linearGradient id="corner-ao-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2B2523" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#2B2523" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="corner-ao-right" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#2B2523" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#2B2523" stopOpacity="0" />
        </linearGradient>

        {/* Window opening cutout mask on back wall so Layer 0 sky shines through cleanly */}
        <mask id="back-wall-window-cutout">
          <rect x="0" y="0" width="1600" height="900" fill="#ffffff" />
          <rect x="290" y="124" width="240" height="276" fill="#000000" />
        </mask>
      </defs>

      {/* Ceiling Soffit */}
      <polygon points="0,0 1600,0 1370,65 230,65" fill="#EFE6D8" />
      <line x1="0" y1="0" x2="230" y2="65" stroke="#2B2523" strokeWidth="1.5" strokeOpacity="0.22" />
      <line x1="1600" y1="0" x2="1370" y2="65" stroke="#2B2523" strokeWidth="1.5" strokeOpacity="0.22" />

      {/* Back Plaster Wall (with window aperture cut out for true Layer 0 parallax!) */}
      <g mask="url(#back-wall-window-cutout)">
        <rect x="230" y="65" width="1140" height="540" fill="url(#wall-back-grad)" />
        {/* Subtle horizontal plaster picture-rail molding */}
        <rect x="230" y="65" width="1140" height="10" fill="#FBF7F1" />
        <line x1="230" y1="75" x2="1370" y2="75" stroke="#2B2523" strokeWidth="1.2" strokeOpacity="0.14" />

        {/* Subtle wall corner AO */}
        <rect x="230" y="65" width="38" height="540" fill="url(#corner-ao-left)" />
        <rect x="1332" y="65" width="38" height="540" fill="url(#corner-ao-right)" />

        {/* Small realistic wall electrical outlet low behind desk */}
        <g opacity="0.55">
          <rect x="632" y="548" width="18" height="26" rx="3" fill="#FBF7F1" stroke="#2B2523" strokeWidth="1.2" />
          <circle cx="641" cy="556" r="2" fill="#6C605A" />
          <circle cx="641" cy="566" r="2" fill="#6C605A" />
        </g>
      </g>

      {/* Left Angled Wall */}
      <polygon points="0,0 230,65 230,605 0,775" fill="url(#wall-left-grad)" />
      {/* Right Angled Wall */}
      <polygon points="1600,0 1370,65 1370,605 1600,775" fill="url(#wall-right-grad)" />

      {/* Wall Vertical Corner Seams */}
      <line x1="230" y1="65" x2="230" y2="605" stroke="#2B2523" strokeWidth="1.6" strokeOpacity="0.22" />
      <line x1="1370" y1="65" x2="1370" y2="605" stroke="#2B2523" strokeWidth="1.6" strokeOpacity="0.22" />

      {/* Architectural Wall Zone Signage (Helps Visitors Navigate Instantly Without Hovering) */}
      <g id="studio-wall-zone-labels" pointerEvents="none" style={{ userSelect: 'none' }}>
        {/* Left Wall: PROJECTS (Perspective-aligned to left angled wall slope) */}
        <g transform="translate(114, 128) skewY(11)">
          <rect
            x="-58"
            y="-17"
            width="116"
            height="24"
            rx="6"
            fill="#FBF7F1"
            fillOpacity="0.82"
            stroke="#8C5A3C"
            strokeWidth="1.3"
          />
          <text
            x="0"
            y="-1"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="2"
            fontFamily="var(--font-display)"
            fill="#2B2523"
          >
            PROJECTS
          </text>
        </g>

        {/* Left Wall Lower: RESEARCH & NOTES above Bookshelf */}
        <g transform="translate(102, 488) skewY(-7)">
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="1.6"
            fontFamily="var(--font-mono)"
            fill="#6A412A"
            opacity="0.88"
          >
            RESEARCH · NOTES
          </text>
        </g>

        {/* Back Wall Left: STUDIO CLOCK below Analog Wall Clock */}
        <text
          x="605"
          y="251"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.3"
          fontFamily="var(--font-mono)"
          fill="#6A412A"
          opacity="0.85"
        >
          DRAG CLOCK
        </text>

        {/* Back Wall Center: ACHIEVEMENTS & AWARDS above Gold Frames */}
        <g>
          <line x1="688" y1="92" x2="742" y2="92" stroke="#C79A6B" strokeWidth="1.6" strokeLinecap="round" />
          <text
            x="865"
            y="96"
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            letterSpacing="2.4"
            fontFamily="var(--font-display)"
            fill="#4A403C"
          >
            ACHIEVEMENTS &amp; AWARDS
          </text>
          <line x1="988" y1="92" x2="1042" y2="92" stroke="#C79A6B" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Back Wall Right: CAREER TIMELINE above Whiteboard */}
        <text
          x="1221"
          y="116"
          textAnchor="middle"
          fontSize="12.5"
          fontWeight="700"
          letterSpacing="2"
          fontFamily="var(--font-display)"
          fill="#4A403C"
        >
          CAREER TIMELINE
        </text>

        {/* Right Wall: SKILLS (Perspective-aligned above Mid-Century Wardrobe) */}
        <g transform="translate(1472, 102) skewY(-12)">
          <rect
            x="-52"
            y="-17"
            width="104"
            height="24"
            rx="6"
            fill="#FBF7F1"
            fillOpacity="0.82"
            stroke="#8C5A3C"
            strokeWidth="1.3"
          />
          <text
            x="0"
            y="-1"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="2.2"
            fontFamily="var(--font-display)"
            fill="#2B2523"
          >
            SKILLS
          </text>
        </g>
      </g>

      {/* Hardwood Perspective Floor */}
      <polygon
        points="230,605 1370,605 1600,775 1600,900 0,900 0,775"
        fill="url(#floor-walnut-grad)"
      />

      {/* Perspective Hardwood Plank Grooves converging toward vanishing point (800, 310) */}
      <g stroke="#54321E" strokeWidth="1.3" strokeOpacity="0.34">
        <line x1="270" y1="605" x2="36" y2="900" />
        <line x1="365" y1="605" x2="195" y2="900" />
        <line x1="465" y1="605" x2="365" y2="900" />
        <line x1="570" y1="605" x2="538" y2="900" />
        <line x1="680" y1="605" x2="712" y2="900" />
        <line x1="800" y1="605" x2="885" y2="900" />
        <line x1="920" y1="605" x2="1058" y2="900" />
        <line x1="1030" y1="605" x2="1235" y2="900" />
        <line x1="1135" y1="605" x2="1405" y2="900" />
        <line x1="1235" y1="605" x2="1564" y2="900" />

        {/* Subtle staggered horizontal board joints */}
        <line x1="185" y1="646" x2="1415" y2="646" strokeOpacity="0.16" />
        <line x1="115" y1="702" x2="1485" y2="702" strokeOpacity="0.16" />
        <line x1="35" y1="768" x2="1565" y2="768" strokeOpacity="0.16" />
        <line x1="0" y1="842" x2="1600" y2="842" strokeOpacity="0.16" />
      </g>

      {/* Floor Ambient Occlusion Strip along Back Wall */}
      <polygon points="230,605 1370,605 1396,626 204,626" fill="url(#floor-ao-grad)" />

      {/* Painted Cream Baseboards (Back, Left, Right) */}
      <g>
        {/* Back Baseboard */}
        <rect x="230" y="587" width="1140" height="18" fill="#FBF7F1" stroke="#2B2523" strokeWidth="1.4" strokeOpacity="0.32" />
        <line x1="230" y1="591" x2="1370" y2="591" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.8" />
        {/* Left Angled Baseboard */}
        <polygon points="0,752 230,587 230,605 0,775" fill="#F2E9DC" stroke="#2B2523" strokeWidth="1.4" strokeOpacity="0.32" />
        {/* Right Angled Baseboard */}
        <polygon points="1370,587 1600,752 1600,775 1370,605" fill="#EFE5D8" stroke="#2B2523" strokeWidth="1.4" strokeOpacity="0.32" />
      </g>

      {/* Woven Geometric Terracotta / Oat / Teal Kilim Rug */}
      <g id="studio-kilim-rug">
        {/* Rug subtle contact shadow */}
        <polygon
          points="428,666 1172,666 1246,869 354,869"
          fill="#2B2523"
          opacity={lighting.isNightMood ? 0.34 : 0.16}
        />
        {/* Outer Warm Cream Fringe Trim */}
        <polygon
          points="420,662 1180,662 1252,862 348,862"
          fill="#EFE6D8"
          stroke="#2B2523"
          strokeWidth="1.6"
          strokeOpacity="0.55"
        />
        {/* Primary Terracotta Body */}
        <polygon points="436,668 1164,668 1232,856 368,856" fill="#C86D51" />
        {/* Inner Oat Border */}
        <polygon
          points="460,678 1140,678 1202,844 398,844"
          fill="none"
          stroke="#F6EFE6"
          strokeWidth="4"
          strokeOpacity="0.72"
        />
        {/* Deep Verdigris Teal Inner Geometric Frame */}
        <polygon
          points="484,689 1116,689 1170,832 430,832"
          fill="#BA5E43"
          stroke="#1F7A7A"
          strokeWidth="3.2"
          strokeOpacity="0.72"
        />
        {/* Woven Diamond Center Motifs */}
        <g fill="#F6EFE6" fillOpacity="0.22" stroke="#F6EFE6" strokeWidth="1.8" strokeOpacity="0.55">
          <polygon points="620,760 660,726 700,760 660,794" />
          <polygon points="755,760 800,722 845,760 800,798" fill="#1F7A7A" fillOpacity="0.32" />
          <polygon points="900,760 940,726 980,760 940,794" />
        </g>
        {/* Subtle horizontal yarn fringe ticks on left & right edges */}
        <g stroke="#E8DCCB" strokeWidth="2.2" strokeLinecap="round" opacity="0.88">
          <line x1="414" y1="676" x2="402" y2="676" />
          <line x1="404" y1="704" x2="391" y2="704" />
          <line x1="393" y1="734" x2="379" y2="734" />
          <line x1="382" y1="766" x2="367" y2="766" />
          <line x1="370" y1="798" x2="354" y2="798" />
          <line x1="358" y1="832" x2="342" y2="832" />

          <line x1="1186" y1="676" x2="1198" y2="676" />
          <line x1="1196" y1="704" x2="1209" y2="704" />
          <line x1="1207" y1="734" x2="1221" y2="734" />
          <line x1="1218" y1="766" x2="1233" y2="766" />
          <line x1="1230" y1="798" x2="1246" y2="798" />
          <line x1="1242" y1="832" x2="1258" y2="832" />
        </g>
      </g>
    </g>
  );
}
