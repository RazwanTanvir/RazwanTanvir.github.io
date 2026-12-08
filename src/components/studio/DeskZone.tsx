import type { CameraFocusId } from '../../engine/cameraPresets';
import type { StudioLightingState } from '../../engine/lightingEngine';
import type { HoverHandler } from './types';

interface DeskZoneProps {
  lighting: StudioLightingState;
  activeFocus: CameraFocusId;
  isMugInHand: boolean;
  onSelectFocus: (focus: CameraFocusId) => void;
  onToggleLamp: () => void;
  onHover: HoverHandler;
}

/**
 * Layer 2 Hero — The Centerpiece Studio Desk:
 * - Walnut desk + tapered legs + cable tray
 * - Dual animated monitors (Left: Live Bio Card, Right: Code & Data Pipeline IDE)
 * - Independently clickable Articulated Architect Lamp (toggles 2700K desk light)
 * - Mechanical keyboard + coiled aviator cable, terracotta mug w/ rising steam,
 *   open dot-grid notebook, framed desk photo, clickable Contact smartphone
 * - Ergonomic mid-century swivel chair positioned cleanly for Phase 3's Character
 */
export function DeskZone({
  lighting,
  activeFocus,
  isMugInHand,
  onSelectFocus,
  onToggleLamp,
  onHover,
}: DeskZoneProps) {
  const isDeskFocused = activeFocus === 'desk';
  const steamOpacity = lighting.phaseId === 'dawn' || lighting.phaseId === 'morning' ? 0.85 : 0.45;

  return (
    <g id="studio-desk-zone">
      {/* Grounded Floor Shadow Under Desk & Chair */}
      <ellipse
        cx={800 + lighting.shadowDx * 0.6}
        cy={732 + lighting.shadowDy * 0.2}
        rx="295"
        ry="24"
        fill="#2B2523"
        opacity={lighting.isNightMood ? 0.36 : 0.18}
      />

      {/* Back Desk Legs & Subtle Cable Drop */}
      <g stroke="#2B2523" strokeWidth="1.8" strokeLinejoin="round">
        <polygon points="552,556 568,556 558,708 544,708" fill="#6A412A" />
        <polygon points="1032,556 1048,556 1056,708 1042,708" fill="#6A412A" />
        {/* Under-desk modesty / cable tray */}
        <rect x="640" y="556" width="320" height="14" rx="4" fill="#4A403C" />
        {/* Coiled power cord running neatly to wall outlet */}
        <path
          d="M652 568 C638 584 646 594 641 572"
          fill="none"
          stroke="#2B2523"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* Main Clickable Desk & Monitors Area */}
      <g
        role="button"
        tabIndex={0}
        aria-label="The Desk: About Razwan, current role, tools, and résumé. Click to inspect."
        className="studio-interactive"
        onClick={() => onSelectFocus(isDeskFocused ? 'full' : 'desk')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectFocus(isDeskFocused ? 'full' : 'desk');
          }
        }}
        onMouseMove={(e) =>
          onHover({
            title: 'The Desk · About Me',
            subtitle: '43" curved ultrawide workspace, story, tools & résumé',
            badge: 'Zone 1',
            clientX: e.clientX,
            clientY: e.clientY,
          })
        }
        onMouseLeave={() => onHover(null)}
      >
        {/* Front Tapered Mid-Century Walnut Legs (Soft 3D Shaded) */}
        <g stroke="#2B2523" strokeWidth="1.2" strokeOpacity="0.38" strokeLinejoin="round">
          <polygon points="520,554 542,554 522,732 504,732" fill="url(#mat-walnut-front)" />
          <polygon points="1058,554 1080,554 1096,732 1078,732" fill="url(#mat-walnut-front)" />
          {/* Brushed brass foot caps */}
          <polygon points="507,716 523,716 522,732 504,732" fill="url(#mat-gold-cylinder)" />
          <polygon points="1077,716 1093,716 1096,732 1078,732" fill="url(#mat-gold-cylinder)" />
        </g>

        {/* Solid Satin Walnut Tabletop (3-Face 3D Bevel + Soft Shadow) */}
        <g filter="url(#soft-shadow-md)">
          <polygon
            points="514,508 1086,508 1106,544 494,544"
            fill="url(#mat-walnut-top)"
            stroke="#3C2416"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeLinejoin="round"
          />
          <rect
            x="494"
            y="544"
            width="612"
            height="14"
            rx="3.5"
            fill="url(#mat-walnut-front)"
            stroke="#3C2416"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
          {/* Crisp top bevel specular catch */}
          <line x1="498" y1="544.5" x2="1102" y2="544.5" stroke="#F6DEC2" strokeWidth="1.6" opacity="0.65" />
        </g>
        {/* Brass & Espresso Studio Zone Nameplate on Left Apron (Never Obstructed by Character) */}
        <g pointerEvents="none">
          <rect x="546" y="545" width="118" height="12" rx="3" fill="#FBF7F1" stroke="#2B2523" strokeWidth="1" />
          <text
            x="605"
            y="553.5"
            textAnchor="middle"
            fontSize="7.8"
            fontWeight="700"
            letterSpacing="1.3"
            fontFamily="var(--font-mono)"
            fill="#2B2523"
          >
            ABOUT · DESK
          </text>
        </g>

        {/* Sleek Centered V-Stand for 43" Curved Ultrawide Monitor */}
        <g stroke="#1C1817" strokeWidth="1.1" strokeOpacity="0.45" strokeLinejoin="round" filter="url(#soft-shadow-sm)">
          <path d="M754 517 L800 509 L846 517 L836 520 L800 515 L764 520 Z" fill="url(#mat-brushed-metal)" />
          <rect x="791" y="476" width="18" height="36" rx="3" fill="url(#mat-brushed-metal)" />
        </g>

        {/* Single 43-Inch Curved Ultrawide Monitor (Soft-3D Sculpted Metallic Bezel) */}
        <g id="desk-curved-monitor-43" filter="url(#soft-shadow-md)">
          <defs>
            <clipPath id="curved-screen-clip">
              <path d="M624 383 Q800 374 976 383 L972 478 Q800 470 628 478 Z" />
            </clipPath>
          </defs>

          {/* Curved Outer Brushed Metallic Bezel */}
          <path
            d="M616 376 Q800 366 984 376 L980 486 Q800 477 620 486 Z"
            fill="url(#mat-brushed-metal)"
            stroke="#1A1615"
            strokeWidth="1.4"
            strokeOpacity="0.65"
            strokeLinejoin="round"
          />

          {/* Top & Bottom Curved Metallic Rim Sheen */}
          <path
            d="M620 376.5 Q800 366.8 980 376.5"
            fill="none"
            stroke="#9C928C"
            strokeWidth="1.4"
            strokeOpacity="0.65"
          />
          <path
            d="M622 483 Q800 474 978 483"
            fill="none"
            stroke="#736862"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Ultrawide Split-Screen Workspace Clipped to Curved Panel */}
          <g clipPath="url(#curved-screen-clip)">
            <rect x="616" y="370" width="368" height="118" fill="#1B2128" />

            {/* Left Ultrawide Pane: Live Bio & Status Card */}
            <rect x="628" y="384" width="96" height="88" rx="4" fill="#FBF7F1" />
            <rect x="628" y="384" width="96" height="14" rx="3" fill="#EFE6D8" />
            <circle cx="636" cy="391" r="2.2" fill="#C86D51" />
            <circle cx="643" cy="391" r="2.2" fill="#F4B860" />
            <circle cx="650" cy="391" r="2.2" fill="#6E8B6B" />
            <circle cx="716" cy="391" r="2.6" fill="#6E8B6B" className="anim-code-blink" />
            <circle cx="646" cy="416" r="10" fill="#E8DCCB" stroke="#2B2523" strokeWidth="1.1" />
            <circle cx="646" cy="414" r="4.2" fill="#8C5A3C" />
            <path d="M639 424 Q646 419 653 424" fill="#1F7A7A" />
            <rect x="661" y="409" width="52" height="5" rx="2.5" fill="#2B2523" opacity="0.82" />
            <rect x="661" y="418" width="38" height="4.5" rx="2" fill="#1F7A7A" />
            <rect x="636" y="435" width="78" height="3.8" rx="1.8" fill="#D4C6B4" />
            <rect x="636" y="443" width="68" height="3.8" rx="1.8" fill="#D4C6B4" />
            <rect x="636" y="451" width="54" height="3.8" rx="1.8" fill="#D4C6B4" />

            {/* Center Ultrawide Pane: Code Editor & Live Data Pipeline */}
            <rect x="730" y="382" width="154" height="90" rx="4" fill="#1E252D" />
            {/* IDE Sidebar */}
            <rect x="730" y="382" width="22" height="90" fill="#161C22" />
            <rect x="735" y="392" width="12" height="3.2" rx="1.4" fill="#5CC8D7" opacity="0.85" />
            <rect x="735" y="400" width="9" height="3.2" rx="1.4" fill="#7D8A99" opacity="0.6" />
            <rect x="735" y="408" width="11" height="3.2" rx="1.4" fill="#7D8A99" opacity="0.6" />
            <rect x="735" y="416" width="10" height="3.2" rx="1.4" fill="#F4B860" opacity="0.75" />
            {/* Code Lines */}
            <rect x="760" y="392" width="32" height="3.8" rx="1.8" fill="#5CC8D7" />
            <rect x="797" y="392" width="46" height="3.8" rx="1.8" fill="#F4B860" />
            <rect x="768" y="402" width="22" height="3.8" rx="1.8" fill="#E29D86" />
            <rect x="795" y="402" width="62" height="3.8" rx="1.8" fill="#D8E2EC" opacity="0.8" />
            <rect x="768" y="412" width="48" height="3.8" rx="1.8" fill="#94B08E" />
            <rect x="821" y="412" width="36" height="3.8" rx="1.8" fill="#5CC8D7" opacity="0.85" />
            <rect x="760" y="422" width="38" height="3.8" rx="1.8" fill="#D8E2EC" opacity="0.65" />
            <rect x="803" y="421" width="3.8" height="5.5" rx="1" fill="#F4B860" className="anim-code-blink" />
            {/* Pipeline Strip (ETL -> QA -> FHIR) */}
            <rect x="758" y="438" width="118" height="24" rx="4" fill="#252F3A" />
            <line x1="776" y1="450" x2="858" y2="450" stroke="#5CC8D7" strokeWidth="1.6" strokeDasharray="3 3" />
            <circle cx="776" cy="450" r="4.8" fill="#C86D51" />
            <circle cx="817" cy="450" r="4.8" fill="#F4B860" className="anim-code-blink" />
            <circle cx="858" cy="450" r="4.8" fill="#2FA4A4" />

            {/* Right Ultrawide Pane: Data Quality & System Metrics */}
            <rect x="890" y="384" width="82" height="88" rx="4" fill="#171D24" />
            <rect x="898" y="394" width="42" height="4" rx="1.5" fill="#5CC8D7" opacity="0.85" />
            <rect x="898" y="403" width="60" height="3" rx="1.5" fill="#7D8A99" opacity="0.55" />
            {/* Live bar sparkline */}
            <rect x="899" y="438" width="8" height="22" rx="1.5" fill="#1F7A7A" />
            <rect x="911" y="428" width="8" height="32" rx="1.5" fill="#2FA4A4" />
            <rect x="923" y="433" width="8" height="27" rx="1.5" fill="#5CC8D7" />
            <rect x="935" y="420" width="8" height="40" rx="1.5" fill="#F4B860" />
            <rect x="947" y="425" width="8" height="35" rx="1.5" fill="#6E8B6B" />
            <rect x="959" y="416" width="8" height="44" rx="1.5" fill="#C86D51" />

            {/* Subtle curved screen gloss reflection */}
            <polygon points="622,378 708,376 664,476 622,476" fill="#FFFFFF" opacity="0.05" />
          </g>

          {/* Power status LED centered softly on curved bezel chin */}
          <circle cx="964" cy="480" r="1.5" fill="#5CC8D7" />
        </g>

        {/* Warm Oat Leather Desk Blotter Mat */}
        <polygon
          points="628,518 972,518 984,540 616,540"
          fill="#E8DCCB"
          stroke="#2B2523"
          strokeWidth="1.5"
        />

        {/* Custom Mechanical Keyboard + Coiled Aviator Cable */}
        <g>
          {/* Coiled aviator cable */}
          <path
            d="M754 522 C754 514 764 514 768 517 C772 520 776 514 780 517 C784 520 788 514 792 517 C796 520 800 513 794 509"
            fill="none"
            stroke="#1F7A7A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Keyboard housing */}
          <polygon
            points="698,522 832,522 838,537 692,537"
            fill="#3C3532"
            stroke="#2B2523"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Keycaps: Terracotta Esc/Enter + Cream Alphas + Teal Modifiers */}
          <rect x="701" y="524" width="8" height="3.5" rx="1" fill="#C86D51" />
          <rect x="712" y="524" width="96" height="3.5" rx="1" fill="#F6EFE6" opacity="0.9" />
          <rect x="811" y="524" width="16" height="3.5" rx="1" fill="#2FA4A4" />
          <rect x="700" y="529" width="14" height="3.5" rx="1" fill="#2FA4A4" />
          <rect x="717" y="529" width="94" height="3.5" rx="1" fill="#F6EFE6" opacity="0.9" />
          <rect x="814" y="529" width="16" height="3.5" rx="1" fill="#C86D51" />
          {/* Spacebar */}
          <rect x="734" y="533.5" width="54" height="2.6" rx="1" fill="#F4B860" />
        </g>

        {/* Wireless Mouse */}
        <ellipse cx="868" cy="531" rx="11" ry="5.5" fill="#F6EFE6" stroke="#2B2523" strokeWidth="1.5" />
        <line x1="868" y1="526" x2="868" y2="530" stroke="#2B2523" strokeWidth="1.2" />

        {/* Glazed 3D Ceramic Terracotta Coffee Mug + Rising Steam */}
        {!isMugInHand && (
          <g id="desk-coffee-mug" filter="url(#soft-shadow-sm)">
            <ellipse cx="932" cy="530" rx="14" ry="3.6" fill="#2B2523" opacity="0.22" />
            <path
              d="M944 507 C953 507 953 522 944 522"
              fill="none"
              stroke="#B4573E"
              strokeWidth="3.6"
            />
            <rect
              x="920"
              y="502"
              width="24"
              height="27"
              rx="5"
              fill="url(#mat-terracotta-cyl)"
              stroke="#5A281A"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            {/* Glaze specular highlight */}
            <rect x="926" y="507" width="3" height="16" rx="1.5" fill="#FFFFFF" opacity="0.32" />
            <ellipse cx="932" cy="503" rx="12" ry="3.5" fill="#F6EFE6" stroke="#5A281A" strokeWidth="0.9" strokeOpacity="0.45" />
            <ellipse cx="932" cy="503.5" rx="8.5" ry="2" fill="#4A2E21" />
            <g fill="none" stroke="#FBF7F1" strokeWidth="2" strokeLinecap="round" opacity={steamOpacity}>
              <path d="M926 497 Q923 489 927 482" className="anim-steam-1" />
              <path d="M933 496 Q936 487 932 479" className="anim-steam-2" />
              <path d="M939 498 Q942 490 938 483" className="anim-steam-3" />
            </g>
          </g>
        )}

        {/* Open Dot-Grid Notebook & Wooden Pencil */}
        <g>
          <polygon
            points="972,516 1038,516 1044,537 966,537"
            fill="#FBF7F1"
            stroke="#2B2523"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="1005" y1="516" x2="1005" y2="537" stroke="#2B2523" strokeWidth="1.2" strokeOpacity="0.45" />
          {/* Tiny notebook sketch lines */}
          <rect x="978" y="521" width="18" height="4" rx="1" fill="#1F7A7A" opacity="0.55" />
          <line x1="978" y1="529" x2="998" y2="529" stroke="#8C5A3C" strokeWidth="1.3" opacity="0.55" />
          <line x1="1012" y1="523" x2="1032" y2="523" stroke="#8C5A3C" strokeWidth="1.3" opacity="0.55" />
          <line x1="1012" y1="529" x2="1028" y2="529" stroke="#8C5A3C" strokeWidth="1.3" opacity="0.55" />
          {/* Wooden Pencil resting diagonally */}
          <line x1="1028" y1="536" x2="1048" y2="521" stroke="#F4B860" strokeWidth="3" strokeLinecap="round" />
          <line x1="1046" y1="522.5" x2="1049" y2="520" stroke="#2B2523" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Small Framed Desk Photo */}
        <g>
          <rect x="562" y="482" width="32" height="36" rx="3" fill="#8C5A3C" stroke="#2B2523" strokeWidth="1.5" />
          <rect x="567" y="487" width="22" height="26" fill="#F7C6A3" />
          <circle cx="578" cy="496" r="4" fill="#FFF2C6" />
          <path d="M567 507 Q574 501 589 506 V513 H567 Z" fill="#6E8B6B" />
        </g>
      </g>

      {/* Independently Clickable Articulated Architect Desk Lamp */}
      <g
        id="desk-architect-lamp"
        role="button"
        tabIndex={0}
        aria-label={`Architect desk lamp is currently ${lighting.isLampOn ? 'ON' : 'OFF'}. Click to toggle light.`}
        aria-pressed={lighting.isLampOn}
        className="studio-interactive"
        onClick={(e) => {
          e.stopPropagation();
          const nextOn = !lighting.isLampOn;
          onToggleLamp();
          onHover({
            title: 'Architect Desk Lamp',
            subtitle: nextOn ? 'Warm 2700K glow ON — Click to turn off' : 'Lamp OFF — Click to switch on',
            badge: nextOn ? 'ON' : 'OFF',
            clientX: e.clientX,
            clientY: e.clientY,
          });
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            onToggleLamp();
          }
        }}
        onMouseMove={(e) => {
          e.stopPropagation();
          onHover({
            title: 'Architect Desk Lamp',
            subtitle: lighting.isLampOn ? 'Warm 2700K glow ON — Click to turn off' : 'Lamp OFF — Click to switch on',
            badge: lighting.isLampOn ? 'ON' : 'OFF',
            clientX: e.clientX,
            clientY: e.clientY,
          });
        }}
        onMouseLeave={() => onHover(null)}
      >
        {/* Invisible comfortable click target */}
        <rect x="500" y="372" width="98" height="156" fill="transparent" />
        {/* Sculpted 3D Lamp Base & Brushed Brass Arms */}
        <g filter="url(#soft-shadow-sm)">
          <ellipse cx="534" cy="524" rx="22" ry="6" fill="url(#mat-teal-gloss)" stroke="#124A4A" strokeWidth="1.1" strokeOpacity="0.5" />
          <ellipse cx="534" cy="520" rx="16" ry="4" fill="#3DB2B2" opacity="0.85" />
          <line x1="534" y1="518" x2="514" y2="452" stroke="url(#mat-gold-metallic)" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="514" y1="452" x2="560" y2="394" stroke="url(#mat-gold-metallic)" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="514" cy="452" r="5.2" fill="#2B2523" stroke="#E9BE6B" strokeWidth="1.8" />
          {/* Glossy 3D Enamel Teal Dome Shade */}
          <path
            d="M554 388 C568 380 588 394 590 416 L552 426 C546 408 548 393 554 388 Z"
            fill="url(#mat-teal-gloss)"
            stroke="#124A4A"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            strokeLinejoin="round"
          />
          {/* Dome specular highlight curve */}
          <path d="M556 394 Q564 388 573 398" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.38" />
        </g>
        {/* Glowing Warm Bulb Rim Under Shade */}
        <ellipse
          cx="571"
          cy="421"
          rx="18"
          ry="6"
          transform="rotate(-14 571 421)"
          fill={lighting.isLampOn ? '#FFE2A8' : '#D6C8B6'}
          stroke="#2B2523"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        {lighting.effectiveLampIntensity > 0.05 && (
          <circle
            cx="572"
            cy="423"
            r="9.5"
            fill="#FFF7DB"
            opacity={lighting.effectiveLampIntensity}
          />
        )}
      </g>

      {/* Independently Clickable Desk Smartphone (Opens Contact Zone) */}
      <g
        id="desk-smartphone"
        role="button"
        tabIndex={0}
        aria-label="Desk smartphone. Click to open Contact card."
        className="studio-interactive"
        onClick={(e) => {
          e.stopPropagation();
          onSelectFocus('contact');
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            onSelectFocus('contact');
          }
        }}
        onMouseMove={(e) => {
          e.stopPropagation();
          onHover({
            title: 'Studio Phone · Contact',
            subtitle: 'Click to reach out via email, LinkedIn, or GitHub',
            badge: 'Zone 5',
            clientX: e.clientX,
            clientY: e.clientY,
          });
        }}
        onMouseLeave={() => onHover(null)}
      >
        <rect x="1046" y="510" width="44" height="34" fill="transparent" />
        <polygon
          points="1055,517 1077,517 1083,536 1060,536"
          fill="#2B2523"
          stroke="#1A1615"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <polygon points="1058,520 1075,520 1080,533 1062,533" fill="#233742" />
        {/* Notification Pill Pulse */}
        <rect
          x="1062"
          y="524"
          width="12"
          height="3.5"
          rx="1.5"
          fill="#5CC8D7"
          className="anim-code-blink"
        />
      </g>
    </g>
  );
}
