import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { FloatingDock } from './components/layout/FloatingDock';
import { TopUtilityBar } from './components/layout/TopUtilityBar';
import { PlainView } from './components/plain/PlainView';
import { ObjectTooltip } from './components/studio/ObjectTooltip';
import { StudioCameraFrame } from './components/studio/StudioCameraFrame';
import { ZoneDrawerShell } from './components/studio/ZoneDrawerShell';
import type { StudioHoverInfo } from './components/studio/types';
import { ZONE_ORDER, type CameraFocusId } from './engine/cameraPresets';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useStudioCharacter } from './hooks/useStudioCharacter';
import { useStudioClock } from './hooks/useStudioClock';

function getInitialPlainMode(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('mode') === 'plain';
}

export function App() {
  const clock = useStudioClock('live-texas');
  const { isReducedMotion, toggleReducedMotion } = useReducedMotion();

  const [isPlainView, setIsPlainView] = useState<boolean>(getInitialPlainMode);
  const [activeFocus, setActiveFocus] = useState<CameraFocusId>('full');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isWardrobeOpen, setIsWardrobeOpen] = useState<boolean>(false);
  const [isTimePopoverOpen, setIsTimePopoverOpen] = useState<boolean>(false);
  const [hoverInfo, setHoverInfo] = useState<StudioHoverInfo | null>(null);

  const character = useStudioCharacter({
    activeFocus,
    phaseId: clock.lighting.phaseId,
    hoverTitle: hoverInfo?.title ?? null,
    isReducedMotion,
  });

  const handleSelectFocus = useCallback((nextFocus: CameraFocusId) => {
    setHoverInfo(null);
    setActiveFocus(nextFocus);
    if (nextFocus === 'wardrobe') {
      setIsWardrobeOpen(true);
    } else if (nextFocus === 'full') {
      setSelectedProjectId(null);
      setIsWardrobeOpen(false);
    }
  }, []);

  const togglePlainView = useCallback((nextValue?: boolean) => {
    setIsTimePopoverOpen(false);
    setHoverInfo(null);
    setIsPlainView((prev) => {
      const target = typeof nextValue === 'boolean' ? nextValue : !prev;
      const url = new URL(window.location.href);
      if (target) {
        url.searchParams.set('mode', 'plain');
      } else {
        url.searchParams.delete('mode');
      }
      window.history.replaceState({}, '', url.toString());
      return target;
    });
  }, []);

  // Global keyboard shortcuts: 1-5 zones, Esc -> close popover / full room, P -> Plain View
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'Escape') {
        if (isTimePopoverOpen) {
          setIsTimePopoverOpen(false);
        } else if (isPlainView) {
          togglePlainView(false);
        } else if (activeFocus !== 'full') {
          handleSelectFocus('full');
        }
        return;
      }

      if (event.key.toLowerCase() === 'p' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        togglePlainView();
        return;
      }

      if (!isPlainView && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const index = Number(event.key) - 1;
        if (index >= 0 && index < ZONE_ORDER.length) {
          handleSelectFocus(ZONE_ORDER[index]);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeFocus, handleSelectFocus, isPlainView, isTimePopoverOpen, togglePlainView]);

  if (isPlainView) {
    return <PlainView onReturnToStudio={() => togglePlainView(false)} />;
  }

  return (
    <div
      className="relative h-screen w-screen overflow-hidden"
      style={{
        backgroundColor: 'var(--studio-cream)',
        ...(clock.lighting.cssVariables as CSSProperties),
      }}
    >
      <TopUtilityBar
        clock={clock}
        isTimePopoverOpen={isTimePopoverOpen}
        onToggleTimePopover={() => setIsTimePopoverOpen((prev) => !prev)}
        onCloseTimePopover={() => setIsTimePopoverOpen(false)}
        isReducedMotion={isReducedMotion}
        onToggleReducedMotion={toggleReducedMotion}
      />

      <StudioCameraFrame
        clock={clock}
        character={character}
        activeFocus={activeFocus}
        isReducedMotion={isReducedMotion}
        isWardrobeOpen={isWardrobeOpen}
        onToggleWardrobeOpen={() => setIsWardrobeOpen((prev) => !prev)}
        onSelectFocus={handleSelectFocus}
        onSelectProject={(projectId) => setSelectedProjectId(projectId)}
        onOpenTimeControls={() => setIsTimePopoverOpen(true)}
        onHover={setHoverInfo}
      />

      <ZoneDrawerShell
        activeFocus={activeFocus}
        selectedProjectId={selectedProjectId}
        isWardrobeOpen={isWardrobeOpen}
        equippedOutfit={character.equippedOutfit}
        equippedHat={character.equippedHat}
        onToggleWardrobeOpen={() => setIsWardrobeOpen((prev) => !prev)}
        onTryOnOutfit={character.tryOnOutfit}
        onTryOnHat={character.tryOnHat}
        onResetOutfit={character.resetOutfit}
        onSelectProject={setSelectedProjectId}
        onClose={() => handleSelectFocus('full')}
      />

      <FloatingDock
        activeFocus={activeFocus}
        onSelectFocus={handleSelectFocus}
        onSwitchToPlainView={() => togglePlainView(true)}
      />

      <ObjectTooltip info={hoverInfo} />
    </div>
  );
}

export default App;
