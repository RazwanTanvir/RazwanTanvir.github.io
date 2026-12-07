import { Clock, LampDesk, Sparkles } from 'lucide-react';
import { STUDIO_CONTENT } from '../../data/studioContent';
import type { StudioClockController } from '../../hooks/useStudioClock';
import { TimeScrubberPopover } from './TimeScrubberPopover';

interface TopUtilityBarProps {
  clock: StudioClockController;
  isTimePopoverOpen: boolean;
  onToggleTimePopover: () => void;
  onCloseTimePopover: () => void;
  isReducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function TopUtilityBar({
  clock,
  isTimePopoverOpen,
  onToggleTimePopover,
  onCloseTimePopover,
  isReducedMotion,
  onToggleReducedMotion,
}: TopUtilityBarProps) {
  const { angles, lighting, timezoneLabel } = clock;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-3 sm:p-5">
      {/* Studio Welcome Nameplate */}
      <div
        className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border-2 px-3.5 py-2 backdrop-blur-md"
        style={{
          backgroundColor: 'var(--ui-surface)',
          borderColor: 'var(--ui-border-strong)',
          boxShadow: 'var(--ui-shadow-tactile)',
        }}
      >
        <span
          className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: 'var(--plant-sage)' }}
          aria-hidden="true"
        />
        <div className="leading-tight">
          <p className="font-display text-sm font-semibold sm:text-base">
            {STUDIO_CONTENT.profile.shortName}&apos;s Home Studio
          </p>
          <p className="hidden text-xs sm:block" style={{ color: 'var(--ui-text-muted)' }}>
            {STUDIO_CONTENT.profile.greeting}
          </p>
        </div>
      </div>

      {/* Right Utility Controls */}
      <div className="pointer-events-auto relative flex flex-col items-end gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTimePopover}
            aria-expanded={isTimePopoverOpen}
            aria-label={`Studio time ${angles.formatted12h}, ${lighting.phaseLabel}. Click to adjust time and lighting.`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 px-3 py-2 text-xs font-semibold backdrop-blur-md transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--ui-surface)',
              borderColor: isTimePopoverOpen ? 'var(--accent-teal)' : 'var(--ui-border-strong)',
              boxShadow: 'var(--ui-shadow-tactile)',
            }}
          >
            <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent-teal)' }} aria-hidden="true" />
            <span className="font-mono">{angles.formatted12h}</span>
            <span
              className="hidden rounded-full px-2 py-0.5 font-display text-[11px] sm:inline"
              style={{ backgroundColor: 'var(--studio-oat)', color: 'var(--ink-espresso)' }}
            >
              {lighting.phaseLabel} · {timezoneLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={clock.toggleLamp}
            title={lighting.isLampOn ? 'Turn Desk Lamp Off' : 'Turn Desk Lamp On'}
            aria-label={lighting.isLampOn ? 'Turn desk lamp off' : 'Turn desk lamp on'}
            aria-pressed={lighting.isLampOn}
            className="inline-flex cursor-pointer items-center justify-center rounded-2xl border-2 p-2 backdrop-blur-md transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: lighting.isLampOn ? '#fdecc8' : 'var(--ui-surface)',
              borderColor: 'var(--ui-border-strong)',
              boxShadow: 'var(--ui-shadow-tactile)',
              color: lighting.isLampOn ? 'var(--clay-rust)' : 'var(--ui-text)',
            }}
          >
            <LampDesk className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleReducedMotion}
            title={isReducedMotion ? 'Motion: Reduced (click for Full)' : 'Motion: Full (click for Reduced)'}
            aria-label={isReducedMotion ? 'Enable full motion' : 'Enable reduced motion'}
            aria-pressed={isReducedMotion}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border-2 px-2.5 py-2 text-xs font-semibold backdrop-blur-md transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: isReducedMotion ? 'var(--accent-teal-soft)' : 'var(--ui-surface)',
              borderColor: 'var(--ui-border-strong)',
              boxShadow: 'var(--ui-shadow-tactile)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">{isReducedMotion ? 'Calm' : 'Motion'}</span>
          </button>
        </div>

        {isTimePopoverOpen && (
          <TimeScrubberPopover clock={clock} onClose={onCloseTimePopover} />
        )}
      </div>
    </header>
  );
}
