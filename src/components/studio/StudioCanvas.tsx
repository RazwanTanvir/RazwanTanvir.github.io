import type { CameraFocusId } from '../../engine/cameraPresets';
import type { StudioCharacterController } from '../../hooks/useStudioCharacter';
import type { StudioClockController } from '../../hooks/useStudioClock';
import { AchievementWallZone } from './AchievementWallZone';
import { DeskZone } from './DeskZone';
import { LightingOverlay } from './LightingOverlay';
import { ProjectShelvesZone } from './ProjectShelvesZone';
import { RoomShell } from './RoomShell';
import { SkillWardrobeZone } from './SkillWardrobeZone';
import { StudioCharacter } from './StudioCharacter';
import { StudioMaterials } from './StudioMaterials';
import { SupportingFloorLife, SupportingWallProps } from './SupportingProps';
import { SwivelChairBase, SwivelChairFrontOverlay } from './SwivelChair';
import type { HoverHandler } from './types';
import { WallClock } from './WallClock';
import { WindowExterior, WindowFrameAndSill } from './WindowAtmosphere';

interface StudioCanvasProps {
  clock: StudioClockController;
  character: StudioCharacterController;
  activeFocus: CameraFocusId;
  isReducedMotion: boolean;
  isWardrobeOpen: boolean;
  onToggleWardrobeOpen: () => void;
  onSelectFocus: (focus: CameraFocusId) => void;
  onSelectProject: (projectId: string) => void;
  onOpenTimeControls: () => void;
  onHover: HoverHandler;
}

/**
 * Master 1600x900 4-Layer 2.5D Illustrated Home Studio SVG:
 * - Layer 0: Outside Sky, Sun/Moon Arc, Clouds, Distant Horizon & Rain (slowest parallax)
 * - Layer 1: Architectural Room Shell, Window Frame, Wall Clock, Shelves, Award Wall, Wardrobe, Whiteboard, Bookshelf & Mailbox
 * - Layer 2: Centerpiece Desk, Supporting Floor Life, Split-Layer Swivel Chair & Faceless Character Rig
 * - Layer 3: Real-Time Lighting Compositor (Sun/Moon Shafts, Clipped Dust Motes, Ambient Wash, Lamp Cone & Screen Bounce)
 */
export function StudioCanvas({
  clock,
  character,
  activeFocus,
  isReducedMotion,
  isWardrobeOpen,
  onToggleWardrobeOpen,
  onSelectFocus,
  onSelectProject,
  onOpenTimeControls,
  onHover,
}: StudioCanvasProps) {
  const { lighting, celestial, rainEnabled } = clock;
  // When seated facing the 43" curved monitor, chair mid-backrest naturally frames his lower back;
  // the moment he turns around toward the visitor, backrest sits cleanly behind him!
  const showChairFront = character.isFacingMonitor;

  const handleRoomBackgroundClick = (event: React.MouseEvent<SVGSVGElement>) => {
    if (activeFocus !== 'full') return;
    const target = event.target as Element | null;
    if (target?.closest('[role="button"]')) return;

    const svg = event.currentTarget;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;

    const pt = svg.createSVGPoint();
    pt.x = event.clientX;
    pt.y = event.clientY;
    const local = pt.matrixTransform(ctm.inverse());
    character.followStudioPoint(local.x, local.y);
  };

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid meet"
      className="block h-full w-full select-none"
      role="region"
      aria-label="Razwan's Interactive Home Studio Room"
      onClick={handleRoomBackgroundClick}
    >
      {/* SHARED SOFT-3D MATERIAL SHADERS & DEPTH FILTERS */}
      <StudioMaterials />

      {/* LAYER 0: Exterior World Behind Window Aperture (0.2x Parallax) */}
      <g className="studio-layer-0">
        <WindowExterior lighting={lighting} celestial={celestial} rainEnabled={rainEnabled} />
      </g>

      {/* LAYER 1: Room Shell & Wall-Mounted Studio Fixtures (0.5x Parallax) */}
      <g className="studio-layer-1">
        <RoomShell lighting={lighting} />
        <WindowFrameAndSill
          lighting={lighting}
          rainEnabled={rainEnabled}
          onHover={onHover}
          onOpenTimeControls={onOpenTimeControls}
        />
        <WallClock clock={clock} onHover={onHover} onOpenTimeControls={onOpenTimeControls} />
        <ProjectShelvesZone
          lighting={lighting}
          activeFocus={activeFocus}
          onSelectProject={onSelectProject}
          onSelectFocus={onSelectFocus}
          onHover={onHover}
        />
        <AchievementWallZone
          lighting={lighting}
          activeFocus={activeFocus}
          onSelectFocus={onSelectFocus}
          onHover={onHover}
        />
        <SkillWardrobeZone
          lighting={lighting}
          activeFocus={activeFocus}
          isOpen={isWardrobeOpen}
          onToggleOpen={onToggleWardrobeOpen}
          onSelectFocus={onSelectFocus}
          onTryOnOutfit={character.tryOnOutfit}
          onTryOnHat={character.tryOnHat}
          onHover={onHover}
        />
        <SupportingWallProps
          lighting={lighting}
          onSelectFocus={onSelectFocus}
          onHover={onHover}
        />
      </g>

      {/* LAYER 2: Centerpiece Desk, Floor Life, Split-Layer Chair & Faceless Character (1.0x Parallax) */}
      <g className="studio-layer-2">
        <DeskZone
          lighting={lighting}
          activeFocus={activeFocus}
          isMugInHand={character.isMugInHand}
          onSelectFocus={onSelectFocus}
          onToggleLamp={clock.toggleLamp}
          onHover={onHover}
        />
        <SupportingFloorLife
          lighting={lighting}
          petType={character.appearance.petType}
          onPetClicked={character.triggerPetInteraction}
          onHover={onHover}
        />
        <SwivelChairBase
          slideOffset={character.chairSlideOffset}
          showBackrestBehind={!showChairFront}
        />
        <StudioCharacter
          character={character}
          lighting={lighting}
          isReducedMotion={isReducedMotion}
          onHover={onHover}
        />
        <SwivelChairFrontOverlay
          slideOffset={character.chairSlideOffset}
          visible={showChairFront}
        />
      </g>

      {/* LAYER 3: Dynamic Volumetric Light Shafts, Dust Motes, Lamp Glow & Ambient Wash (1.3x Parallax) */}
      <g className="studio-layer-3" pointerEvents="none">
        <LightingOverlay lighting={lighting} celestial={celestial} />
      </g>
    </svg>
  );
}
