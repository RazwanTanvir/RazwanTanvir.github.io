import type { CelestialGeometry, StudioLightingState } from '../../engine/lightingEngine';
import type { HoverHandler } from './types';

interface WindowExteriorProps {
  lighting: StudioLightingState;
  celestial: CelestialGeometry;
  rainEnabled: boolean;
}

interface WindowFrameProps {
  lighting: StudioLightingState;
  rainEnabled: boolean;
  onHover: HoverHandler;
  onOpenTimeControls: () => void;
}

const STARS = [
  { x: 314, y: 152, r: 1.7, cls: 'anim-star-1' },
  { x: 356, y: 140, r: 1.2, cls: 'anim-star-2' },
  { x: 392, y: 168, r: 1.9, cls: 'anim-star-1' },
  { x: 438, y: 146, r: 1.4, cls: 'anim-star-2' },
  { x: 486, y: 158, r: 2.1, cls: 'anim-star-1' },
  { x: 514, y: 188, r: 1.3, cls: 'anim-star-2' },
  { x: 332, y: 204, r: 1.5, cls: 'anim-star-2' },
  { x: 454, y: 212, r: 1.6, cls: 'anim-star-1' },
  { x: 374, y: 242, r: 1.2, cls: 'anim-star-2' },
  { x: 500, y: 248, r: 1.5, cls: 'anim-star-1' },
];

const RAIN_STREAKS = [
  { x: 316, y: 146, delay: '0s' },
  { x: 348, y: 182, delay: '0.25s' },
  { x: 382, y: 138, delay: '0.52s' },
  { x: 422, y: 170, delay: '0.12s' },
  { x: 460, y: 144, delay: '0.78s' },
  { x: 498, y: 186, delay: '0.38s' },
  { x: 334, y: 268, delay: '0.62s' },
  { x: 376, y: 294, delay: '0.18s' },
  { x: 432, y: 264, delay: '0.84s' },
  { x: 478, y: 298, delay: '0.45s' },
  { x: 512, y: 256, delay: '0.95s' },
];

/**
 * Layer 0 — Outside Sky, Sun/Moon Arc, Clouds, Distant Texas Horizon & Optional Rain.
 * Placed behind the Back Wall aperture so cursor parallax shifts the exterior depth independently!
 */
export function WindowExterior({ lighting, celestial, rainEnabled }: WindowExteriorProps) {
  return (
    <g id="window-exterior-world">
      <defs>
        <linearGradient id="studio-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lighting.skyZenith} />
          <stop offset="56%" stopColor={lighting.skyMid} />
          <stop offset="100%" stopColor={lighting.skyHorizon} />
        </linearGradient>

        <radialGradient id="studio-sun-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.92" />
          <stop offset="42%" stopColor={lighting.beamColor} stopOpacity="0.48" />
          <stop offset="100%" stopColor={lighting.beamColor} stopOpacity="0" />
        </radialGradient>

        <clipPath id="window-exterior-clip">
          <rect x="276" y="110" width="268" height="304" />
        </clipPath>
      </defs>

      <g clipPath="url(#window-exterior-clip)">
        {/* Oversized sky backdrop so parallax never reveals seams */}
        <rect x="272" y="106" width="276" height="312" fill="url(#studio-sky-grad)" />

        {/* Twinkling Night Stars */}
        {lighting.starOpacity > 0.02 && (
          <g fill="#FFF9E6" opacity={lighting.starOpacity}>
            {STARS.map((star) => (
              <circle
                key={`${star.x}-${star.y}`}
                cx={star.x}
                cy={star.y}
                r={star.r}
                className={star.cls}
              />
            ))}
          </g>
        )}

        {/* Sun Arc */}
        {celestial.sun.visible && (
          <g opacity={celestial.sun.opacity}>
            <circle cx={celestial.sun.x} cy={celestial.sun.y} r="44" fill="url(#studio-sun-halo)" />
            <circle cx={celestial.sun.x} cy={celestial.sun.y} r="18" fill="#FFF4CC" />
          </g>
        )}

        {/* Crescent Moon Arc */}
        {celestial.moon.visible && (
          <g opacity={celestial.moon.opacity}>
            <circle cx={celestial.moon.x} cy={celestial.moon.y} r="28" fill="#A7C4F2" opacity="0.2" />
            <circle cx={celestial.moon.x} cy={celestial.moon.y} r="13.5" fill="#F6F0DF" />
            <circle
              cx={celestial.moon.x + 5.5}
              cy={celestial.moon.y - 3}
              r="11.5"
              fill={lighting.skyZenith}
            />
          </g>
        )}

        {/* Drifting Atmospheric Clouds */}
        <g fill={lighting.cloudColor}>
          <g className="anim-cloud-1">
            <ellipse cx="352" cy="224" rx="34" ry="11" />
            <ellipse cx="372" cy="218" rx="22" ry="12" />
            <ellipse cx="332" cy="226" rx="18" ry="8" />
          </g>
          <g className="anim-cloud-2">
            <ellipse cx="472" cy="264" rx="36" ry="10.5" />
            <ellipse cx="454" cy="259" rx="20" ry="11" />
          </g>
        </g>

        {/* Distant Rolling Texas Hill & Tree Line Silhouette */}
        <path
          d="M272 372 Q335 344 405 362 T548 352 L548 416 L272 416 Z"
          fill={lighting.isNightMood ? '#1A2440' : '#85988B'}
          opacity={lighting.isNightMood ? 0.92 : 0.58}
        />
        <path
          d="M272 384 Q318 370 364 380 T462 376 T548 378 L548 416 L272 416 Z"
          fill={lighting.isNightMood ? '#12192E' : '#657C6A'}
          opacity={lighting.isNightMood ? 0.96 : 0.72}
        />

        {/* Subtle distant neighborhood silhouettes + warm house lights at night */}
        <g fill={lighting.isNightMood ? '#101628' : '#586A5D'} opacity="0.78">
          <rect x="308" y="366" width="16" height="22" />
          <polygon points="306,366 316,358 326,366" />
          <rect x="448" y="362" width="22" height="26" />
          <rect x="478" y="368" width="14" height="20" />
        </g>
        {lighting.starOpacity > 0.15 && (
          <g fill="#FFD584" opacity={lighting.starOpacity * 0.85}>
            <rect x="313" y="372" width="3.5" height="4" rx="0.5" />
            <rect x="453" y="368" width="3.5" height="4" rx="0.5" />
            <rect x="461" y="368" width="3.5" height="4" rx="0.5" />
            <rect x="483" y="374" width="3" height="3.5" rx="0.5" />
          </g>
        )}

        {/* Rain Overlay Inside Glass */}
        {rainEnabled && (
          <g>
            <rect x="272" y="106" width="276" height="312" fill="#46607A" opacity="0.22" />
            <g stroke="#E6F2FA" strokeWidth="1.6" strokeLinecap="round" opacity="0.7">
              {RAIN_STREAKS.map((drop) => (
                <line
                  key={`${drop.x}-${drop.y}`}
                  x1={drop.x}
                  y1={drop.y}
                  x2={drop.x - 7}
                  y2={drop.y + 22}
                  className="anim-rain-drop"
                  style={{ animationDelay: drop.delay }}
                />
              ))}
            </g>
          </g>
        )}
      </g>
    </g>
  );
}

