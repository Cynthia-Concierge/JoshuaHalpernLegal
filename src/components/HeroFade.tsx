import React from "react";

/**
 * Soft fade at the bottom of a dark hero into the color of the next section.
 * It passes through a brand blue instead of gray, and eases at both ends so
 * there is no visible edge. Heroes using it need pb-36 lg:pb-52 so the fade
 * sits below their text.
 */
const COLORS = { white: [255, 255, 255], slate: [248, 250, 252] } as const;
const MID = [110, 150, 215] as const;
const STEPS = 16;

const buildGradient = (end: readonly number[]) => {
  const stops = Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS;
    const alpha = t * t * t * (t * (6 * t - 15) + 10);
    const mix = t * t * (3 - 2 * t);
    const rgb = MID.map((m, c) => Math.round(m + (end[c] - m) * mix)).join(",");
    return `rgba(${rgb},${alpha.toFixed(3)}) ${(t * 100).toFixed(2)}%`;
  });
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
};

const HeroFade: React.FC<{ to?: keyof typeof COLORS }> = ({ to = "white" }) => (
  <div
    aria-hidden="true"
    className="absolute bottom-0 left-0 right-0 h-36 lg:h-56 z-[5] pointer-events-none"
    style={{ background: buildGradient(COLORS[to]) }}
  />
);

export default HeroFade;
