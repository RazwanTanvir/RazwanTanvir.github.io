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
 * Layer 1 — Sculpted Soft-3D Floating Walnut Project Shelves (Left Wall):
 * - 3 thick beveled walnut shelves with top lit planes, warm front faces, shaded undersides & drop shadows
 * - 6 custom-sculpted 3D miniature artifacts with metallic, blown-glass, ceramic & glowing finishes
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
      {/* Subtle nighttime warm under-shelf LED washes */}
      {lighting.isNightMood && (
        <g opacity="0.32" pointerEvents="none" filter="url(#shaft-soft-blur)">
          <polygon points="28,220 208,242 208,266 28,246" fill="#F4B860" />
          <polygon points="28,334 208,350 208,374 28,358" fill="#F4B860" />
          <polygon points="28,448 208,458 208,482 28,472" fill="#F4B860" />
        </g>
      )}

      {/* ==================== SHELF 1 (TOP): DATA & HEALTHCARE ==================== */}
      <g id="shelf-tier-1">
        {/* Matte iron L-brackets */}
        <path d="M56 220 V236 L72 222" fill="none" stroke="#362F2C" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M168 233 V248 L184 235" fill="none" stroke="#362F2C" strokeWidth="3.6" strokeLinecap="round" />

        {/* 3-Face Sculpted Floating Walnut Shelf */}
        <g filter="url(#soft-shadow-md)">
          <polygon points="22,204 198,224 214,234 38,216" fill="url(#mat-walnut-top)" />
          <polygon points="38,216 214,234 214,245 38,227" fill="url(#mat-walnut-front)" />
          <polygon points="22,204 38,216 38,227 22,215" fill="url(#mat-walnut-side)" />
          {/* Crisp top edge specular bevel */}
          <line x1="38" y1="216" x2="214" y2="234" stroke="#F6DEC2" strokeWidth="1.2" opacity="0.65" />
          {/* Brushed brass category plaque */}
          <polygon points="36,218 72,222 72,232 36,228" fill="url(#mat-gold-metallic)" stroke="#6B4716" strokeWidth="0.8" strokeOpacity="0.45" />
          <text x="54" y="227.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#2B2523">
            DATA
          </text>
        </g>

        {/* Artifact 1: 3D Isometric FHIR Synthetic Server Tower */}
        <g
          className="shelf-artifact"
          filter="url(#soft-shadow-sm)"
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
          {/* Ground contact shadow on shelf */}
          <ellipse cx="80" cy="214" rx="22" ry="4.5" fill="#221710" opacity="0.34" />
          {/* Top lit aluminum plane */}
          <polygon points="56,161 68,156 106,161 94,166" fill="#5D6B77" />
          {/* Front brushed graphite face */}
          <polygon points="56,161 94,166 94,214 56,209" fill="url(#mat-server-graphite)" />
          {/* Right shaded side face */}
          <polygon points="94,166 106,161 106,208 94,214" fill="#181E24" />
          {/* Bevel rim highlight */}
          <polyline points="56,161 94,166 94,214" fill="none" stroke="#99AAB8" strokeWidth="0.9" opacity="0.45" />
          {/* Recessed drive bays */}
          <rect x="61" y="171" width="28" height="6" rx="1.5" fill="#12171C" />
          <rect x="61" y="180" width="28" height="6" rx="1.5" fill="#12171C" />
          {/* Glowing Glass ECG Status Screen */}
          <rect x="61" y="190" width="28" height="16" rx="2.5" fill="#11282C" stroke="#2FA4A4" strokeWidth="0.8" strokeOpacity="0.6" />
          <polyline
            points="63,198 69,198 72,193 75,203 78,196 82,198 87,198"
            fill="none"
            stroke="#5CC8D7"
            strokeWidth="1.7"
            filter="url(#glow-teal-soft)"
            className="anim-code-blink"
          />
          <circle cx="84" cy="174" r="1.8" fill="#82D18F" />
          <circle cx="84" cy="183" r="1.8" fill="#F4B860" />
        </g>

        {/* Artifact 2: 3D Blown-Glass Cloche & Glowing BlockchainForkTree Sculpture */}
        <g
          className="shelf-artifact"
          filter="url(#soft-shadow-sm)"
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
          {/* Turned walnut plinth */}
          <ellipse cx="152" cy="222" rx="23" ry="5.5" fill="#221710" opacity="0.32" />
          <ellipse cx="152" cy="220" rx="22" ry="5.5" fill="url(#mat-walnut-front)" />
          <ellipse cx="152" cy="217.5" rx="20" ry="4.5" fill="url(#mat-walnut-top)" />
          {/* Glowing 3D branching crystal tree */}
          <g stroke="#2FA4A4" strokeWidth="2.2" strokeLinecap="round" filter="url(#glow-teal-soft)">
            <line x1="152" y1="216" x2="152" y2="201" />
            <line x1="152" y1="201" x2="142" y2="189" />
            <line x1="152" y1="201" x2="162" y2="190" />
            <line x1="142" y1="189" x2="139" y2="179" />
            <line x1="162" y1="190" x2="165" y2="180" />
          </g>
          <circle cx="152" cy="201" r="3.8" fill="url(#mat-gold-cylinder)" />
          <circle cx="142" cy="189" r="3.2" fill="#5CC8D7" />
          <circle cx="162" cy="190" r="3.2" fill="#5CC8D7" />
          <circle cx="139" cy="179" r="2.8" fill="#E8967B" />
          <circle cx="165" cy="180" r="2.8" fill="#E8967B" />
          {/* Blown Glass Dome with Specular Highlight */}
          <path
            d="M132 218 V190 C132 173 172 173 172 190 V218 Z"
            fill="url(#mat-glass-dome)"
            stroke="#FFFFFF"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <path
            d="M138 189 C139 180 144 177 150 176"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.78"
          />
          {/* Top glass finial knob */}
          <circle cx="152" cy="174" r="3.2" fill="url(#mat-gold-metallic)" />
        </g>

        {/* Dimensional Trailing Pothos Vine */}
        <g className="anim-leaf-slow" pointerEvents="none" filter="url(#soft-shadow-sm)">
          <path d="M188 220 Q198 250 190 278 Q202 296 196 318" fill="none" stroke="#3F5A3D" strokeWidth="2.2" />
          <ellipse cx="183" cy="236" rx="7.5" ry="4.8" transform="rotate(-25 183 236)" fill="url(#mat-leaf-3d)" />
          <ellipse cx="198" cy="252" rx="8" ry="4.8" transform="rotate(28 198 252)" fill="url(#mat-leaf-3d)" />
          <ellipse cx="184" cy="272" rx="7" ry="4.2" transform="rotate(-20 184 272)" fill="url(#mat-leaf-3d)" />
          <ellipse cx="198" cy="296" rx="6.5" ry="4" transform="rotate(22 198 296)" fill="url(#mat-leaf-3d)" />
          <ellipse cx="194" cy="318" rx="5.5" ry="3.5" transform="rotate(-15 194 318)" fill="url(#mat-leaf-3d)" />
        </g>
      </g>

      {/* ==================== SHELF 2 (MIDDLE): WEB & TOOLS ==================== */}
      <g id="shelf-tier-2">
        <path d="M56 334 V350 L72 336" fill="none" stroke="#362F2C" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M168 344 V360 L184 346" fill="none" stroke="#362F2C" strokeWidth="3.6" strokeLinecap="round" />

        <g filter="url(#soft-shadow-md)">
          <polygon points="22,318 198,334 214,344 38,330" fill="url(#mat-walnut-top)" />
          <polygon points="38,330 214,344 214,355 38,341" fill="url(#mat-walnut-front)" />
          <polygon points="22,318 38,330 38,341 22,329" fill="url(#mat-walnut-side)" />
          <line x1="38" y1="330" x2="214" y2="344" stroke="#F6DEC2" strokeWidth="1.2" opacity="0.65" />
          <polygon points="36,332 70,335 70,345 36,342" fill="url(#mat-gold-metallic)" stroke="#6B4716" strokeWidth="0.8" strokeOpacity="0.45" />
          <text x="53" y="341" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#2B2523">
            WEB
          </text>
        </g>

        {/* Artifact 3: 3D Curled Broadsheet Dispatch + Gleaming Brass Desk Bell */}
        <g
          className="shelf-artifact"
          filter="url(#soft-shadow-sm)"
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
          {/* Folded 3D Broadsheet */}
          <polygon points="48,283 85,287 90,284 53,280" fill="#E8DCCB" />
          <polygon points="48,283 85,287 85,325 48,321" fill="#FFFDF9" stroke="#C9B8A3" strokeWidth="0.9" />
          <polygon points="85,287 90,284 90,322 85,325" fill="#DDD0BF" />
          <rect x="54" y="291" width="25" height="5.5" rx="1.2" fill="url(#mat-teal-gloss)" />
          <line x1="54" y1="302" x2="78" y2="304" stroke="#8C5A3C" strokeWidth="1.5" opacity="0.7" />
          <line x1="54" y1="308" x2="76" y2="310" stroke="#8C5A3C" strokeWidth="1.5" opacity="0.6" />
          <line x1="54" y1="314" x2="70" y2="315" stroke="#8C5A3C" strokeWidth="1.5" opacity="0.5" />

          {/* Spun 3D Metallic Brass Service Bell */}
          <ellipse cx="101" cy="328" rx="11.5" ry="3.2" fill="#3B2316" />
          <path d="M91 327 C91 312 111 312 111 327 Z" fill="url(#mat-gold-cylinder)" />
          <path d="M96 318 Q99 314 102 317" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
          <circle cx="101" cy="313" r="2.6" fill="url(#mat-gold-metallic)" />
        </g>

        {/* Artifact 4: 3D Spherical Brass-Cradled Globe (Tour Map Playback) */}
        <g
          className="shelf-artifact"
          filter="url(#soft-shadow-sm)"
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
          <ellipse cx="150" cy="334" rx="15" ry="4" fill="#221710" opacity="0.3" />
          {/* Turned brushed-brass stand & meridian ring */}
          <ellipse cx="150" cy="332" rx="14" ry="4" fill="url(#mat-gold-cylinder)" />
          <line x1="150" y1="321" x2="150" y2="331" stroke="url(#mat-gold-cylinder)" strokeWidth="3.8" />
          <path d="M135 289 A 22 22 0 1 0 166 316" fill="none" stroke="url(#mat-gold-metallic)" strokeWidth="3" strokeLinecap="round" />
          {/* 3D Radial-Shaded Globe Sphere */}
          <circle cx="150" cy="303" r="17.5" fill="url(#mat-globe-sphere)" />
          {/* Sculpted Landmasses */}
          <path d="M138 296 Q146 291 151 298 Q156 303 148 311 Q139 309 138 296 Z" fill="#8FB08A" opacity="0.92" />
          <path d="M155 294 Q163 296 164 305 Q158 307 155 294 Z" fill="#7D9E78" opacity="0.9" />
          {/* Glossy sphere highlight dot */}
          <ellipse cx="143" cy="294" rx="4.5" ry="2.6" transform="rotate(-32 143 294)" fill="#FFFFFF" opacity="0.45" />
          {/* Animated route line + glowing 3D pin */}
          <path d="M141 301 Q150 292 158 301" fill="none" stroke="#FFF8EB" strokeWidth="1.4" strokeDasharray="2 2" />
          <circle cx="158" cy="300" r="3.2" fill="#E87A5D" stroke="#FFF8EB" strokeWidth="1" />
        </g>
      </g>

      {/* ==================== SHELF 3 (BOTTOM): GAMES & RESEARCH ==================== */}
      <g id="shelf-tier-3">
        <path d="M56 448 V464 L72 450" fill="none" stroke="#362F2C" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M168 455 V471 L184 457" fill="none" stroke="#362F2C" strokeWidth="3.6" strokeLinecap="round" />

        <g filter="url(#soft-shadow-md)">
          <polygon points="22,432 198,443 214,453 38,444" fill="url(#mat-walnut-top)" />
          <polygon points="38,444 214,453 214,464 38,455" fill="url(#mat-walnut-front)" />
          <polygon points="22,432 38,444 38,455 22,443" fill="url(#mat-walnut-side)" />
          <line x1="38" y1="444" x2="214" y2="453" stroke="#F6DEC2" strokeWidth="1.2" opacity="0.65" />
          <polygon points="36,446 72,448 72,458 36,456" fill="url(#mat-gold-metallic)" stroke="#6B4716" strokeWidth="0.8" strokeOpacity="0.45" />
          <text x="54" y="455" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)" fill="#2B2523">
            PLAY
          </text>
        </g>

        {/* Artifact 5: 3D Oak Tabletop Easel + Thick Stretched Canvas + Glossy Inkwell */}
        <g
          className="shelf-artifact"
          filter="url(#soft-shadow-sm)"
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
          {/* Rear support strut */}
          <line x1="74" y1="394" x2="82" y2="436" stroke="#6A412A" strokeWidth="2.6" strokeLinecap="round" />
          {/* Front oak A-frame legs */}
          <line x1="60" y1="437" x2="72" y2="391" stroke="url(#mat-oak-frame)" strokeWidth="3.4" strokeLinecap="round" />
          <line x1="88" y1="439" x2="76" y2="391" stroke="url(#mat-oak-frame)" strokeWidth="3.4" strokeLinecap="round" />
          {/* Thick 3D Gallery Canvas (front + right depth lip) */}
          <polygon points="90,396 95,394 95,424 90,426" fill="#DDD0BF" />
          <rect x="54" y="396" width="36" height="30" rx="2" fill="#FFFDF9" stroke="#C9B8A3" strokeWidth="1" />
          <path d="M61 414 Q69 401 76 413 T85 408" fill="none" stroke="#1F7A7A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M64 419 Q73 414 81 420" fill="none" stroke="#C86D51" strokeWidth="2.2" strokeLinecap="round" />
          {/* Glossy 3D Glass Inkwell */}
          <rect x="97" y="424" width="14" height="15" rx="3.5" fill="url(#mat-brushed-metal)" />
          <rect x="100" y="427" width="3" height="8" rx="1.5" fill="#FFFFFF" opacity="0.28" />
          <rect x="99.5" y="420" width="9" height="4.5" rx="1.5" fill="url(#mat-teal-gloss)" />
        </g>

        {/* Artifact 6: Translucent Beveled 3D Glass QUBIC 3x3x3 Cube */}
        <g
          className="shelf-artifact"
          filter="url(#soft-shadow-sm)"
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
          {/* Matte pedestal */}
          <polygon points="134,441 170,443 175,448 130,446" fill="url(#mat-brushed-metal)" />
          {/* Translucent 3D Beveled Cube Faces */}
          <polygon points="152,396 174,407 152,418 130,407" fill="url(#mat-cube-top)" stroke="#FFFFFF" strokeWidth="0.9" strokeOpacity="0.65" />
          <polygon points="130,407 152,418 152,442 130,431" fill="url(#mat-cube-left)" stroke="#B8F0F6" strokeWidth="0.8" strokeOpacity="0.5" />
          <polygon points="174,407 152,418 152,442 174,431" fill="url(#mat-cube-right)" stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.55" />
          {/* Crisp 3D crystal inner spheres */}
          <circle cx="152" cy="407" r="2.8" fill="url(#mat-gold-cylinder)" />
          <circle cx="142" cy="422" r="2.6" fill="#E87A5D" />
          <circle cx="162" cy="424" r="2.6" fill="#FFFDF9" />
          {/* Specular corner glint */}
          <line x1="152" y1="418" x2="152" y2="440" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.55" />
        </g>
      </g>
    </g>
  );
}
