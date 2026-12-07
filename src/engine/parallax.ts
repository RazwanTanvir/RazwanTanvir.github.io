/**
 * Zero-re-render pointer parallax controller.
 * Smoothly lerps normalized cursor position [-1, 1] and writes directly
 * to CSS custom properties (--mx, --my) on the target element via rAF.
 */
export function attachPointerParallax(
  element: HTMLElement,
  isEnabled: () => boolean,
): () => void {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId: number | null = null;

  const schedule = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(tick);
  };

  const tick = () => {
    rafId = null;
    const enabled = isEnabled();
    const goalX = enabled ? targetX : 0;
    const goalY = enabled ? targetY : 0;

    currentX += (goalX - currentX) * 0.1;
    currentY += (goalY - currentY) * 0.1;

    if (Math.abs(goalX - currentX) < 0.001) currentX = goalX;
    if (Math.abs(goalY - currentY) < 0.001) currentY = goalY;

    element.style.setProperty('--mx', currentX.toFixed(4));
    element.style.setProperty('--my', currentY.toFixed(4));

    if (currentX !== goalX || currentY !== goalY) {
      schedule();
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!isEnabled() || event.pointerType === 'touch') return;
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    targetX = Math.max(-1, Math.min(1, nx));
    targetY = Math.max(-1, Math.min(1, ny));
    schedule();
  };

  const onPointerLeave = () => {
    targetX = 0;
    targetY = 0;
    schedule();
  };

  element.addEventListener('pointermove', onPointerMove, { passive: true });
  element.addEventListener('pointerleave', onPointerLeave, { passive: true });

  return () => {
    element.removeEventListener('pointermove', onPointerMove);
    element.removeEventListener('pointerleave', onPointerLeave);
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    element.style.setProperty('--mx', '0');
    element.style.setProperty('--my', '0');
  };
}
