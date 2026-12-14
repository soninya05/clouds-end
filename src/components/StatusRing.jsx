// ============================================================
// STATUS RING (placeholder)
// Draws one character's ring from their three values in
// characters.js:
//   rank      → how far out the spires reach (outer radius)
//   longevity → how long each spire is, as a share of that radius
//               (1 = spires reach all the way to the center)
//   power     → how many spires there are
// Sizes follow the ring-sizing design (skeleton circles at
// 75, 185, 315 and 450 in RingBackdrop).
//
// half="left" draws only the left half (used on title cards, so the
// ring grows away from the title text on the right).
//
// Coordinates are in a 1000 × 1000 box, centered at 500, 500 —
// the same box as RingBackdrop, so they line up.
// ============================================================

export const RING_CENTER = 500;
const MIN_OUTER = 180; // rank 0
const MAX_OUTER = 455; // rank 1
const MIN_SPIRES = 16; // power 0
const MAX_SPIRES = 144; // power 1

/** Turns the 0–1 values into sizes. */
export function getRingGeometry({ rank, longevity, power }) {
  const outer = MIN_OUTER + rank * (MAX_OUTER - MIN_OUTER);
  const length = Math.max(14, longevity * outer);
  const count = Math.round(MIN_SPIRES + power * (MAX_SPIRES - MIN_SPIRES));
  return { outer, inner: Math.max(0, outer - length), count };
}

export default function StatusRing({ ring, half }) {
  const { outer, inner, count } = getRingGeometry(ring);
  const c = RING_CENTER;
  const spires = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    if (half === "left" && cos > -0.001) return null; // skip the right half
    return (
      <line
        key={i}
        x1={c + inner * cos}
        y1={c + inner * sin}
        x2={c + outer * cos}
        y2={c + outer * sin}
      />
    );
  });

  return <g className="status-ring">{spires}</g>;
}
