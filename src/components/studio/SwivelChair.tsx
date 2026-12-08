interface SwivelChairBaseProps {
  slideOffset: number;
  showBackrestBehind: boolean;
}

interface SwivelChairFrontOverlayProps {
  slideOffset: number;
  visible: boolean;
}

/**
 * Soft-3D Split-Layer Mid-Century Swivel Chair centered at x=800:
 * - Walnut bentwood shell + plush pillow-shaded oat cushion + brushed-metal pneumatic base
 * - Split cleanly so backrest frames lower back when facing the 43" monitor and moves behind
 *   the character the instant he swivels around toward the visitor.
 */
export function SwivelChairBase({ slideOffset, showBackrestBehind }: SwivelChairBaseProps) {
  return (
    <g
      id="desk-swivel-chair-base"
      pointerEvents="none"
      style={{
        transform: `translateY(${slideOffset}px)`,
        transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* 5-Star Brushed Metal Caster Base */}
      <g stroke="#2C2624" strokeWidth="2.4" strokeLinecap="round" filter="url(#soft-shadow-sm)">
        <line x1="800" y1="714" x2="754" y2="742" />
        <line x1="800" y1="714" x2="846" y2="742" />
        <line x1="800" y1="714" x2="778" y2="750" />
        <line x1="800" y1="714" x2="822" y2="750" />
        <rect x="794" y="652" width="12" height="64" rx="4" fill="url(#mat-brushed-metal)" stroke="none" />
      </g>
      <g fill="#231E1D">
        <circle cx="754" cy="744" r="5" />
        <circle cx="846" cy="744" r="5" />
        <circle cx="778" cy="752" r="5" />
        <circle cx="822" cy="752" r="5" />
      </g>

      {/* Plush 3D Seat Cushion */}
      <g filter="url(#soft-shadow-sm)">
        <rect
          x="742"
          y="636"
          width="116"
          height="22"
          rx="11"
          fill="url(#mat-cushion-3d)"
          stroke="#7A6855"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
      </g>

      {/* Backrest rendered BEHIND character when empty or when character swivels forward */}
      {showBackrestBehind && (
        <g filter="url(#soft-shadow-sm)">
          <path
            d="M742 576 C742 562 858 562 858 576 L852 636 C852 643 748 643 748 636 Z"
            fill="url(#mat-walnut-front)"
            stroke="#4A2B18"
            strokeWidth="1.2"
            strokeOpacity="0.5"
          />
          <path
            d="M752 582 C752 572 848 572 848 582 L843 626 C843 631 757 631 757 626 Z"
            fill="url(#mat-cushion-3d)"
            stroke="#8C7A68"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
          <line
            x1="766"
            y1="604"
            x2="834"
            y2="604"
            stroke="#CBBBA8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M740 606 C730 606 730 644 748 644"
            fill="none"
            stroke="#3B3330"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M860 606 C870 606 870 644 852 644"
            fill="none"
            stroke="#3B3330"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
}

export function SwivelChairFrontOverlay({ slideOffset, visible }: SwivelChairFrontOverlayProps) {
  if (!visible) return null;

  return (
    <g
      id="desk-swivel-chair-front"
      pointerEvents="none"
      filter="url(#soft-shadow-sm)"
      style={{
        transform: `translateY(${slideOffset}px)`,
        transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Low-profile Ergonomic Bent-Walnut Backrest supporting lower back (leaves legs & upper torso 100% clear) */}
      <path
        d="M748 588 C748 577 852 577 852 588 L848 634 C848 640 752 640 752 634 Z"
        fill="url(#mat-walnut-front)"
        stroke="#4A2B18"
        strokeWidth="1.2"
        strokeOpacity="0.5"
      />
      <path
        d="M757 593 C757 586 843 586 843 593 L840 624 C840 629 760 629 760 624 Z"
        fill="url(#mat-cushion-3d)"
        stroke="#8C7A68"
        strokeWidth="1"
        strokeOpacity="0.35"
      />
      <line
        x1="770"
        y1="610"
        x2="830"
        y2="610"
        stroke="#CBBBA8"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M744 606 C734 606 734 640 752 640"
        fill="none"
        stroke="#3B3330"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d="M856 606 C866 606 866 640 848 640"
        fill="none"
        stroke="#3B3330"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
    </g>
  );
}
