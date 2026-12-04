/**
 * Animates the 3 green signal lines above a phone illustration and
 * an optional floating badge element.
 *
 * @param {(SVGPathElement | null)[]} sparkPaths
 * @param {HTMLElement | null} badgeElement
 * @param {{
 *   baseStrokeWidth?: number;
 *   burstStrokeWidth?: number;
 *   pulseStrokeWidth?: number;
 *   animateBadgeEntrance?: boolean;
 * }} [options]
 * @returns {{ triggerBurst: () => void; cleanup: () => void }}
 */
export function initPhoneSignalAnimation(
  sparkPaths,
  badgeElement,
  options = {},
) {
  const {
    baseStrokeWidth = 7.5,
    burstStrokeWidth = 10,
    pulseStrokeWidth = 11,
    animateBadgeEntrance = true,
  } = options;

  const validPaths = sparkPaths.filter(
    /** @returns {path is SVGPathElement} */ (path) => Boolean(path),
  );

  if (typeof window === "undefined" || validPaths.length === 0) {
    return { triggerBurst: () => {}, cleanup: () => {} };
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    validPaths.forEach((path) => {
      path.style.opacity = "1";
      path.style.strokeDashoffset = "0";
    });
    if (badgeElement) {
      badgeElement.style.opacity = "1";
    }
    return { triggerBurst: () => {}, cleanup: () => {} };
  }

  /** @type {Animation[]} */
  let activeAnimations = [];

  const playSparkDraw = (baseDelay = 250) => {
    validPaths.forEach((path, index) => {
      path.style.strokeDasharray = "1.05";
      const anim = path.animate(
        [
          { strokeDashoffset: 1.05, opacity: 0, strokeWidth: String(burstStrokeWidth) },
          { opacity: 1, offset: 0.25 },
          { strokeDashoffset: 0, opacity: 1, strokeWidth: String(baseStrokeWidth) },
        ],
        {
          duration: 520,
          delay: baseDelay + index * 95,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      );
      activeAnimations.push(anim);
    });
  };

  const playPulse = () => {
    validPaths.forEach((path, index) => {
      const anim = path.animate(
        [
          { opacity: 1, strokeWidth: String(baseStrokeWidth) },
          { opacity: 0.35, strokeWidth: String(pulseStrokeWidth) },
          { opacity: 1, strokeWidth: String(baseStrokeWidth) },
        ],
        {
          duration: 950,
          delay: index * 110,
          easing: "ease-in-out",
        },
      );
      activeAnimations.push(anim);
    });
  };

  // Initial staggered reveal of the 3 green signal lines
  playSparkDraw(250);

  // Subtle entrance for the floating badge when requested
  if (badgeElement && animateBadgeEntrance) {
    const enterAnim = badgeElement.animate(
      [
        { opacity: 0, transform: "translate3d(0, 12px, 0) scale(0.94)" },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
      ],
      {
        duration: 700,
        delay: 450,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "forwards",
      },
    );
    activeAnimations.push(enterAnim);
  }

  const intervalId = window.setInterval(() => {
    playPulse();
  }, 3200);

  const triggerBurst = () => {
    playSparkDraw(0);
    if (badgeElement) {
      const nudgeAnim = badgeElement.animate(
        [
          { transform: "translate3d(0, 0, 0) scale(1)" },
          { transform: "translate3d(0, -4px, 0) scale(1.04)" },
          { transform: "translate3d(0, 0, 0) scale(1)" },
        ],
        {
          duration: 460,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
      activeAnimations.push(nudgeAnim);
    }
  };

  const cleanup = () => {
    window.clearInterval(intervalId);
    activeAnimations.forEach((anim) => anim.cancel());
    activeAnimations = [];
  };

  return { triggerBurst, cleanup };
}
