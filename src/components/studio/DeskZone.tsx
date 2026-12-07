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
            subtitle: 'Dual monitors, story, tools & downloadable résumé',
            badge: 'Zone 1',
            clientX: e.clientX,
            clientY: e.clientY,
          })
        }
        onMouseLeave={() => onHover(null)}
      >
        {/* Front Tapered Mid-Century Walnut Legs */}
        <g stroke="#2B2523" strokeWidth="1.8" strokeLinejoin="round">
          <polygon points="520,554 542,554 522,732 504,732" fill="#7B4D32" />
          <polygon points="1058,554 1080,554 1096,732 1078,732" fill="#7B4D32" />
          {/* Subtle brass foot caps */}
          <polygon points="507,716 523,716 522,732 504,732" fill="#D4A359" />
          <polygon points="1077,716 1093,716 1096,732 1078,732" fill="#D4A359" />
        </g>

        {/* Solid Walnut Tabletop (Elevated 3/4 Plane + Chamfered Front Apron) */}
        <polygon
          points="514,508 1086,508 1106,544 494,544"
          fill="#9E6A49"
          stroke="#2B2523"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Warm tabletop wood grain & top light catch */}
        <polygon points="522,512 1078,512 1092,538 508,538" fill="#A97452" opacity="0.55" />
        <rect
          x="494"
          y="544"
          width="612"
          height="14"
          rx="3"
          fill="#76492F"
          stroke="#2B2523"
          strokeWidth="2"
        />
        {/* Subtle front chamfer highlight */}
        <line x1="498" y1="546" x2="1102" y2="546" stroke="#C79A6B" strokeWidth="1.5" opacity="0.7" />

        {/* Dual Monitor Stand & Support Arms */}
        <g stroke="#2B2523" strokeWidth="1.8" strokeLinejoin="round">
          <ellipse cx="755" cy="516" rx="34" ry="5.5" fill="#4A403C" />
          <rect x="748" y="468" width="14" height="48" rx="3" fill="#3B3330" />
          <path d="M752 480 L674 468" stroke="#3B3330" strokeWidth="6" strokeLinecap="round" />
          <path d="M758 480 L832 468" stroke="#3B3330" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Left Monitor: Live Bio & Status Card */}
        <g id="desk-monitor-left">
          <rect
            x="598"
            y="394"
            width="134"
            height="92"
            rx="7"
            fill="#2B2523"
            stroke="#1A1615"
            strokeWidth="2"
          />
          <rect x="605" y="401" width="120" height="76" rx="4" fill="#FBF7F1" />
          {/* Header bar */}
          <rect x="605" y="401" width="120" height="14" rx="4" fill="#EFE6D8" />
          <circle cx="614" cy="408" r="2.4" fill="#C86D51" />
          <circle cx="622" cy="408" r="2.4" fill="#F4B860" />
          <circle cx="630" cy="408" r="2.4" fill="#6E8B6B" />
          {/* Live status indicator */}
          <circle cx="716" cy="408" r="2.8" fill="#6E8B6B" className="anim-code-blink" />
          {/* Profile card UI */}
          <circle cx="626" cy="436" r="12" fill="#E8DCCB" stroke="#2B2523" strokeWidth="1.2" />
          <circle cx="626" cy="433" r="5" fill="#8C5A3C" />
          <path d="M618 445 Q626 439 634 445" fill="#1F7A7A" />
          <rect x="644" y="427" width="66" height="6" rx="3" fill="#2B2523" opacity="0.82" />
          <rect x="644" y="437" width="46" height="5" rx="2.5" fill="#1F7A7A" />
          {/* Bio lines */}
          <rect x="615" y="456" width="98" height="4" rx="2" fill="#D4C6B4" />
          <rect x="615" y="464" width="82" height="4" rx="2" fill="#D4C6B4" />
          {/* Monitor chin power LED */}
          <circle cx="723" cy="482" r="1.4" fill="#6E8B6B" />
        </g>

        {/* Right Primary Monitor: Live Code & Data Pipeline IDE */}
        <g id="desk-monitor-right">
          <rect
            x="748"
            y="382"
            width="188"
            height="104"
            rx="7"
            fill="#2B2523"
            stroke="#1A1615"
            strokeWidth="2"
          />
          <rect x="755" y="389" width="174" height="88" rx="4" fill="#1E242B" />
          {/* IDE Sidebar */}
          <rect x="755" y="389" width="26" height="88" rx="3" fill="#171C22" />
          <rect x="761" y="399" width="14" height="3.5" rx="1.5" fill="#5CC8D7" opacity="0.8" />
          <rect x="761" y="408" width="11" height="3.5" rx="1.5" fill="#7D8A99" opacity="0.6" />
          <rect x="761" y="417" width="13" height="3.5" rx="1.5" fill="#7D8A99" opacity="0.6" />
          <rect x="761" y="426" width="10" height="3.5" rx="1.5" fill="#F4B860" opacity="0.7" />
          {/* Code Lines */}
          <rect x="790" y="399" width="34" height="4" rx="2" fill="#5CC8D7" />
          <rect x="829" y="399" width="48" height="4" rx="2" fill="#F4B860" />
          <rect x="798" y="409" width="24" height="4" rx="2" fill="#E29D86" />
          <rect x="827" y="409" width="66" height="4" rx="2" fill="#D8E2EC" opacity="0.8" />
          <rect x="798" y="419" width="54" height="4" rx="2" fill="#94B08E" />
          <rect x="857" y="419" width="38" height="4" rx="2" fill="#5CC8D7" opacity="0.85" />
          <rect x="790" y="429" width="42" height="4" rx="2" fill="#D8E2EC" opacity="0.65" />
          {/* Blinking IDE Cursor */}
          <rect x="836" y="428" width="4" height="6" rx="1" fill="#F4B860" className="anim-code-blink" />
          {/* Bottom Mini Pipeline Strip (ETL -> QA -> FHIR) */}
          <rect x="789" y="445" width="132" height="24" rx="4" fill="#252E38" />
          <line x1="812" y1="457" x2="898" y2="457" stroke="#5CC8D7" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="810" cy="457" r="5" fill="#C86D51" />
          <circle cx="855" cy="457" r="5" fill="#F4B860" className="anim-code-blink" />
          <circle cx="900" cy="457" r="5" fill="#2FA4A4" />
          {/* Monitor chin LED */}
          <circle cx="927" cy="482" r="1.4" fill="#5CC8D7" />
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

        {/* Glazed Terracotta Coffee Mug + Rising Steam (Transfers seamlessly into character's hand during sips) */}
        {!isMugInHand && (
          <g id="desk-coffee-mug">
            <ellipse cx="932" cy="530" rx="14" ry="3.6" fill="#2B2523" opacity="0.2" />
            {/* Mug handle */}
            <path
              d="M944 507 C953 507 953 522 944 522"
              fill="none"
              stroke="#C86D51"
              strokeWidth="3.2"
            />
            <path
              d="M944 507 C953 507 953 522 944 522"
              fill="none"
              stroke="#2B2523"
              strokeWidth="1.2"
            />
            {/* Mug cylinder */}
            <rect x="920" y="502" width="24" height="27" rx="4" fill="#C86D51" stroke="#2B2523" strokeWidth="1.6" />
            <ellipse cx="932" cy="503" rx="12" ry="3.5" fill="#F6EFE6" stroke="#2B2523" strokeWidth="1.4" />
            <ellipse cx="932" cy="503.5" rx="8.5" ry="2" fill="#4A2E21" />
            {/* Rising procedural steam wisps */}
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
        {/* Lamp Base */}
        <ellipse cx="534" cy="524" rx="22" ry="6" fill="#1F7A7A" stroke="#2B2523" strokeWidth="1.8" />
        <ellipse cx="534" cy="520" rx="16" ry="4" fill="#2FA4A4" stroke="#2B2523" strokeWidth="1.4" />
        {/* Lower & Upper Articulated Brass Arms */}
        <line x1="534" y1="518" x2="514" y2="452" stroke="#D4A359" strokeWidth="5" strokeLinecap="round" />
        <line x1="534" y1="518" x2="514" y2="452" stroke="#2B2523" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="514" y1="452" x2="560" y2="394" stroke="#D4A359" strokeWidth="4.6" strokeLinecap="round" />
        <line x1="514" y1="452" x2="560" y2="394" stroke="#2B2523" strokeWidth="1.3" strokeLinecap="round" />
        {/* Elbow Joint Rivet */}
        <circle cx="514" cy="452" r="5" fill="#2B2523" stroke="#D4A359" strokeWidth="1.8" />
        {/* Lamp Dome Shade */}
        <path
          d="M554 388 C568 380 588 394 590 416 L552 426 C546 408 548 393 554 388 Z"
          fill="#1F7A7A"
          stroke="#2B2523"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Glowing Warm Bulb Rim Under Shade */}
        <ellipse
          cx="571"
          cy="421"
          rx="18"
          ry="6"
          transform="rotate(-14 571 421)"
          fill={lighting.isLampOn ? '#FFE2A8' : '#D6C8B6'}
          stroke="#2B2523"
          strokeWidth="1.4"
        />
        {lighting.effectiveLampIntensity > 0.05 && (
          <circle
            cx="572"
            cy="423"
            r="9"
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
