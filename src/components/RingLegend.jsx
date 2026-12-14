// ============================================================
// RING LEGEND
// The box on the left of the Characters screen explaining how
// to read a ring: radius = rank, spire length = years lived,
// spire density = decision-making power. Each row shows a
// low and a high example drawn with the same StatusRing.
// ============================================================

import StatusRing from "./StatusRing.jsx";
import "./RingLegend.css";

const ROWS = [
  {
    label: "Outer radius indicates rank.",
    // drawn as plain circles with a radius line, as in the mockup
    circles: true,
  },
  {
    label: "Spire density indicates years lived.",
    low: { rank: 1, longevity: 0.12, power: 0.05 },
    high: { rank: 1, longevity: 0.42, power: 0.75 },
  },
  {
    label: "Spire length indicates decision-making power.",
    low: { rank: 1, longevity: 0.08, power: 0.05 },
    high: { rank: 1, longevity: 1, power: 0.2 },
  },
];

function Example({ ring, circleRadius }) {
  return (
    <svg viewBox="0 0 1000 1000" className="legend-example" aria-hidden="true">
      {circleRadius ? (
        <>
          <circle cx="500" cy="500" r={circleRadius} />
          <line x1="500" y1="500" x2={500 + circleRadius} y2="500" />
        </>
      ) : (
        <StatusRing ring={ring} />
      )}
    </svg>
  );
}

export default function RingLegend() {
  return (
    <aside className="ring-legend">
      {ROWS.map((row) => (
        <div key={row.label} className="legend-row">
          <p>{row.label}</p>
          <div className="legend-pair">
            {row.circles ? (
              <>
                <Example circleRadius={260} />
                <Example circleRadius={470} />
              </>
            ) : (
              <>
                <Example ring={row.low} />
                <Example ring={row.high} />
              </>
            )}
          </div>
        </div>
      ))}
    </aside>
  );
}
