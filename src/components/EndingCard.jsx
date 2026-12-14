// ============================================================
// ENDING CARD
// Shown on the Story screen when the player reaches an ending:
// a dark green card with red corner decals and "TITLE RECEIVED:"
// on top. The title banner unrolls sideways like a scroll, then
// can be clicked to flip it over.
//
// BANNER FRONT: endings count top right, the title in caps tight
//   to the bottom right, Wukong's final status ring on the left.
// BANNER BACK:  the title, "ENDING #n/8" and the description.
//
// Each banner has a solid fill (card.fill in endings.js) and an
// outline in its resting place's gradient (card.environment).
// ============================================================

import { useState } from "react";
import { useGame } from "../state/GameContext.jsx";
import { endings } from "../data/endings.js";
import { cardGradient } from "../data/backgrounds.js";
import { FIRST_SCENE } from "../data/scenes.js";
import StatusRing from "./StatusRing.jsx";
import { GUIDE_RADII } from "./RingBackdrop.jsx";
import "./EndingCard.css";

// Banner fills (card.fill in endings.js picks one)
const BANNER_FILLS = {
  pink: "#F3B8B6",
  gold: "#AE9F69",
  red: "#AB3D36",
  teal: "#4E7E77",
};

// Text colors: dark green on light fills, cream on dark ones
const DARK_TEXT = "#192B21";
const LIGHT_TEXT = "#fbf6ec";

// Ring colors drawn on each fill (chosen to show up on it)
const RING_COLORS = {
  pink: "rgba(171, 61, 54, 0.55)",
  gold: "rgba(251, 246, 236, 0.75)",
  red: "rgba(243, 184, 182, 0.75)",
  teal: "rgba(205, 218, 245, 0.85)",
};

/** Picks a readable text color for a background color.
 *  `light` is the color used on dark backgrounds (pink by default). */
function textColorOn(hex, light = LIGHT_TEXT) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return brightness > 0.42 ? DARK_TEXT : light;
}

// The card's drawing area (same shape as the card: 10 × 3)
const W = 1000;
const H = 300;
const RING_X = 540; // ring center, just left of the title
const RING_SCALE = 0.9; // shrinks the 1000-unit character ring to fit

/** The rings on the front: half guide rings + Wukong's half ring. */
function CardRings({ ring, color }) {
  const s = RING_SCALE;
  return (
    <svg className="card-rings" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <g stroke={color} fill="none">
        {/* skeleton rings from the Characters screen, left halves only */}
        {GUIDE_RADII.map((r) => (
          <path
            key={r}
            className="card-guide"
            d={`M ${RING_X} ${H / 2 - r * s} A ${r * s} ${r * s} 0 0 0 ${RING_X} ${H / 2 + r * s}`}
          />
        ))}
        {/* Wukong's final ring, placed in the same 1000 × 1000 box */}
        <g className="card-spires" transform={`translate(${RING_X} ${H / 2}) scale(${s}) translate(-500 -500)`}>
          <StatusRing ring={ring} half="left" />
        </g>
      </g>
    </svg>
  );
}

export default function EndingCard({ endingId }) {
  const { state, setScreen, restartFromScene } = useGame();
  const [flipped, setFlipped] = useState(false);

  const ending = endings[endingId];
  const env = ending.card?.environment ?? "heaven";
  const fill = BANNER_FILLS[ending.card?.fill] ?? BANNER_FILLS.teal;
  const text = textColorOn(fill);
  const ringColor = RING_COLORS[ending.card?.fill] ?? RING_COLORS.teal;
  const ids = Object.keys(endings);
  const number = ids.indexOf(endingId) + 1;

  /** Opens the Progress screen to review the journey. */
  function handleViewProgress(event) {
    event.stopPropagation();
    setScreen("progress");
  }

  /** Starts again from the very first scene. Endings stay unlocked. */
  function handleRestart(event) {
    event.stopPropagation();
    restartFromScene(FIRST_SCENE);
  }

  return (
    <div className="ending-overlay fade-in" onClick={(e) => e.stopPropagation()}>
      <div className="ending-card">
        {/* red corner decals */}
        {["tl", "tr", "bl", "br"].map((c) => (
          <span key={c} className={`ending-corner ending-corner--${c}`} aria-hidden="true" />
        ))}

        <h2 className="ending-heading">TITLE RECEIVED:</h2>

        {/* the banner, unrolling like a scroll */}
        <div className="banner-scroll">
          <div className="banner-paper">
            <button
              className={`title-card ${flipped ? "is-flipped" : ""}`}
              onClick={() => setFlipped(!flipped)}
              aria-label={flipped ? "Turn card to the front" : "Turn card over"}
            >
              {/* FRONT */}
              <div className="title-card-face title-card-front" style={{ background: cardGradient(env) }}>
                <div className="banner-fill" style={{ background: fill }}>
                  <CardRings ring={ending.card?.wukongRing ?? { rank: 0.3, longevity: 0.3, power: 0.3 }} color={ringColor} />
                  <span className="card-count" style={{ color: text }}>
                    {state.endingsReached.length} OF {ids.length} ENDINGS REACHED
                  </span>
                  <h3 className="card-title" style={{ color: text }}>
                    {ending.title.toUpperCase()}
                  </h3>
                </div>
              </div>

              {/* BACK */}
              <div className="title-card-face title-card-back" style={{ background: cardGradient(env, true) }}>
                <div className="banner-fill" style={{ background: fill }}>
                  <span className="card-back-title" style={{ color: text }}>
                    {ending.title.toUpperCase()}
                  </span>
                  <span className="card-back-number" style={{ color: text }}>
                    ENDING #{number}/{ids.length}
                  </span>
                  <p className="card-description" style={{ color: text }}>
                    {ending.description}
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* the two scroll rods, which slide apart */}
          <span className="banner-rod banner-rod--left" aria-hidden="true" />
          <span className="banner-rod banner-rod--right" aria-hidden="true" />
        </div>

        <div className="ending-actions">
          <button onClick={handleViewProgress}>VIEW PROGRESS</button>
          <button onClick={handleRestart}>START OVER</button>
        </div>
      </div>
    </div>
  );
}
