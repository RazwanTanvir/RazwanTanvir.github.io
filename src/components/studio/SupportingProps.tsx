import { useState } from 'react';
import type { StudioPetType } from '../../data/characterProfile';
import type { CameraFocusId } from '../../engine/cameraPresets';
import type { StudioLightingState } from '../../engine/lightingEngine';
import type { HoverHandler } from './types';

interface SupportingWallPropsInput {
  lighting: StudioLightingState;
  onSelectFocus: (focus: CameraFocusId) => void;
  onHover: HoverHandler;
}

interface SupportingFloorLifeInput {
  lighting: StudioLightingState;
  petType: StudioPetType;
  onPetClicked: () => void;
  onHover: HoverHandler;
}

/**
 * Layer 1 Supporting Wall Fixtures:
 * - Lower-Left Research & Notes Bookshelf
 * - Back-Right Magnetic Career Whiteboard & Availability Calendar
 * - Right Foreground Studio Door Trim & Vintage Teal Wall Mailbox (Flag Flips on Hover!)
 */
export function SupportingWallProps({
  lighting: _lighting,
  onSelectFocus,
  onHover,
}: SupportingWallPropsInput) {
  return (
    <g id="studio-supporting-wall-props">
      {/* ==================== LOWER-LEFT BOOKSHELF (RESEARCH & NOTES) ==================== */}
      <g
        id="studio-bookshelf-nook"
        role="button"
        tabIndex={0}
        aria-label="Research and Notes Bookshelf: published papers and NLP paper summaries. Click to inspect."
        className="studio-interactive"
        onClick={() => onSelectFocus('wall')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectFocus('wall');
          }
        }}
        onMouseMove={(e) =>
          onHover({
            title: 'Research & Notes Bookshelf',
            subtitle: 'NLP paper summaries, publications & engineering notes',
            badge: 'Reading Nook',
            clientX: e.clientX,
            clientY: e.clientY,
          })
        }
        onMouseLeave={() => onHover(null)}
      >
        {/* Floor contact shadow */}
        <polygon points="14,724 214,616 226,626 24,738" fill="#2B2523" opacity="0.24" />
        {/* Side walnut panel */}
        <polygon points="184,502 212,494 212,616 184,630" fill="#6A412A" stroke="#2B2523" strokeWidth="1.6" />
        {/* Front perspective cabinet carcass */}
        <polygon points="16,522 184,502 184,630 16,722" fill="#8C5A3C" stroke="#2B2523" strokeWidth="1.8" />
        {/* Upper Book Cubby */}
        <polygon points="26,534 174,515 174,564 26,608" fill="#5D3722" stroke="#2B2523" strokeWidth="1.3" />
        {/* Varied-height colorful book spines (harmonized to studio palette) */}
        <g stroke="#2B2523" strokeWidth="1.2">
          <polygon points="32,550 45,548 45,602 32,606" fill="#1F7A7A" />
          <polygon points="46,542 60,540 60,598 46,602" fill="#C86D51" />
          <polygon points="61,548 72,546 72,594 61,598" fill="#F4B860" />
          <polygon points="73,538 87,536 87,590 73,594" fill="#6E8B6B" />
          <polygon points="88,544 100,542 100,586 88,590" fill="#E8DCCB" />
          {/* Tilted leaning notebook */}
          <polygon points="106,540 118,538 128,578 115,582" fill="#2FA4A4" />
          {/* Horizontal stacked research papers */}
          <polygon points="134,556 170,550 170,558 134,565" fill="#FBF7F1" />
          <polygon points="134,565 170,558 170,564 134,572" fill="#E29D86" />
        </g>

        {/* Lower Book Cubby */}
        <polygon points="26,620 174,574 174,622 26,706" fill="#5D3722" stroke="#2B2523" strokeWidth="1.3" />
        <g stroke="#2B2523" strokeWidth="1.2">
          <polygon points="34,634 48,629 48,694 34,702" fill="#C86D51" />
          <polygon points="49,626 64,621 64,684 49,693" fill="#2B2523" />
          <polygon points="65,624 80,619 80,675 65,684" fill="#1F7A7A" />
          <polygon points="81,622 95,617 95,666 81,675" fill="#D4A359" />
          {/* Neat wooden storage bin on lower right */}
          <polygon points="116,602 168,584 168,619 116,650" fill="#B57E59" />
        </g>
      </g>

      {/* ==================== BACK-RIGHT CAREER WHITEBOARD & CALENDAR ==================== */}
      <g
        id="studio-career-whiteboard"
        role="button"
        tabIndex={0}
        aria-label="Career Whiteboard and Availability Calendar: experience timeline and current status. Click to inspect."
        className="studio-interactive"
        onClick={() => onSelectFocus('desk')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectFocus('desk');
          }
        }}
        onMouseMove={(e) =>
          onHover({
            title: 'Career Whiteboard & Calendar',
            subtitle: 'Experience timeline & availability status magnet',
            badge: 'Timeline',
            clientX: e.clientX,
            clientY: e.clientY,
          })
        }
        onMouseLeave={() => onHover(null)}
      >
        {/* 3D Mitered Oak Whiteboard Frame + Soft Wall Shadow */}
        <g filter="url(#soft-shadow-md)">
          <rect x="1118" y="130" width="206" height="214" rx="9" fill="url(#mat-oak-frame)" stroke="#6A412A" strokeWidth="1.2" strokeOpacity="0.45" />
          {/* Glossy off-white dry-erase recessed panel */}
          <rect x="1126" y="138" width="190" height="196" rx="4.5" fill="#FBF8F3" stroke="#8C5A3C" strokeWidth="1" strokeOpacity="0.35" />
          {/* Subtle diagonal glass sheen across whiteboard */}
          <polygon points="1128,140 1205,140 1152,332 1128,332" fill="#FFFFFF" opacity="0.45" pointerEvents="none" />
        </g>

        {/* Calendar / Availability Header Strip */}
        <rect x="1136" y="148" width="170" height="26" rx="5" fill="#EFE6D8" />
        <circle cx="1150" cy="161" r="5" fill="#6E8B6B" className="anim-code-blink" />
        <rect x="1161" y="157" width="74" height="7" rx="3" fill="#2B2523" opacity="0.78" />
        <rect x="1256" y="155" width="40" height="12" rx="6" fill="#D7EDED" stroke="#1F7A7A" strokeWidth="1" />

        {/* Horizontal Career Timeline Track */}
        <line x1="1144" y1="226" x2="1298" y2="226" stroke="#1F7A7A" strokeWidth="2.8" strokeLinecap="round" />
        {/* 4 Milestone Nodes */}
        <g>
          <circle cx="1156" cy="226" r="6" fill="#C86D51" stroke="#2B2523" strokeWidth="1.3" />
          <rect x="1142" y="198" width="28" height="18" rx="3" fill="#F5CFC2" stroke="#2B2523" strokeWidth="1" />

          <circle cx="1202" cy="226" r="6" fill="#F4B860" stroke="#2B2523" strokeWidth="1.3" />
          <rect x="1188" y="238" width="30" height="18" rx="3" fill="#FBE4A0" stroke="#2B2523" strokeWidth="1" />

          <circle cx="1248" cy="226" r="6" fill="#6E8B6B" stroke="#2B2523" strokeWidth="1.3" />
          <rect x="1234" y="198" width="30" height="18" rx="3" fill="#DCE9D5" stroke="#2B2523" strokeWidth="1" />

          <circle cx="1290" cy="226" r="7" fill="#1F7A7A" stroke="#2B2523" strokeWidth="1.4" />
          <rect x="1272" y="238" width="34" height="20" rx="3" fill="#D7EDED" stroke="#1F7A7A" strokeWidth="1.2" />
        </g>

        {/* Mini Weekly Focus Grid */}
        <g fill="#E8DCCB" opacity="0.8">
          <rect x="1140" y="278" width="22" height="16" rx="2" />
          <rect x="1167" y="278" width="22" height="16" rx="2" fill="#D7EDED" />
          <rect x="1194" y="278" width="22" height="16" rx="2" />
          <rect x="1221" y="278" width="22" height="16" rx="2" fill="#FBE4A0" />
          <rect x="1248" y="278" width="22" height="16" rx="2" />
          <rect x="1275" y="278" width="22" height="16" rx="2" fill="#DCE9D5" />
        </g>
        <line x1="1140" y1="308" x2="1240" y2="308" stroke="#8C5A3C" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        <line x1="1140" y1="318" x2="1215" y2="318" stroke="#8C5A3C" strokeWidth="2" strokeLinecap="round" opacity="0.35" />

        {/* Bottom Marker Tray with Teal & Terracotta Dry-Erase Markers */}
        <rect x="1152" y="340" width="138" height="8" rx="2" fill="#8C5A3C" stroke="#2B2523" strokeWidth="1.4" />
        <rect x="1170" y="335" width="34" height="5" rx="2" fill="#1F7A7A" stroke="#2B2523" strokeWidth="1" />
        <rect x="1210" y="335" width="34" height="5" rx="2" fill="#C86D51" stroke="#2B2523" strokeWidth="1" />
        <rect x="1254" y="333" width="20" height="7" rx="1.5" fill="#4A403C" stroke="#2B2523" strokeWidth="1" />
      </g>

      {/* ==================== RIGHT EDGE: STUDIO DOOR TRIM & WALL MAILBOX ==================== */}
      <g id="studio-door-and-mailbox">
        {/* Warm studio door jamb framing far right edge */}
        <polygon points="1560,180 1600,152 1600,775 1560,746" fill="#EFE6D8" stroke="#2B2523" strokeWidth="1.6" />
        <polygon points="1576,192 1600,175 1600,758 1576,742" fill="#C79A6B" stroke="#2B2523" strokeWidth="1.5" />

        {/* Crisp CONTACT Doorframe Plaque Mounted Cleanly Above Wall Mailbox */}
        <g transform="translate(1565, 378) skewY(-10)" pointerEvents="none" style={{ userSelect: 'none' }}>
          <rect
            x="-31"
            y="-12"
            width="62"
            height="18"
            rx="4"
            fill="#D7EDED"
            stroke="#1F7A7A"
            strokeWidth="1.3"
          />
          <text
            x="0"
            y="0.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            letterSpacing="1.1"
            fontFamily="var(--font-display)"
            fill="#155858"
          >
            CONTACT
          </text>
        </g>

        {/* Vintage Matte-Teal Wall Mailbox (Clicking opens Contact!) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Studio Wall Mailbox: Click to open Contact card and send a message."
          className="studio-interactive mailbox-group"
          onClick={() => onSelectFocus('contact')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectFocus('contact');
            }
          }}
          onMouseMove={(e) =>
            onHover({
              title: 'Studio Mailbox · Contact',
              subtitle: 'Drop a note, copy email, or open LinkedIn & GitHub',
              badge: 'Zone 5',
              clientX: e.clientX,
              clientY: e.clientY,
            })
          }
          onMouseLeave={() => onHover(null)}
        >
          {/* Invisible comfortable hit area */}
          <rect x="1532" y="380" width="68" height="120" fill="transparent" />
          {/* Glossy 3D Teal Wall Mailbox Body */}
          <g filter="url(#soft-shadow-sm)">
            <path
              d="M1546 410 Q1568 394 1588 416 V484 L1546 468 Z"
              fill="url(#mat-teal-gloss)"
              stroke="#124A4A"
              strokeWidth="1.3"
              strokeOpacity="0.55"
              strokeLinejoin="round"
            />
            <polygon points="1552,422 1581,431 1581,437 1552,428" fill="#0F4242" />
            <polygon points="1555,416 1577,423 1577,433 1555,426" fill="#FBF7F1" stroke="#2B2523" strokeWidth="0.9" strokeOpacity="0.45" />
            <polyline points="1555,416 1566,426 1577,423" fill="none" stroke="#C86D51" strokeWidth="1.2" />
            <polygon points="1554,446 1578,454 1578,464 1554,456" fill="url(#mat-gold-metallic)" stroke="#6B4716" strokeWidth="0.9" strokeOpacity="0.5" />
          </g>
          {/* Playful Flip-Up Terracotta Flag */}
          <g className="mailbox-flag">
            <rect x="1541" y="426" width="4" height="24" rx="1.5" fill="#C86D51" stroke="#2B2523" strokeWidth="1" />
            <polygon points="1541,426 1530,422 1530,432 1541,435" fill="#C86D51" stroke="#2B2523" strokeWidth="1" />
          </g>
        </g>
      </g>
    </g>
  );
}

