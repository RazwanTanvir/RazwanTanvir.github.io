import { STUDIO_CONTENT } from '../../data/studioContent';
import type { CameraFocusId } from '../../engine/cameraPresets';
import type { StudioLightingState } from '../../engine/lightingEngine';
import type { HoverHandler } from './types';

interface ProjectShelvesZoneProps {
  lighting: StudioLightingState;
  activeFocus: CameraFocusId;
  onSelectProject: (projectId: string) => void;
  onSelectFocus: (focus: CameraFocusId) => void;
  onHover: HoverHandler;
}

/**
 * Layer 1 — Left Perspective Wall Floating Walnut Project Shelves:
 * 3 staggered walnut shelves angled smoothly along the left wall plane,
 * holding 6 custom-crafted miniature artifacts corresponding to STUDIO_CONTENT.projects,
 * plus a trailing pothos vine & subtle nighttime under-shelf warm glow.
 */
export function ProjectShelvesZone({
  lighting,
  activeFocus,
  onSelectProject,
  onSelectFocus,
  onHover,
}: ProjectShelvesZoneProps) {
  const byId = Object.fromEntries(STUDIO_CONTENT.projects.map((p) => [p.id, p]));
  const isShelvesFocused = activeFocus === 'shelves';

  const handleArtifactClick = (e: React.MouseEvent | React.KeyboardEvent, projectId: string) => {
    e.stopPropagation();
    onSelectProject(projectId);
    onSelectFocus('shelves');
  };

  return (
    <g
      id="studio-project-shelves"
      role="button"
      tabIndex={0}
      aria-label="Project Shelves on the left wall: 6 curated software and data projects. Click to explore."
      className="studio-interactive"
      onClick={() => onSelectFocus(isShelvesFocused ? 'full' : 'shelves')}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectFocus(isShelvesFocused ? 'full' : 'shelves');
        }
      }}
    >
      {/* Subtle nighttime warm under-shelf accent LEDs */}
      {lighting.isNightMood && (
        <g opacity="0.28" pointerEvents="none">
          <polygon points="28,218 206,240 206,262 28,242" fill="#F4B860" />
          <polygon points="28,332 206,348 206,370 28,356" fill="#F4B860" />
          <polygon points="28,446 206,456 206,476 28,468" fill="#F4B860" />
        </g>
      )}

      {/* ==================== SHELF 1 (TOP): DATA & HEALTHCARE ==================== */}
      <g id="shelf-tier-1">
        {/* Iron mounting brackets */}
        <path d="M56 218 V234 L72 220" fill="none" stroke="#3B3330" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M168 231 V246 L184 233" fill="none" stroke="#3B3330" strokeWidth="3.5" strokeLinecap="round" />
        {/* Perspective walnut shelf plank */}
        <polygon points="22,204 198,224 214,234 38,216" fill="#A67251" stroke="#2B2523" strokeWidth="1.6" />
        <polygon points="22,204 38,216 214,234 214,244 38,226 22,214" fill="#7A4B30" stroke="#2B2523" strokeWidth="1.6" />
        {/* Brass shelf category tag */}
        <polygon points="34,218 70,222 70,231 34,227" fill="#D4A359" stroke="#2B2523" strokeWidth="1" />
        <text x="52" y="227" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#2B2523">
          DATA
        </text>

        {/* Artifact 1: FHIR Synthetic Server (Mini Server Tower w/ Heartbeat LED) */}
        <g
          className="shelf-artifact"
          role="button"
          tabIndex={0}
          aria-label={`Project: ${byId['fhir-synthetic-server']?.title}`}
          onClick={(e) => handleArtifactClick(e, 'fhir-synthetic-server')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleArtifactClick(e, 'fhir-synthetic-server');
            }
          }}
          onMouseMove={(e) => {
            e.stopPropagation();
            const p = byId['fhir-synthetic-server'];
            if (p) {
              onHover({
                title: p.title,
                subtitle: p.tagline,
                badge: p.shelfCategory,
                clientX: e.clientX,
                clientY: e.clientY,
              });
            }
          }}
          onMouseLeave={() => onHover(null)}
        >
          <polygon points="56,162 94,167 94,214 56,209" fill="#2E3840" stroke="#2B2523" strokeWidth="1.6" />
          <polygon points="94,167 104,162 104,209 94,214" fill="#1E252B" stroke="#2B2523" strokeWidth="1.5" />
          {/* Rack bays */}
          <rect x="61" y="172" width="28" height="6" rx="1.5" fill="#1B2228" />
          <rect x="61" y="182" width="28" height="6" rx="1.5" fill="#1B2228" />
          <rect x="61" y="192" width="28" height="14" rx="2" fill="#172A2E" />
          {/* Pulsing Teal Heartbeat / FHIR line */}
          <polyline
            points="63,199 69,199 72,194 75,204 78,197 82,199 87,199"
            fill="none"
            stroke="#5CC8D7"
            strokeWidth="1.6"
            className="anim-code-blink"
          />
          <circle cx="84" cy="175" r="1.8" fill="#6E8B6B" />
          <circle cx="84" cy="185" r="1.8" fill="#F4B860" />
        </g>

        {/* Artifact 2: BlockchainForkTree (Branching Crystal Sculpture in Glass Cloche) */}
        <g
          className="shelf-artifact"
          role="button"
          tabIndex={0}
          aria-label={`Project: ${byId['forktree-repo-platform']?.title}`}
          onClick={(e) => handleArtifactClick(e, 'forktree-repo-platform')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleArtifactClick(e, 'forktree-repo-platform');
            }
          }}
          onMouseMove={(e) => {
            e.stopPropagation();
            const p = byId['forktree-repo-platform'];
            if (p) {
              onHover({
                title: p.title,
                subtitle: p.tagline,
                badge: p.shelfCategory,
                clientX: e.clientX,
                clientY: e.clientY,
              });
            }
          }}
          onMouseLeave={() => onHover(null)}
        >
          {/* Walnut cloche base */}
          <ellipse cx="152" cy="221" rx="22" ry="5" fill="#6A412A" stroke="#2B2523" strokeWidth="1.4" />
          {/* Branching Fork Tree Nodes inside */}
          <g stroke="#1F7A7A" strokeWidth="2" strokeLinecap="round">
            <line x1="152" y1="218" x2="152" y2="202" />
            <line x1="152" y1="202" x2="142" y2="190" />
            <line x1="152" y1="202" x2="162" y2="191" />
            <line x1="142" y1="190" x2="139" y2="180" />
            <line x1="162" y1="191" x2="165" y2="181" />
          </g>
          <circle cx="152" cy="202" r="3.5" fill="#F4B860" stroke="#2B2523" strokeWidth="1" />
          <circle cx="142" cy="190" r="3" fill="#2FA4A4" stroke="#2B2523" strokeWidth="1" />
          <circle cx="162" cy="191" r="3" fill="#2FA4A4" stroke="#2B2523" strokeWidth="1" />
          <circle cx="139" cy="180" r="2.6" fill="#C86D51" />
          <circle cx="165" cy="181" r="2.6" fill="#C86D51" />
          {/* Glass Dome */}
          <path
            d="M133 219 V192 C133 176 171 176 171 192 V219"
            fill="#E8F6F8"
            fillOpacity="0.28"
            stroke="#2B2523"
            strokeWidth="1.4"
          />
          <path d="M139 187 Q142 180 149 179" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Trailing Pothos Vine Cascading from Top-Right Shelf Edge */}
        <g className="anim-leaf-slow" pointerEvents="none">
          <path d="M188 220 Q198 250 190 278 Q202 296 196 318" fill="none" stroke="#4E6B4C" strokeWidth="2.2" />
          <ellipse cx="183" cy="236" rx="7" ry="4.5" transform="rotate(-25 183 236)" fill="#6E8B6B" stroke="#2B2523" strokeWidth="1" />
          <ellipse cx="198" cy="252" rx="7.5" ry="4.5" transform="rotate(28 198 252)" fill="#7E9E7A" stroke="#2B2523" strokeWidth="1" />
          <ellipse cx="184" cy="272" rx="6.5" ry="4" transform="rotate(-20 184 272)" fill="#6E8B6B" stroke="#2B2523" strokeWidth="1" />
          <ellipse cx="198" cy="296" rx="6" ry="3.8" transform="rotate(22 198 296)" fill="#4E6B4C" stroke="#2B2523" strokeWidth="1" />
          <ellipse cx="194" cy="318" rx="5" ry="3.5" transform="rotate(-15 194 318)" fill="#94B08E" stroke="#2B2523" strokeWidth="1" />
        </g>
      </g>

      {/* ==================== SHELF 2 (MIDDLE): WEB & TOOLS ==================== */}
      <g id="shelf-tier-2">
        <path d="M56 332 V348 L72 334" fill="none" stroke="#3B3330" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M168 342 V358 L184 344" fill="none" stroke="#3B3330" strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="22,318 198,334 214,344 38,330" fill="#A67251" stroke="#2B2523" strokeWidth="1.6" />
        <polygon points="22,318 38,330 214,344 214,354 38,340 22,328" fill="#7A4B30" stroke="#2B2523" strokeWidth="1.6" />
        <polygon points="34,332 68,335 68,344 34,341" fill="#D4A359" stroke="#2B2523" strokeWidth="1" />
        <text x="51" y="340.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#2B2523">
          WEB
        </text>

        {/* Artifact 3: U.S. Visa Alert Engine (Folded Broadsheet Dispatch + Brass Alert Bell) */}
        <g
          className="shelf-artifact"
          role="button"
          tabIndex={0}
          aria-label={`Project: ${byId['visa-bulletin-tracker']?.title}`}
          onClick={(e) => handleArtifactClick(e, 'visa-bulletin-tracker')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleArtifactClick(e, 'visa-bulletin-tracker');
            }
          }}
          onMouseMove={(e) => {
            e.stopPropagation();
            const p = byId['visa-bulletin-tracker'];
            if (p) {
              onHover({
                title: p.title,
                subtitle: p.tagline,
                badge: p.shelfCategory,
                clientX: e.clientX,
                clientY: e.clientY,
              });
            }
          }}
          onMouseLeave={() => onHover(null)}
        >
          {/* Folded news dispatch */}
          <polygon points="48,284 86,288 86,325 48,321" fill="#FBF7F1" stroke="#2B2523" strokeWidth="1.5" />
          <rect x="54" y="292" width="26" height="5" rx="1" fill="#1F7A7A" />
          <line x1="54" y1="302" x2="78" y2="304" stroke="#8C5A3C" strokeWidth="1.6" />
          <line x1="54" y1="308" x2="76" y2="310" stroke="#8C5A3C" strokeWidth="1.6" />
          <line x1="54" y1="314" x2="70" y2="315" stroke="#8C5A3C" strokeWidth="1.6" />
          {/* Tiny Brass Alert Bell beside dispatch */}
          <path
            d="M90 326 C90 314 106 314 106 326 Z"
            fill="#F4B860"
            stroke="#2B2523"
            strokeWidth="1.4"
          />
          <circle cx="98" cy="314" r="2.2" fill="#C86D51" stroke="#2B2523" strokeWidth="1" />
        </g>

        {/* Artifact 4: Tour Map Playback (Brass-Cradled Mini Globe + Terracotta Route Pin) */}
        <g
          className="shelf-artifact"
          role="button"
          tabIndex={0}
          aria-label={`Project: ${byId['tour-map-app']?.title}`}
          onClick={(e) => handleArtifactClick(e, 'tour-map-app')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleArtifactClick(e, 'tour-map-app');
            }
          }}
          onMouseMove={(e) => {
            e.stopPropagation();
            const p = byId['tour-map-app'];
            if (p) {
              onHover({
                title: p.title,
                subtitle: p.tagline,
                badge: p.shelfCategory,
                clientX: e.clientX,
                clientY: e.clientY,
              });
            }
          }}
          onMouseLeave={() => onHover(null)}
        >
          {/* Brass stand & meridian arc */}
          <ellipse cx="148" cy="332" rx="14" ry="4" fill="#D4A359" stroke="#2B2523" strokeWidth="1.3" />
          <line x1="148" y1="322" x2="148" y2="331" stroke="#D4A359" strokeWidth="3.5" />
          <path d="M134 290 A 21 21 0 1 0 164 316" fill="none" stroke="#D4A359" strokeWidth="2.6" />
          {/* Globe sphere */}
          <circle cx="148" cy="303" r="17" fill="#5CA8B0" stroke="#2B2523" strokeWidth="1.5" />
          {/* Landmasses */}
          <path d="M137 296 Q144 292 149 298 Q154 303 146 310 Q138 308 137 296 Z" fill="#94B08E" />
          <path d="M153 295 Q160 296 161 304 Q156 306 153 295 Z" fill="#94B08E" />
          {/* Route arc + glowing terracotta pin */}
          <path d="M140 301 Q148 293 156 301" fill="none" stroke="#FBF7F1" strokeWidth="1.4" strokeDasharray="2 2" />
          <circle cx="156" cy="300" r="3" fill="#C86D51" stroke="#FBF7F1" strokeWidth="1" />
        </g>
      </g>

      {/* ==================== SHELF 3 (BOTTOM): GAMES & RESEARCH ==================== */}
      <g id="shelf-tier-3">
        <path d="M56 446 V462 L72 448" fill="none" stroke="#3B3330" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M168 453 V469 L184 455" fill="none" stroke="#3B3330" strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="22,432 198,443 214,453 38,444" fill="#A67251" stroke="#2B2523" strokeWidth="1.6" />
        <polygon points="22,432 38,444 214,453 214,463 38,454 22,442" fill="#7A4B30" stroke="#2B2523" strokeWidth="1.6" />
        <polygon points="34,446 70,448 70,457 34,455" fill="#D4A359" stroke="#2B2523" strokeWidth="1" />
        <text x="52" y="454.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#2B2523">
          PLAY
        </text>

        {/* Artifact 5: Inkposter (Mini Tabletop Canvas Easel + Ink Bottle) */}
        <g
          className="shelf-artifact"
          role="button"
          tabIndex={0}
          aria-label={`Project: ${byId['inkposter-game']?.title}`}
          onClick={(e) => handleArtifactClick(e, 'inkposter-game')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleArtifactClick(e, 'inkposter-game');
            }
          }}
          onMouseMove={(e) => {
            e.stopPropagation();
            const p = byId['inkposter-game'];
            if (p) {
              onHover({
                title: p.title,
                subtitle: p.tagline,
                badge: p.shelfCategory,
                clientX: e.clientX,
                clientY: e.clientY,
              });
            }
          }}
          onMouseLeave={() => onHover(null)}
        >
          {/* Wooden easel legs */}
          <line x1="60" y1="436" x2="72" y2="392" stroke="#8C5A3C" strokeWidth="3" strokeLinecap="round" />
          <line x1="88" y1="438" x2="76" y2="392" stroke="#8C5A3C" strokeWidth="3" strokeLinecap="round" />
          {/* Canvas */}
          <rect x="55" y="396" width="36" height="30" rx="2" fill="#FBF7F1" stroke="#2B2523" strokeWidth="1.6" />
          {/* Playful brush strokes on mini canvas */}
          <path d="M62 414 Q69 402 76 413 T85 408" fill="none" stroke="#1F7A7A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M65 419 Q73 414 81 420" fill="none" stroke="#C86D51" strokeWidth="2.2" strokeLinecap="round" />
          {/* Tiny Ink Bottle */}
          <rect x="96" y="424" width="14" height="14" rx="3" fill="#2B2523" stroke="#1A1615" strokeWidth="1.2" />
          <rect x="99" y="420" width="8" height="4" rx="1" fill="#1F7A7A" />
        </g>

        {/* Artifact 6: QUBIC 3D (Glowing Translucent Isometric 3x3x3 Cube) */}
        <g
          className="shelf-artifact"
          role="button"
          tabIndex={0}
          aria-label={`Project: ${byId['3d-tic-tac-toe']?.title}`}
          onClick={(e) => handleArtifactClick(e, '3d-tic-tac-toe')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleArtifactClick(e, '3d-tic-tac-toe');
            }
          }}
          onMouseMove={(e) => {
            e.stopPropagation();
            const p = byId['3d-tic-tac-toe'];
            if (p) {
              onHover({
                title: p.title,
                subtitle: p.tagline,
                badge: p.shelfCategory,
                clientX: e.clientX,
                clientY: e.clientY,
              });
            }
          }}
          onMouseLeave={() => onHover(null)}
        >
          {/* Pedestal */}
          <polygon points="136,440 168,442 172,447 132,445" fill="#4A403C" stroke="#2B2523" strokeWidth="1.2" />
          {/* Isometric Cube */}
          <polygon points="152,398 172,408 152,418 132,408" fill="#5CC8D7" fillOpacity="0.48" stroke="#2B2523" strokeWidth="1.5" />
          <polygon points="132,408 152,418 152,440 132,430" fill="#1F7A7A" fillOpacity="0.56" stroke="#2B2523" strokeWidth="1.5" />
          <polygon points="172,408 152,418 152,440 172,430" fill="#2FA4A4" fillOpacity="0.45" stroke="#2B2523" strokeWidth="1.5" />
          {/* Internal 3x3x3 grid pips */}
          <circle cx="152" cy="408" r="2.2" fill="#F4B860" />
          <circle cx="143" cy="422" r="2.2" fill="#C86D51" />
          <circle cx="161" cy="424" r="2.2" fill="#FBF7F1" />
        </g>
      </g>
    </g>
  );
}
