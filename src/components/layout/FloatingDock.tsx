import { Award, BookOpen, FileText, Home, Mail, Monitor, Shirt } from 'lucide-react';
import type { ReactNode } from 'react';
import { CAMERA_PRESETS, ZONE_ORDER, type CameraFocusId, type ZoneId } from '../../engine/cameraPresets';

interface FloatingDockProps {
  activeFocus: CameraFocusId;
  onSelectFocus: (focus: CameraFocusId) => void;
  onSwitchToPlainView: () => void;
}

const ZONE_ICONS: Record<ZoneId, ReactNode> = {
  desk: <Monitor className="h-4 w-4" aria-hidden="true" />,
  shelves: <BookOpen className="h-4 w-4" aria-hidden="true" />,
  wardrobe: <Shirt className="h-4 w-4" aria-hidden="true" />,
  wall: <Award className="h-4 w-4" aria-hidden="true" />,
  contact: <Mail className="h-4 w-4" aria-hidden="true" />,
};

export function FloatingDock({
  activeFocus,
  onSelectFocus,
  onSwitchToPlainView,
}: FloatingDockProps) {
  return (
    <nav
      aria-label="Studio Zone Navigation"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-3"
    >
      <div
        className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border-2 px-2 py-1.5 backdrop-blur-md"
        style={{
          backgroundColor: 'var(--ui-surface)',
          borderColor: 'var(--ui-border-strong)',
          boxShadow: 'var(--ui-shadow-soft)',
        }}
      >
        {activeFocus !== 'full' && (
          <button
            type="button"
            onClick={() => onSelectFocus('full')}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-xs font-semibold transition-colors hover:bg-black/5"
            style={{ color: 'var(--clay-rust)' }}
            title="Return to full studio view (Esc)"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Room</span>
          </button>
        )}

        {ZONE_ORDER.map((zoneId) => {
          const preset = CAMERA_PRESETS[zoneId];
          const isActive = activeFocus === zoneId;
          return (
            <button
              key={zoneId}
              type="button"
              onClick={() => onSelectFocus(isActive ? 'full' : zoneId)}
              aria-current={isActive ? 'page' : undefined}
              title={`${preset.label} (Shortcut: ${preset.shortcut})`}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-xs font-medium transition-all sm:text-sm"
              style={{
                backgroundColor: isActive ? 'var(--accent-teal)' : 'transparent',
                color: isActive ? '#ffffff' : 'var(--ui-text)',
              }}
            >
              {ZONE_ICONS[zoneId]}
              <span>{preset.shortLabel}</span>
              <kbd
                className="hidden rounded px-1 font-mono text-[10px] opacity-65 lg:inline"
                style={{
                  backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'var(--studio-oat)',
                }}
              >
                {preset.shortcut}
              </kbd>
            </button>
          );
        })}

        <span
          className="mx-1 h-5 w-px shrink-0"
          style={{ backgroundColor: 'var(--ui-border)' }}
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={onSwitchToPlainView}
          title="Switch to fast recruiter Plain View (Shortcut: P)"
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-display text-xs font-semibold transition-colors hover:opacity-85 sm:text-sm"
          style={{
            backgroundColor: 'var(--studio-oat)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ink-espresso)',
          }}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Plain View</span>
        </button>
      </div>
    </nav>
  );
}