/**
 * Layer 2 Ambient Studio Life:
 * - Floor Monstera deliciosa plant in a ribbed terracotta pot on a wooden stand
 * - Cozy Quilted Pet Cushion + Clickable Napping Pet Companion (emits heart on click!)
 */
export function SupportingFloorLife({
  lighting,
  petType,
  onPetClicked,
  onHover,
}: SupportingFloorLifeInput) {
  const [petTick, setPetTick] = useState(0);

  const handlePetInteract = () => {
    setPetTick((n) => n + 1);
    onPetClicked();
  };

  return (
    <g id="studio-floor-life">
      {/* ==================== FLOOR MONSTERA DELICIOSA PLANT ==================== */}
      <g id="studio-monstera-plant" pointerEvents="none">
        {/* Floor shadow */}
        <ellipse
          cx={302 + lighting.shadowDx * 0.45}
          cy={694 + lighting.shadowDy * 0.2}
          rx="48"
          ry="13"
          fill="#2B2523"
          opacity={lighting.isNightMood ? 0.35 : 0.18}
        />

        {/* Wooden Plant Stand Legs */}
        <g stroke="#2B2523" strokeWidth="1.6" strokeLinecap="round">
          <line x1="274" y1="664" x2="268" y2="696" stroke="#6A412A" strokeWidth="5" />
          <line x1="330" y1="664" x2="336" y2="696" stroke="#6A412A" strokeWidth="5" />
          <line x1="270" y1="680" x2="334" y2="680" stroke="#6A412A" strokeWidth="4" />
        </g>

        {/* Sculpted 3D Monstera Foliage Leaves */}
        <g className="anim-leaf-slow" filter="url(#soft-shadow-sm)">
          <path d="M302 612 Q284 560 258 538" fill="none" stroke="#3E593C" strokeWidth="4.2" strokeLinecap="round" />
          <path
            d="M258 538 C234 522 230 554 252 572 C266 582 280 564 258 538 Z"
            fill="url(#mat-leaf-3d)"
            stroke="#2E422C"
            strokeWidth="1.1"
            strokeOpacity="0.45"
          />
          <path d="M302 612 Q296 544 294 494" fill="none" stroke="#3E593C" strokeWidth="4.2" strokeLinecap="round" />
          <path
            d="M294 494 C266 472 258 518 286 540 C316 548 330 502 294 494 Z"
            fill="url(#mat-leaf-3d)"
            stroke="#2E422C"
            strokeWidth="1.1"
            strokeOpacity="0.45"
          />
          <line x1="292" y1="504" x2="290" y2="532" stroke="#B7D1B2" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        <g className="anim-leaf-alt" filter="url(#soft-shadow-sm)">
          <path d="M304 612 Q328 552 348 524" fill="none" stroke="#3E593C" strokeWidth="4.2" strokeLinecap="round" />
          <path
            d="M348 524 C324 504 316 544 338 564 C364 570 374 532 348 524 Z"
            fill="url(#mat-leaf-3d)"
            stroke="#2E422C"
            strokeWidth="1.1"
            strokeOpacity="0.45"
          />
          <path d="M304 614 Q340 582 366 576" fill="none" stroke="#3E593C" strokeWidth="3.6" strokeLinecap="round" />
          <path
            d="M366 576 C346 560 338 590 358 604 C376 608 386 586 366 576 Z"
            fill="url(#mat-leaf-3d)"
            stroke="#2E422C"
            strokeWidth="1.1"
            strokeOpacity="0.45"
          />
        </g>

        {/* 3D Glazed Ribbed Terracotta Planter Pot */}
        <g filter="url(#soft-shadow-md)">
          <polygon
            points="268,608 336,608 328,670 276,670"
            fill="url(#mat-terracotta-cyl)"
            stroke="#6B2F1F"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeLinejoin="round"
          />
          <rect x="262" y="598" width="80" height="13" rx="4.5" fill="url(#mat-terracotta-cyl)" stroke="#6B2F1F" strokeWidth="1.1" strokeOpacity="0.45" />
          <rect x="280" y="614" width="6" height="48" rx="3" fill="#FFFFFF" opacity="0.18" />
        </g>
      </g>

      {/* ==================== COZY PET CUSHION & STUDIO PET COMPANION ==================== */}
      <g
        id="studio-pet-cushion"
        role="button"
        tabIndex={0}
        aria-label={`Cozy studio ${petType} sleeping on a floor cushion. Click to pet!`}
        className="studio-interactive"
        onClick={handlePetInteract}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handlePetInteract();
          }
        }}
        onMouseMove={(e) =>
          onHover({
            title: 'Studio Companion',
            subtitle: `Click to call Razwan over to pet the ${petType}!`,
            badge: 'Ambient Life',
            clientX: e.clientX,
            clientY: e.clientY,
          })
        }
        onMouseLeave={() => onHover(null)}
      >
        {/* Floor contact shadow */}
        <ellipse
          cx={1224 + lighting.shadowDx * 0.4}
          cy={726 + lighting.shadowDy * 0.2}
          rx="74"
          ry="20"
          fill="#2B2523"
          opacity={lighting.isNightMood ? 0.38 : 0.2}
        />
        {/* Plush Pillow-Shaded Quilted Cushion */}
        <g filter="url(#soft-shadow-md)">
          <ellipse cx="1222" cy="712" rx="70" ry="26" fill="url(#mat-cushion-3d)" stroke="#8C7B68" strokeWidth="1.2" strokeOpacity="0.45" />
          <ellipse cx="1222" cy="705" rx="58" ry="19" fill="#FBF7F0" stroke="#C86D51" strokeWidth="1.8" strokeDasharray="6 4" strokeOpacity="0.72" />
        </g>

        {/* Plush 3D Curled-Up Warm Studio Companion */}
        <g className="anim-leaf-slow" filter="url(#soft-shadow-sm)">
          <ellipse cx="1220" cy="698" rx="34" ry="18" fill="url(#mat-cat-fur-3d)" stroke="#6B3D22" strokeWidth="1.2" strokeOpacity="0.48" />
          <path
            d="M1248 702 C1262 706 1254 716 1234 714"
            fill="none"
            stroke="#B6764D"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="1196" cy="692" r="15" fill="url(#mat-cat-fur-3d)" stroke="#6B3D22" strokeWidth="1.2" strokeOpacity="0.48" />
          {petType === 'cat' ? (
            <>
              <polygon points="1184,684 1182,670 1194,679" fill="url(#mat-cat-fur-3d)" stroke="#6B3D22" strokeWidth="1.1" strokeOpacity="0.48" />
              <polygon points="1202,678 1212,670 1210,685" fill="url(#mat-cat-fur-3d)" stroke="#6B3D22" strokeWidth="1.1" strokeOpacity="0.48" />
              <circle cx="1196.5" cy="698" r="1.6" fill="#C86D51" />
            </>
          ) : (
            <>
              <ellipse cx="1182" cy="694" rx="5.5" ry="10" transform="rotate(14 1182 694)" fill="#A66B46" stroke="#6B3D22" strokeWidth="1.1" strokeOpacity="0.48" />
              <ellipse cx="1210" cy="694" rx="5.5" ry="10" transform="rotate(-14 1210 694)" fill="#A66B46" stroke="#6B3D22" strokeWidth="1.1" strokeOpacity="0.48" />
              <ellipse cx="1196.5" cy="698" rx="3.5" ry="2.4" fill="#2B2523" />
            </>
          )}
          <path d="M1189 694 Q1192 697 1195 694" fill="none" stroke="#3B2418" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M1198 694 Q1201 697 1204 694" fill="none" stroke="#3B2418" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Floating Terracotta Heart Feedback on Click */}
        {petTick > 0 && (
          <g key={petTick} className="anim-pet-heart" pointerEvents="none">
            <path
              d="M1214 662 C1214 657 1207 655 1205 660 C1203 655 1196 657 1196 662 C1196 668 1205 674 1205 674 C1205 674 1214 668 1214 662 Z"
              fill="#C86D51"
              stroke="#2B2523"
              strokeWidth="1.2"
            />
          </g>
        )}
      </g>
    </g>
  );
}
