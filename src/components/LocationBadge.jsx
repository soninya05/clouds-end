// ============================================================
// LOCATION BADGE
// Bottom of the left side bar: the scene's location name in
// brackets (e.g. [THE PEACH GARDEN]) above a three-ring diagram.
// Inner ring = the Sea, middle = Earth, outer = Heaven. The
// setting the player is in lights up as a thick teal band; the
// other two stay as thin outlines. Changing setting animates.
// ============================================================

import { backgrounds } from "../data/backgrounds.js";
import "./LocationBadge.css";

// Which ring each setting lights up (radii in a 100 × 100 box)
const RINGS = [
  { setting: "east_sea", r: 17, label: "Sea" },
  { setting: "flower_fruit_mountain", r: 31, label: "Earth" },
  { setting: "heaven", r: 45, label: "Heaven" },
];

export default function LocationBadge({ background, name = "" }) {
  const setting = backgrounds[background]?.environment;
  return (
    <div className="location-badge">
      <p key={name} className="location-name line-in">
        [{name.toUpperCase()}]
      </p>
      <svg className="location-rings" viewBox="0 0 100 100" role="img" aria-label={`Setting: ${RINGS.find((r) => r.setting === setting)?.label ?? ""}`}>
        {RINGS.map(({ setting: s, r }) => {
          const lit = s === setting;
          return (
            <g key={s} className={`location-ring ${lit ? "is-lit" : ""}`}>
              {/* thin outlines on either side of the band */}
              <circle cx="50" cy="50" r={r + 4.2} className="edge" />
              <circle cx="50" cy="50" r={r - 4.2} className="edge" />
              {/* the band: thick when lit, invisible otherwise */}
              <circle cx="50" cy="50" r={r} className="band" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
