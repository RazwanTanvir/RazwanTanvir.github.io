import type { EmoteSymbol } from '../../engine/characterStateMachine';

interface CharacterSpeechBubbleProps {
  text: string | null;
  emote: EmoteSymbol;
  characterX: number;
  hasHat: boolean;
}

/**
 * Editorial Studio Speech Bubble & Minimal Floating Emote Badges ({ }, ☕, 💡, ♪).
 * Automatically shifts horizontally when near left/right walls so bubbles never clip off-canvas.
 */
export function CharacterSpeechBubble({
  text,
  emote,
  characterX,
  hasHat,
}: CharacterSpeechBubbleProps) {
  const topY = hasHat ? -212 : -196;

  if (text) {
    const bubbleWidth = Math.min(310, Math.max(150, text.length * 6.9 + 28));
    const bubbleHeight = 36;
    // Keep bubble inside safe horizontal range [140 .. 1460]
    let offsetX = 0;
    if (characterX - bubbleWidth / 2 < 140) {
      offsetX = 140 - (characterX - bubbleWidth / 2);
    } else if (characterX + bubbleWidth / 2 > 1460) {
      offsetX = 1460 - (characterX + bubbleWidth / 2);
    }

    const leftX = -bubbleWidth / 2 + offsetX;

    return (
      <g id="character-speech-bubble" pointerEvents="none" transform={`translate(0, ${topY})`}>
        {/* Soft tactile drop shadow */}
        <rect
          x={leftX}
          y="4"
          width={bubbleWidth}
          height={bubbleHeight}
          rx="16"
          fill="#2B2523"
          opacity="0.16"
        />
        {/* Pointer tail aimed at character head */}
        <polygon
          points="-7,34 7,34 0,46"
          fill="#FBF7F1"
          stroke="#2B2523"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Crisp editorial bubble container */}
        <rect
          x={leftX}
          y="0"
          width={bubbleWidth}
          height={bubbleHeight}
          rx="16"
          fill="#FBF7F1"
          stroke="#2B2523"
          strokeWidth="2"
        />
        {/* Hide seam between tail and pill */}
        <line x1="-6" y1="35" x2="6" y2="35" stroke="#FBF7F1" strokeWidth="3" />
        <text
          x={offsetX}
          y="22.5"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fontFamily="var(--font-display)"
          fill="#2B2523"
        >
          {text}
        </text>
      </g>
    );
  }

  if (!emote) return null;

  const badgeText =
    emote === 'code'
      ? '{ }'
      : emote === 'coffee'
        ? '☕'
        : emote === 'idea'
          ? '✦'
          : emote === 'music'
            ? '♪'
            : '✧';

  const badgeFill =
    emote === 'music'
      ? '#D7EDED'
      : emote === 'coffee'
        ? '#F5CFC2'
        : emote === 'idea'
          ? '#FBE4A0'
          : '#FBF7F1';

  return (
    <g
      id="character-emote-badge"
      pointerEvents="none"
      transform={`translate(42, ${hasHat ? -168 : -156})`}
      className="char-emote-float"
    >
      <circle cx="0" cy="0" r="14" fill={badgeFill} stroke="#2B2523" strokeWidth="1.7" />
      <text
        x="0"
        y="4.5"
        textAnchor="middle"
        fontSize={emote === 'code' ? '10.5' : '13'}
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="#2B2523"
      >
        {badgeText}
      </text>
    </g>
  );
}
