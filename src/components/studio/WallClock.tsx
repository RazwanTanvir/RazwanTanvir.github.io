import { useRef, useState } from 'react';
import { normalizeMinutes } from '../../engine/lightingEngine';
import type { StudioClockController } from '../../hooks/useStudioClock';
import type { HoverHandler } from './types';

interface WallClockProps {
  clock: StudioClockController;
  onHover: HoverHandler;
  onOpenTimeControls: () => void;
}

const CLOCK_CX = 605;
const CLOCK_CY = 195;

/**
 * Mid-century Walnut & Brass Analog Wall Clock synchronized 1:1 with the studio lighting engine.
 * - Dragging around the dial directly scrubs the 24-hour clock & window sky in real time!
 * - Clicking opens the Time Scrubber popover.
 */
export function WallClock({ clock, onHover, onOpenTimeControls }: WallClockProps) {
  const { angles, lighting } = clock;
  const clockGroupRef = useRef<SVGGElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    lastAngleDeg: number;
    accumulatedMinutes: number;
  }>({
    active: false,
    moved: false,
    lastAngleDeg: 0,
    accumulatedMinutes: clock.minutes,
  });

  const getPointerAngleDeg = (clientX: number, clientY: number): number | null => {
    const group = clockGroupRef.current;
    const svg = group?.ownerSVGElement;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;

    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const local = pt.matrixTransform(ctm.inverse());

    const dx = local.x - CLOCK_CX;
    const dy = local.y - CLOCK_CY;
    // 0 deg = 12 o'clock, clockwise positive
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    return (deg + 360) % 360;
  };

  const handlePointerDown = (event: React.PointerEvent<SVGGElement>) => {
    event.stopPropagation();
    const angle = getPointerAngleDeg(event.clientX, event.clientY);
    if (angle === null) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    dragStateRef.current = {
      active: true,
      moved: false,
      lastAngleDeg: angle,
      accumulatedMinutes: clock.minutes,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<SVGGElement>) => {
    if (!dragStateRef.current.active) {
      onHover({
        title: `Studio Clock · ${angles.formatted12h}`,
        subtitle: 'Drag hands to scrub daylight, or click for controls',
        badge: lighting.phaseLabel,
        clientX: event.clientX,
        clientY: event.clientY,
      });
      return;
    }

    const nextAngle = getPointerAngleDeg(event.clientX, event.clientY);
    if (nextAngle === null) return;

    let delta = nextAngle - dragStateRef.current.lastAngleDeg;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    if (Math.abs(delta) > 0.6) {
      dragStateRef.current.moved = true;
      // One full 360° revolution scrubs 12 hours (720 minutes) smoothly across AM/PM
      const deltaMinutes = (delta / 360) * 720;
      const updated = normalizeMinutes(dragStateRef.current.accumulatedMinutes + deltaMinutes);
      dragStateRef.current.accumulatedMinutes = updated;
      dragStateRef.current.lastAngleDeg = nextAngle;
      clock.setManualMinutes(updated);
    }

    onHover({
      title: `Time Travel · ${angles.formatted12h}`,
      subtitle: `${lighting.phaseLabel} — Release to lock time`,
      badge: 'Scrubbing',
      clientX: event.clientX,
      clientY: event.clientY,
    });
  };

  const handlePointerUp = (event: React.PointerEvent<SVGGElement>) => {
    if (!dragStateRef.current.active) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const wasClick = !dragStateRef.current.moved;
    dragStateRef.current.active = false;
    setIsDragging(false);

    if (wasClick) {
      onOpenTimeControls();
    }
  };

  return (
    <g
      ref={clockGroupRef}
      id="studio-wall-clock"
      role="button"
      tabIndex={0}
      aria-label={`Analog wall clock showing ${angles.formatted12h}, ${lighting.phaseLabel}. Click to open time controls or drag to scrub time.`}
      className="studio-interactive"
      style={{ cursor: isDragging ? 'grabbing' : 'grab', touchAction: 'none' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseLeave={() => {
        if (!dragStateRef.current.active) onHover(null);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenTimeControls();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          clock.setManualMinutes(clock.minutes + 30);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          clock.setManualMinutes(clock.minutes - 30);
        }
      }}
    >
      {/* Generous invisible hit pad */}
      <circle cx={CLOCK_CX} cy={CLOCK_CY} r="48" fill="transparent" />

      {/* Directional Cast Shadow Following Sun Angle */}
      <circle
        cx={CLOCK_CX + lighting.shadowDx * 0.35}
        cy={CLOCK_CY + lighting.shadowDy * 0.4}
        r="38"
        fill={lighting.shadowColor}
      />

      {/* Mid-Century Turned 3D Walnut Bezel + Soft Shadow */}
      <g filter="url(#soft-shadow-md)">
        <circle
          cx={CLOCK_CX}
          cy={CLOCK_CY}
          r="38.5"
          fill="url(#mat-walnut-front)"
          stroke="#4A2B18"
          strokeWidth="1.3"
          strokeOpacity="0.5"
        />
        {/* Brushed Metallic Brass Inner Rim */}
        <circle
          cx={CLOCK_CX}
          cy={CLOCK_CY}
          r="33"
          fill="#FBF7F1"
          stroke="url(#mat-gold-metallic)"
          strokeWidth="3.2"
        />
        {/* Subtle recessed inner dial ring shadow */}
        <circle
          cx={CLOCK_CX}
          cy={CLOCK_CY + 1}
          r="30.8"
          fill="none"
          stroke="#2B2523"
          strokeWidth="1.4"
          strokeOpacity="0.1"
        />
      </g>

      {/* 12 Precision Hour Markers */}
      {Array.from({ length: 12 }, (_, idx) => {
        const deg = idx * 30;
        const major = idx % 3 === 0;
        return (
          <line
            key={deg}
            x1={CLOCK_CX}
            y1={CLOCK_CY - 28}
            x2={CLOCK_CX}
            y2={CLOCK_CY - (major ? 22.5 : 24.8)}
            stroke={major ? '#2B2523' : '#8C5A3C'}
            strokeWidth={major ? '2.4' : '1.4'}
            strokeLinecap="round"
            transform={`rotate(${deg} ${CLOCK_CX} ${CLOCK_CY})`}
          />
        );
      })}

      {/* Subtle "TX" Studio Dial Mark */}
      <text
        x={CLOCK_CX}
        y={CLOCK_CY + 14}
        textAnchor="middle"
        fontSize="6.5"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="#8C5A3C"
        opacity="0.72"
      >
        {clock.mode === 'live-texas' ? 'TX' : clock.mode === 'live-visitor' ? 'LOC' : 'SET'}
      </text>

      {/* Hour Hand */}
      <line
        x1={CLOCK_CX}
        y1={CLOCK_CY + 3}
        x2={CLOCK_CX}
        y2={CLOCK_CY - 16}
        stroke="#2B2523"
        strokeWidth="3.4"
        strokeLinecap="round"
        transform={`rotate(${angles.hourDeg} ${CLOCK_CX} ${CLOCK_CY})`}
      />

      {/* Minute Hand (Deep Teal Accent) */}
      <line
        x1={CLOCK_CX}
        y1={CLOCK_CY + 4}
        x2={CLOCK_CX}
        y2={CLOCK_CY - 23.5}
        stroke="#1F7A7A"
        strokeWidth="2.4"
        strokeLinecap="round"
        transform={`rotate(${angles.minuteDeg} ${CLOCK_CX} ${CLOCK_CY})`}
      />

      {/* Center Brass/Terracotta Pin */}
      <circle cx={CLOCK_CX} cy={CLOCK_CY} r="3.4" fill="#C86D51" stroke="#2B2523" strokeWidth="1.2" />

      {/* Subtle glass highlight arc */}
      <path
        d={`M ${CLOCK_CX - 22} ${CLOCK_CY - 14} A 27 27 0 0 1 ${CLOCK_CX + 10} ${CLOCK_CY - 24}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </g>
  );
}
