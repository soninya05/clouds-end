// ============================================================
// CARD FRAME (placeholder)
// The decorative frame around the title card. It stays still
// while the card flips inside it.
//
// TO USE YOUR OWN FRAME: export it as an SVG or PNG (transparent
// background), put it in public/assets/ui/, and set FRAME_SRC below,
// e.g. "/assets/ui/card_frame.svg". It is stretched to fill the
// area around the card (see .card-frame in EndingCard.css to adjust
// how far it extends past the card).
// ============================================================

const FRAME_SRC = null; // e.g. "/assets/ui/card_frame.svg"

export default function CardFrame() {
  if (FRAME_SRC) {
    return <img className="card-frame" src={FRAME_SRC} alt="" aria-hidden="true" />;
  }

  // Placeholder: a thin outline with a small square at each corner
  return (
    <svg className="card-frame card-frame--placeholder" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0.5" y="1.5" width="99" height="97" />
      {[
        [0, 0],
        [96, 0],
        [0, 94],
        [96, 94],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} className="card-frame-corner" x={x} y={y} width="4" height="6" />
      ))}
    </svg>
  );
}
