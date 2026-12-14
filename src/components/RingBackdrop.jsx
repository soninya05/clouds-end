// ============================================================
// RING BACKDROP
// The red reference rings behind every character. They never
// move, so players can compare one character's ring to another's.
// Same 1000 × 1000 box as StatusRing.
// ============================================================

import { RING_CENTER } from "./StatusRing.jsx";

export const GUIDE_RADII = [75, 185, 315, 450]; // thin red circles (also used on title cards)
const TICK_RADIUS = 462; // the outer ring of small tick marks
const TICK_COUNT = 120;

export default function RingBackdrop() {
  const c = RING_CENTER;
  return (
    <g className="ring-backdrop">
      {GUIDE_RADII.map((r) => (
        <circle key={r} cx={c} cy={c} r={r} />
      ))}
      {Array.from({ length: TICK_COUNT }, (_, i) => {
        const a = (i / TICK_COUNT) * Math.PI * 2;
        const long = i % 10 === 0; // every tenth tick is longer
        const r2 = TICK_RADIUS + (long ? 12 : 7);
        return (
          <line
            key={i}
            x1={c + TICK_RADIUS * Math.cos(a)}
            y1={c + TICK_RADIUS * Math.sin(a)}
            x2={c + r2 * Math.cos(a)}
            y2={c + r2 * Math.sin(a)}
          />
        );
      })}
    </g>
  );
}
