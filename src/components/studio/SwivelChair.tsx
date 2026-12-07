interface SwivelChairBaseProps {
  slideOffset: number;
  showBackrestBehind: boolean;
}

interface SwivelChairFrontOverlayProps {
  slideOffset: number;
  visible: boolean;
}

/**
 * Split-layer Ergonomic Mid-Century Swivel Chair centered at x=800:
 * - SwivelChairBase renders casters, seat cushion, and (when empty or character faces front) backrest BEHIND character.
 * - SwivelChairFrontOverlay renders the sleek mid-back walnut/oat backrest IN FRONT of the character's lower back
 *   when seated facing the monitors, keeping shoulders, headphones, hair & glasses 100% unobstructed.
 */
export function SwivelChairBase({ slideOffset, showBackrestBehind }: SwivelChairBaseProps) {
  return (
    <g
      id="desk-swivel-chair-base"
      pointerEvents="none"
      style={{
        transform: `translateY(${slideOffset}px)`,
        transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* 5-Star Caster Base */}
      <g stroke="#2B2523" strokeWidth="2.2" strokeLinecap="round">
        <line x1="800" y1="714" x2="754" y2="742" />
        <line x1="800" y1="714" x2="846" y2="742" />
        <line x1="800" y1="714" x2="778" y2="750" />
        <line x1="800" y1="714" x2="822" y2="750" />
        <rect x="794" y="652" width="12" height="64" rx="4" fill="#3C3532" />
      </g>
      <g fill="#2B2523">
        <circle cx="754" cy="744" r="5" />
        <circle cx="846" cy="744" r="5" />
        <circle cx="778" cy="752" r="5" />
        <circle cx="822" cy="752" r="5" />
      </g>

      {/* Seat Cushion */}
      <rect
        x="742"
        y="636"
        width="116"
        height="22"
        rx="10"
        fill="#E8DCCB"
        stroke="#2B2523"
        strokeWidth="2"
      />

      {/* Backrest rendered BEHIND character when empty or when character swivels forward */}
      {showBackrestBehind && (
        <g>
          <path
            d="M742 576 C742 562 858 562 858 576 L852 636 C852 643 748 643 748 636 Z"
            fill="#8C5A3C"
            stroke="#2B2523"
            strokeWidth="2"
          />
          <path
            d="M752 582 C752 572 848 572 848 582 L843 626 C843 631 757 631 757 626 Z"
            fill="#F2E9DC"
            stroke="#2B2523"
            strokeWidth="1.5"
          />
          <line
            x1="766"
            y1="604"
            x2="834"
            y2="604"
            stroke="#D4C6B4"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M740 606 C730 606 730 644 748 644"
            fill="none"
            stroke="#2B2523"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <path
            d="M860 606 C870 606 870 644 852 644"
            fill="none"
            stroke="#2B2523"
            strokeWidth="4.8"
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
      style={{
        transform: `translateY(${slideOffset}px)`,
        transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Ergonomic Mid-Back Walnut Shell & Oat Cushion framing character's lower back */}
      <path
        d="M748 588 C748 577 852 577 852 588 L848 638 C848 644 752 644 752 638 Z"
        fill="#8C5A3C"
        stroke="#2B2523"
        strokeWidth="2"
      />
      <path
        d="M757 593 C757 586 843 586 843 593 L840 628 C840 633 760 633 760 628 Z"
        fill="#F2E9DC"
        stroke="#2B2523"
        strokeWidth="1.4"
      />
      <line
        x1="770"
        y1="611"
        x2="830"
        y2="611"
        stroke="#D4C6B4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Armrest loops */}
      <path
        d="M744 608 C734 608 734 644 752 644"
        fill="none"
        stroke="#2B2523"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M856 608 C866 608 866 644 848 644"
        fill="none"
        stroke="#2B2523"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
    </g>
  );
}
