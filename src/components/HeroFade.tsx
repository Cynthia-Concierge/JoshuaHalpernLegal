import React from "react";

/**
 * Soft fade at the bottom of a dark hero into the next section.
 *
 * The fade is a solid layer with the SAME background class as the next section,
 * revealed with a mask. Do not go back to a color gradient: browsers and apps
 * that force dark mode recolor solid backgrounds but not gradients, which left
 * a hard white line above a darkened section.
 *
 * Heroes using it need pb-36 lg:pb-52 so the fade sits below their text.
 */
const BACKGROUNDS = { white: "bg-white", slate: "bg-slate-50" } as const;
const STEPS = 16;

const buildMask = (alphaAt: (t: number) => number) => {
  const stops = Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS;
    return `rgba(0,0,0,${alphaAt(t).toFixed(3)}) ${(t * 100).toFixed(2)}%`;
  });
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
};

// Eases at both ends so there is no visible edge.
const FADE_MASK = buildMask((t) => t * t * t * (t * (6 * t - 15) + 10));
// A light blue tint through the middle keeps the blend from turning gray.
const TINT_MASK = buildMask((t) => 0.26 * Math.sin(Math.PI * t) ** 2);

const LAYER = "absolute bottom-0 left-0 right-0 h-36 lg:h-56 z-[5] pointer-events-none";

const HeroFade: React.FC<{ to?: keyof typeof BACKGROUNDS }> = ({ to = "white" }) => (
  <>
    <div
      aria-hidden="true"
      className={`${LAYER} bg-blue-500`}
      style={{ WebkitMaskImage: TINT_MASK, maskImage: TINT_MASK }}
    />
    <div
      aria-hidden="true"
      className={`${LAYER} ${BACKGROUNDS[to]}`}
      style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
    />
  </>
);

export default HeroFade;
