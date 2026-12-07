import { CloudRain, Globe, LampDesk, MapPin, RotateCcw, X } from 'lucide-react';
import { LIGHTING_KEYFRAMES } from '../../engine/timePhases';
import type { StudioClockController } from '../../hooks/useStudioClock';

interface TimeScrubberPopoverProps {
  clock: StudioClockController;
  onClose: () => void;
}

export function TimeScrubberPopover({ clock, onClose }: TimeScrubberPopoverProps) {
  const { lighting, angles, mode, lampOverride, rainEnabled } = clock;

  return (
    <div
      role="dialog"
      aria-label="Studio Clock and Lighting Controls"
      className="w-[320px] max-w-[calc(100vw-2rem)] rounded-3xl border-2 p-4 sm:w-[356px]"
      style={{
        backgroundColor: 'var(--ui-surface-solid)',
        borderColor: 'var(--ui-border-strong)',
        boxShadow: 'var(--ui-shadow-soft)',
        color: 'var(--ui-text)',
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: 'var(--accent-teal)' }}>
            Studio Atmosphere Engine
          </p>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="font-mono text-xl font-semibold">{angles.formatted12h}</span>
            <span
              className="rounded-full px-2 py-0.5 font-display text-xs font-medium"
              style={{ backgroundColor: 'var(--studio-oat)', color: 'var(--ink-espresso)' }}
            >
              {lighting.phaseLabel}
            </span>
          </div>
          <p className="mt-1 text-xs leading-snug" style={{ color: 'var(--ui-text-muted)' }}>
            {lighting.moodSummary}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close time controls"
          className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-black/5"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* 24-Hour Time Scrubber */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-medium" style={{ color: 'var(--ui-text-muted)' }}>
          <span>12 AM</span>
          <span>6 AM</span>
          <span>12 PM</span>
          <span>6 PM</span>
          <span>12 AM</span>
        </div>
        <input
          type="range"
          min={0}
          max={1439}
          step={5}
          value={Math.round(clock.minutes)}
          onChange={(e) => clock.setManualMinutes(Number(e.target.value))}
          aria-label="Scrub studio time of day"
          className="studio-slider"
        />
      </div>

      {/* 6 Lighting Phase Presets */}
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {LIGHTING_KEYFRAMES.map((kf) => {
          const active = lighting.phaseId === kf.id;
          return (
            <button
              key={kf.id}
              type="button"
              onClick={() => clock.setManualMinutes(kf.presetMinutes)}
              className="cursor-pointer rounded-xl border px-2 py-1.5 font-display text-xs font-medium transition-transform hover:-translate-y-0.5"
              style={{
                backgroundColor: active ? 'var(--accent-teal)' : 'var(--studio-cream)',
                borderColor: active ? 'var(--ink-espresso)' : 'var(--ui-border)',
                color: active ? '#ffffff' : 'var(--ui-text)',
              }}
            >
              {kf.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Clock Sync Mode */}
      <div className="mt-4 border-t pt-3" style={{ borderColor: 'var(--ui-border)' }}>
        <p className="mb-2 text-[11px] font-semibold tracking-wide uppercase" style={{ color: 'var(--ui-text-muted)' }}>
          Live Clock Sync
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => clock.setMode('live-texas')}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: mode === 'live-texas' ? 'var(--accent-teal-soft)' : 'var(--studio-cream)',
              borderColor: mode === 'live-texas' ? 'var(--accent-teal)' : 'var(--ui-border)',
              color: mode === 'live-texas' ? 'var(--accent-teal-dark)' : 'var(--ui-text)',
            }}
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Texas (CT)
          </button>
          <button
            type="button"
            onClick={() => clock.setMode('live-visitor')}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: mode === 'live-visitor' ? 'var(--accent-teal-soft)' : 'var(--studio-cream)',
              borderColor: mode === 'live-visitor' ? 'var(--accent-teal)' : 'var(--ui-border)',
              color: mode === 'live-visitor' ? 'var(--accent-teal-dark)' : 'var(--ui-text)',
            }}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            My Local
          </button>
        </div>
      </div>

      {/* Practicals: Desk Lamp + Window Rain */}
      <div className="mt-3 flex items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--ui-border)' }}>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={clock.toggleLamp}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors"
            style={{
              backgroundColor: lighting.isLampOn ? '#fdecc8' : 'var(--studio-cream)',
              borderColor: lighting.isLampOn ? 'var(--clay-terracotta)' : 'var(--ui-border)',
              color: 'var(--ink-espresso)',
            }}
          >
            <LampDesk className="h-3.5 w-3.5" aria-hidden="true" />
            Lamp: {lighting.isLampOn ? 'ON' : 'OFF'}
          </button>

          {lampOverride !== null && (
            <button
              type="button"
              onClick={clock.resetLampAuto}
              title="Reset desk lamp to automatic sunset trigger"
              aria-label="Reset desk lamp to automatic"
              className="cursor-pointer rounded-xl border p-1.5 text-xs hover:bg-black/5"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={clock.toggleRain}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors"
          style={{
            backgroundColor: rainEnabled ? 'var(--accent-teal-soft)' : 'var(--studio-cream)',
            borderColor: rainEnabled ? 'var(--accent-teal)' : 'var(--ui-border)',
            color: rainEnabled ? 'var(--accent-teal-dark)' : 'var(--ui-text)',
          }}
        >
          <CloudRain className="h-3.5 w-3.5" aria-hidden="true" />
          Rain: {rainEnabled ? 'On' : 'Off'}
        </button>
      </div>
    </div>
  );
}
