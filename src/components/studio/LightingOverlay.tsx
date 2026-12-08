import type { CelestialGeometry, StudioLightingState } from '../../engine/lightingEngine';

interface LightingOverlayProps {
  lighting: StudioLightingState;
  celestial: CelestialGeometry;
}

const DUST_MOTES = [
  { x: 355, y: 265, r: 2.1, delay: '0s' },
  { x: 404, y: 310, r: 1.6, delay: '1.2s' },
  { x: 468, y: 342, r: 2.3, delay: '2.4s' },
  { x: 392, y: 418, r: 1.8, delay: '0.7s' },
  { x: 486, y: 452, r: 2.0, delay: '3.1s' },
  { x: 542, y: 492, r: 1.7, delay: '1.9s' },
  { x: 446, y: 538, r: 2.2, delay: '4.0s' },
  { x: 588, y: 564, r: 1.8, delay: '0.4s' },
  { x: 642, y: 598, r: 2.1, delay: '2.8s' },
  { x: 526, y: 635, r: 1.6, delay: '3.6s' },
  { x: 694, y: 646, r: 2.0, delay: '1.5s' },
  { x: 618, y: 688, r: 1.5, delay: '5.1s' },
];

/**
 * Layer 3 — Real-Time Atmospheric Compositor (pointer-events: none):
 * 1. Directional Sun/Moon Volumetric Window Light Shafts + Floor Patch
 * 2. Sunlit Floating Dust Motes clipped strictly inside the light beam
 * 3. Smooth 6-Phase Ambient Room Color-Grading Wash
 * 4. 2700K Warm Tungsten Architect Desk Lamp Cone (screen blend)
 * 5. Cool-Cyan Nighttime Dual-Monitor Bounce Light (warm-vs-cool cinema contrast!)
 * 6. Gentle Studio Framing Vignette
 */
export function LightingOverlay({ lighting, celestial }: LightingOverlayProps) {
  return (
    <g id="studio-lighting-overlay" pointerEvents="none">
      <defs>
        {/* Directional Window Light Shaft Gradient */}
        <linearGradient id="window-shaft-grad" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor={lighting.beamColor} stopOpacity="0.9" />
          <stop offset="55%" stopColor={lighting.beamColor} stopOpacity="0.4" />
          <stop offset="100%" stopColor={lighting.beamColor} stopOpacity="0" />
        </linearGradient>

        {/* Warm 2700K Desk Lamp Light Cone */}
        <radialGradient id="desk-lamp-cone-grad" cx="50%" cy="32%" r="58%">
          <stop offset="0%" stopColor="#FFF4D1" stopOpacity="0.88" />
          <stop offset="38%" stopColor="#F4B860" stopOpacity="0.42" />
          <stop offset="76%" stopColor="#E69A42" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#E69A42" stopOpacity="0" />
        </radialGradient>

        {/* Soft Gaussian blurs so light shafts & lamp pools never show hard clip seams */}
        <filter id="lamp-soft-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="shaft-soft-blur" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="10" />
        </filter>

        {/* Cool Cyan Monitor Screen Bounce Glow at Night */}
        <radialGradient id="monitor-bounce-grad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#5CC8D7" stopOpacity="0.42" />
          <stop offset="60%" stopColor="#2FA4A4" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#2FA4A4" stopOpacity="0" />
        </radialGradient>

        {/* Subtle Studio Perimeter Vignette */}
        <radialGradient id="studio-vignette" cx="50%" cy="48%" r="68%">
          <stop offset="62%" stopColor="#2B2523" stopOpacity="0" />
          <stop offset="100%" stopColor="#2B2523" stopOpacity={lighting.isNightMood ? 0.34 : 0.12} />
        </radialGradient>

        {/* Clip-path matching the exact volumetric sun shaft so dust motes only sparkle in sunbeams */}
        <clipPath id="studio-sun-shaft-clip">
          <polygon points={celestial.shaftPolygon} />
        </clipPath>
      </defs>

      {/* 1. Ambient Room Color Wash (Continuous 6-Phase Grading) */}
      <rect x="0" y="0" width="1600" height="900" fill={lighting.ambientWash} />

      {/* 2. Volumetric Window Light Shaft & Floor Patch */}
      <g style={{ mixBlendMode: 'screen' }} opacity={lighting.beamOpacity} filter="url(#shaft-soft-blur)">
        <polygon points={celestial.shaftPolygon} fill="url(#window-shaft-grad)" />
        <polygon points={celestial.floorPatchPolygon} fill={lighting.beamColor} opacity="0.34" />
      </g>

      {/* 3. Sunlit Floating Dust Motes (Clipped Strictly Inside Active Window Beam) */}
      {lighting.dustMoteOpacity > 0.04 && (
        <g clipPath="url(#studio-sun-shaft-clip)" opacity={lighting.dustMoteOpacity}>
          {DUST_MOTES.map((mote) => (
            <circle
              key={`${mote.x}-${mote.y}`}
              cx={mote.x}
              cy={mote.y}
              r={mote.r}
              fill="#FFF6D6"
              className="anim-dust"
              style={{ animationDelay: mote.delay }}
            />
          ))}
        </g>
      )}

      {/* 4. Architect Desk Lamp 2700K Warm Tungsten Glow Cone */}
      {lighting.effectiveLampIntensity > 0.02 && (
        <g
          id="desk-lamp-light-cone"
          style={{ mixBlendMode: 'screen' }}
          opacity={lighting.effectiveLampIntensity}
          filter="url(#lamp-soft-blur)"
        >
          {/* Focused conical desk spill softened naturally */}
          <ellipse cx="602" cy="494" rx="145" ry="96" fill="url(#desk-lamp-cone-grad)" opacity="0.78" />
          {/* Soft ambient tungsten halo warming desk, wall & character chair area */}
          <ellipse cx="595" cy="482" rx="235" ry="152" fill="url(#desk-lamp-cone-grad)" opacity="0.5" />
        </g>
      )}

      {/* 5. 43" Curved Monitor Cool-Cyan Screen Bounce Glow (Active at Dusk & Night) */}
      {lighting.screenBounce > 0.04 && (
        <g style={{ mixBlendMode: 'screen' }} opacity={lighting.screenBounce}>
          <ellipse cx="800" cy="492" rx="220" ry="76" fill="url(#monitor-bounce-grad)" />
        </g>
      )}

      {/* 6. Soft Cozy Perimeter Vignette */}
      <rect x="0" y="0" width="1600" height="900" fill="url(#studio-vignette)" />
    </g>
  );
}
