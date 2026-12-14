// ============================================================
// INFO POPUP
// The small text box in the center of the screen for
// "information" moments. The player reads it, then closes it
// with [CLOSE] (or Enter / Space / Escape).
// ============================================================

import { useEffect } from "react";
import { useGame } from "../state/GameContext.jsx";
import { getCurrentMoment } from "../state/gameLogic.js";
import "./InfoPopup.css";

export default function InfoPopup() {
  const { state, closeInformation } = useGame();
  const open = state.waiting === "information" && state.screen === "story";
  const moment = getCurrentMoment(state);

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (["Escape", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        e.stopImmediatePropagation(); // don't also advance the story
        closeInformation();
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, closeInformation]);

  if (!open) return null;

  return (
    <div className="info-popup-backdrop" onClick={(e) => e.stopPropagation()}>
      <div className="info-popup fade-in" role="dialog" aria-label="Information">
        <p className="info-popup-label">NOTE:</p>
        <p className="info-popup-text">{moment.text}</p>
        <button className="info-popup-close" onClick={closeInformation}>
          CLOSE
        </button>
      </div>
    </div>
  );
}
