import type { StudioHoverInfo } from './types';

interface ObjectTooltipProps {
  info: StudioHoverInfo | null;
}

/**
 * Crisp editorial nameplate pill shown near the cursor when hovering interactive studio objects.
 * Clamps cleanly within viewport margins so tooltips never clip off-screen.
 */
export function ObjectTooltip({ info }: ObjectTooltipProps) {
  if (!info) return null;

  const viewportW = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const clampedLeft = Math.min(Math.max(16, info.clientX + 16), viewportW - 260);
  const clampedTop = Math.max(16, info.clientY - 56);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed z-50 max-w-[244px] rounded-2xl border-2 px-3 py-2"
      style={{
        left: clampedLeft,
        top: clampedTop,
        backgroundColor: 'var(--ink-espresso)',
        borderColor: 'var(--glow-amber)',
        color: 'var(--studio-cream-bright)',
        boxShadow: '0 10px 24px rgba(43, 37, 35, 0.3)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-xs font-semibold leading-tight">{info.title}</span>
        {info.badge && (
          <span
            className="shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[9px] font-semibold"
            style={{ backgroundColor: 'rgba(244, 184, 96, 0.2)', color: 'var(--glow-amber)' }}
          >
            {info.badge}
          </span>
        )}
      </div>
      {info.subtitle && (
        <p className="mt-0.5 text-[11px] leading-snug opacity-85">{info.subtitle}</p>
      )}
    </div>
  );
}
