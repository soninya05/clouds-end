// ============================================================
// RING FRAME
// The large center ring, its thin outer arcs, and the location
// title above it (e.g. HEAVENLY COURT).
//
// Settings with ring art (backgrounds.js → ringArt) show the
// illustrated ring and the scene's detail on top of it; the rest
// show the plain placeholder ring.
//
// The characters in the scene stand inside it, each with their
// own status ring behind their art (CharacterFigure).
// ============================================================

import CharacterFigure from "./CharacterFigure.jsx";
import "./RingFrame.css";

export default function RingFrame({ title, characterIds = [], art = null }) {
  return (
    <div className={`ring-frame ${art ? "has-art" : ""}`}>
      {/* Ring illustration + scene detail (settings that have art) */}
      {art && (
        <div className="ring-art" aria-hidden="true">
          <img key={art.ring} className="ring-art-layer ring-art-spin" src={art.ring} alt="" />
          {art.detail && <img key={art.detail} className="ring-art-layer ring-art-detail" src={art.detail} alt="" />}
        </div>
      )}

      {/* Thin arcs above and below the ring */}
      <svg className="ring-arcs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {/* Both arcs sit on a circle slightly larger than the ring */}
        <path d="M 22 9.8 A 49 49 0 0 1 78 9.8" />
        <path d="M 22 90.2 A 49 49 0 0 0 78 90.2" />
      </svg>

      {/* the location name now lives in the side bar (LocationBadge) */}

      <div className="ring-outer">
        <div className="ring-inner">
          {/* characters in this scene, each with their ring */}
          <div className={`ring-characters ring-characters--${Math.min(characterIds.length, 3)}`}>
            {characterIds.map((id) => (
              <div key={id} className="ring-character fade-in">
                <CharacterFigure id={id} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
