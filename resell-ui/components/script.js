/**
 * Smoothly floats an element up by 5px over 2 seconds and back down by 5px over 2 seconds in a loop.
 * @param {HTMLElement | null} element
 * @returns {() => void} Cleanup function to stop the animation.
 */
export function animateHeroImage(element) {
  if (!element || typeof window === "undefined") {
    return () => { };
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) {
    return () => { };
  }

  const cycleMs = 4000; // 2s up + 2s down
  const distancePx = 5;
  let frameId = 0;
  let startTime = /** @type {number | null} */ (null);

  element.style.willChange = "transform";

  /** @param {number} timestamp */
  const step = (timestamp) => {
    if (startTime === null) {
      startTime = timestamp;
    }

    const elapsed = timestamp - startTime;
    const progress = (elapsed % cycleMs) / cycleMs;
    const offsetY = -(distancePx / 2) * (1 - Math.cos(progress * Math.PI * 2));

    element.style.transform = `translate3d(0, ${offsetY.toFixed(3)}px, 0)`;
    frameId = window.requestAnimationFrame(step);
  };

  frameId = window.requestAnimationFrame(step);

  return () => {
    window.cancelAnimationFrame(frameId);
    element.style.transform = "";
    element.style.willChange = "";
  };
}