/**
 * Layer 1 — Architectural Window Casing, Sun-Lit Inner Jambs, Casement Mullions,
 * Swaying Sheer Linen Curtains, Walnut Sill, Succulent/Cactus & Hourglass.
 */
export function WindowFrameAndSill({
  lighting,
  rainEnabled,
  onHover,
  onOpenTimeControls,
}: WindowFrameProps) {
  return (
    <g
      id="studio-window-frame"
      role="button"
      tabIndex={0}
      aria-label={`Studio window showing ${lighting.phaseLabel}${rainEnabled ? ' with rain' : ''}. Click to adjust time and weather.`}
      className="studio-interactive"
      onClick={onOpenTimeControls}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenTimeControls();
        }
      }}
      onMouseMove={(e) =>
        onHover({
          title: 'Studio Window',
          subtitle: `${lighting.phaseLabel}${rainEnabled ? ' · Rainy glass' : ''} — Click to change time or weather`,
          badge: 'Live Sky',
          clientX: e.clientX,
          clientY: e.clientY,
        })
      }
      onMouseLeave={() => onHover(null)}
    >
      {/* Subtle architectural depth shadow behind outer casing */}
      <rect
        x={278 + lighting.shadowDx * 0.25}
        y={114 + lighting.shadowDy * 0.25}
        width="264"
        height="302"
        rx="4"
        fill="#2B2523"
        opacity="0.1"
      />

      {/* Recessed Inner Jambs (Catching Live Window Sun/Moon Light!) */}
      <polygon points="290,124 298,132 298,392 290,400" fill="#E8DCCB" />
      <polygon points="290,124 298,132 298,392 290,400" fill={lighting.windowJambGlow} />
      <polygon points="530,124 522,132 522,392 530,400" fill="#DDD0BF" />
      <polygon points="290,400 298,392 522,392 530,400" fill="#EFE6D8" />
      <polygon points="290,400 298,392 522,392 530,400" fill={lighting.windowJambGlow} />

      {/* Outer Sculpted 3D Walnut Window Frame */}
      <g filter="url(#soft-shadow-sm)">
        <path
          d="M278 112 H542 V408 H278 Z M292 126 V396 H528 V126 Z"
          fill="url(#mat-walnut-front)"
          fillRule="evenodd"
          stroke="#4A2B18"
          strokeWidth="1.3"
          strokeOpacity="0.48"
        />
      </g>

      {/* 2x3 Beveled Casement Mullion Bars */}
      <g fill="url(#mat-walnut-front)" stroke="#4A2B18" strokeWidth="1" strokeOpacity="0.45">
        <rect x="406" y="124" width="8" height="274" />
        <rect x="290" y="214" width="240" height="7" />
        <rect x="290" y="308" width="240" height="7" />
      </g>

      {/* Subtle diagonal glass reflection sheen */}
      <g pointerEvents="none" opacity="0.16">
        <polygon points="304,134 342,134 304,186" fill="#FFFFFF" />
        <polygon points="424,226 456,226 424,274" fill="#FFFFFF" />
      </g>

      {/* Brass Curtain Rod + Finials */}
      <g>
        <line x1="252" y1="98" x2="568" y2="98" stroke="#D4A359" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="252" y1="97" x2="568" y2="97" stroke="#F6E0B5" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="250" cy="98" r="6" fill="#C49144" stroke="#2B2523" strokeWidth="1.5" />
        <circle cx="570" cy="98" r="6" fill="#C49144" stroke="#2B2523" strokeWidth="1.5" />
      </g>

      {/* Sheer Linen Curtains (Gently Swaying) */}
      <g className="anim-curtain" opacity="0.9">
        {/* Left Draped Curtain */}
        <path
          d="M262 101 Q274 220 264 328 Q272 378 286 426 L316 422 Q302 356 306 270 Q314 176 318 101 Z"
          fill="#F6EFE6"
          fillOpacity="0.82"
          stroke="#2B2523"
          strokeWidth="1.4"
          strokeOpacity="0.45"
        />
        <path d="M278 103 Q285 240 282 422" fill="none" stroke="#DDD0BF" strokeWidth="2" />
        <path d="M298 103 Q296 238 302 421" fill="none" stroke="#DDD0BF" strokeWidth="1.8" />
        {/* Right Draped Curtain */}
        <path
          d="M502 101 Q506 184 514 274 Q518 358 504 422 L534 426 Q548 374 556 326 Q546 216 558 101 Z"
          fill="#F6EFE6"
          fillOpacity="0.82"
          stroke="#2B2523"
          strokeWidth="1.4"
          strokeOpacity="0.45"
        />
        <path d="M522 103 Q524 238 518 421" fill="none" stroke="#DDD0BF" strokeWidth="1.8" />
        <path d="M542 103 Q535 240 538 422" fill="none" stroke="#DDD0BF" strokeWidth="2" />
      </g>

      {/* Wide Sculpted 3D Walnut Windowsill */}
      <g filter="url(#soft-shadow-sm)">
        <rect x="268" y="401" width="284" height="15" rx="3.5" fill="url(#mat-walnut-top)" stroke="#4A2B18" strokeWidth="1.2" strokeOpacity="0.45" />
        <rect x="274" y="416" width="272" height="7" rx="2" fill="url(#mat-walnut-front)" stroke="#4A2B18" strokeWidth="1" strokeOpacity="0.4" />
        <rect x="276" y="402" width="268" height="3.5" rx="1.5" fill={lighting.windowJambGlow} />
      </g>

      {/* Windowsill Micro-Props: 3D Glazed Ceramic Cactus + Blown-Glass Brass Hourglass */}
      <g filter="url(#soft-shadow-sm)">
        <ellipse cx="342" cy="402" rx="15" ry="3.5" fill="#2B2523" opacity="0.22" />
        <path
          d="M335 374 C335 360 349 360 349 374 V386 H335 Z"
          fill="url(#mat-leaf-3d)"
          stroke="#2E422C"
          strokeWidth="1.1"
          strokeOpacity="0.55"
        />
        <path
          d="M335 377 C327 377 326 368 331 367 C334 367 334 372 335 373"
          fill="url(#mat-leaf-3d)"
          stroke="#2E422C"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <path
          d="M349 375 C356 375 357 366 352 365 C349 365 349 370 349 371"
          fill="url(#mat-leaf-3d)"
          stroke="#2E422C"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <polygon points="330,384 354,384 350,401 334,401" fill="url(#mat-terracotta-cyl)" stroke="#5A281A" strokeWidth="1" strokeOpacity="0.45" />
        <rect x="328" y="381" width="28" height="5" rx="2" fill="url(#mat-terracotta-cyl)" stroke="#5A281A" strokeWidth="0.9" strokeOpacity="0.45" />

        {/* Small Turned Brass & Blown-Glass Hourglass */}
        <ellipse cx="478" cy="402" rx="10" ry="2.8" fill="#2B2523" opacity="0.2" />
        <rect x="469" y="397" width="18" height="4" rx="1.5" fill="url(#mat-gold-cylinder)" stroke="#6B4716" strokeWidth="0.9" strokeOpacity="0.5" />
        <rect x="469" y="375" width="18" height="4" rx="1.5" fill="url(#mat-gold-cylinder)" stroke="#6B4716" strokeWidth="0.9" strokeOpacity="0.5" />
        <path
          d="M472 379 L484 379 L478 388 L484 397 L472 397 L478 388 Z"
          fill="url(#mat-glass-dome)"
          stroke="#2B2523"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <polygon points="474,397 482,397 478,391" fill="#E8A27A" />
      </g>
    </g>
  );
}
