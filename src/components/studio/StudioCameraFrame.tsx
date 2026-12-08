import { ArrowLeft, MoveHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CAMERA_PRESETS, type CameraFocusId } from '../../engine/cameraPresets';
import { attachPointerParallax } from '../../engine/parallax';
import type { StudioCharacterController } from '../../hooks/useStudioCharacter';
import type { StudioClockController } from '../../hooks/useStudioClock';
import { StudioCanvas } from './StudioCanvas';
import type { HoverHandler } from './types';

interface StudioCameraFrameProps {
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
 * Viewport Camera Controller:
 * - Desktop (>= 768px): Full-bleed 2.5D studio with smooth rAF pointer parallax and
 *   cubic-bezier zoom/pan framing into any of the 5 room zones.
 * - Mobile (< 768px): Full-height panoramic studio canvas with horizontal swipe panning
 *   synced to the bottom Floating Dock zone anchors.
 */
export function StudioCameraFrame({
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
}: StudioCameraFrameProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );
  const [showSwipeHint, setShowSwipeHint] = useState(true);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Attach zero-re-render rAF pointer parallax on desktop when viewing full room
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    return attachPointerParallax(el, () => !isReducedMotion && !isMobile && activeFocus === 'full');
  }, [activeFocus, isMobile, isReducedMotion]);

  // Smoothly pan mobile horizontal studio view when activeFocus changes
  useEffect(() => {
    if (!isMobile || !mobileScrollRef.current) return;
    const container = mobileScrollRef.current;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const targetLeft = Math.round(maxScroll * CAMERA_PRESETS[activeFocus].mobileScrollRatio);
    container.scrollTo({
      left: targetLeft,
      behavior: isReducedMotion ? 'auto' : 'smooth',
    });
  }, [activeFocus, isMobile, isReducedMotion]);

  const preset = CAMERA_PRESETS[activeFocus];

  return (
    <main
      className="relative h-screen w-screen overflow-hidden transition-colors duration-500"
      style={{
        backgroundColor: clock.lighting.isNightMood ? '#181E30' : '#E6D8C6',
      }}
    >
      {/* Mobile Panoramic Horizontal Pan Container OR Desktop Zoom Frame */}
      <div
        ref={mobileScrollRef}
        onScroll={() => {
          if (showSwipeHint) setShowSwipeHint(false);
        }}
        className={
          isMobile
            ? 'h-full w-full overflow-x-auto overflow-y-hidden'
            : 'flex h-full w-full items-center justify-center overflow-hidden'
        }
      >
        <div
          ref={stageRef}
          className={
            isMobile
              ? 'relative h-full w-[1240px] min-w-[240vw]'
              : 'relative shrink-0 overflow-hidden'
          }
          style={
            isMobile
              ? undefined
              : {
                  width: 'min(100vw, calc(100vh * 16 / 9))',
                  height: 'min(100vh, calc(100vw * 9 / 16))',
                  transform: `scale(${preset.scale}) translate3d(${preset.translateXPercent}%, ${preset.translateYPercent}%, 0)`,
                  transformOrigin: 'center center',
                  transition: isReducedMotion
                    ? 'none'
                    : 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
                  willChange: 'transform',
                }
          }
        >
          <StudioCanvas
            clock={clock}
            character={character}
            activeFocus={activeFocus}
            isReducedMotion={isReducedMotion}
            isWardrobeOpen={isWardrobeOpen}
            onToggleWardrobeOpen={onToggleWardrobeOpen}
            onSelectFocus={onSelectFocus}
            onSelectProject={onSelectProject}
            onOpenTimeControls={onOpenTimeControls}
            onHover={onHover}
          />
        </div>
      </div>

      {/* Back to Room Pill (Visible Whenever Zoomed Into a Zone) */}
      {activeFocus !== 'full' && (
        <button
          type="button"
          onClick={() => onSelectFocus('full')}
          className="fixed left-3 top-[74px] z-30 inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 px-3.5 py-2 font-display text-xs font-semibold backdrop-blur-md transition-transform hover:-translate-y-0.5 sm:left-5 sm:top-[88px] sm:text-sm"
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border-strong)',
            boxShadow: 'var(--ui-shadow-tactile)',
            color: 'var(--ui-text)',
          }}
        >
          <ArrowLeft className="h-4 w-4" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
          <span>Back to Room</span>
          <kbd className="hidden rounded bg-black/5 px-1.5 py-0.5 font-mono text-[10px] sm:inline">
            Esc
          </kbd>
        </button>
      )}

      {/* Subtle First-Load Mobile Swipe Hint */}
      {isMobile && showSwipeHint && activeFocus === 'full' && (
        <div
          className="pointer-events-none fixed left-1/2 top-20 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md"
          style={{
            backgroundColor: 'var(--ui-surface)',
            borderColor: 'var(--ui-border-strong)',
            color: 'var(--ui-text)',
          }}
        >
          <MoveHorizontal className="h-3.5 w-3.5" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
          Swipe to explore the room
        </div>
      )}
    </main>
  );
}
