// ============================================================
// PROGRESS SCREEN
// An overlay on top of the Story screen showing every path the
// player has taken and every ending (title) unlocked.
//
//   Hover a visited node  → that scene's summary appears below
//   Click a restartable node → "RESTART AT ...?" with CANCEL / YES
//   [RESET ALL PROGRESS] → erases everything (asks first)
//   PROGRESS (side bar) or Escape → back to the game
// ============================================================

import { useEffect, useState } from "react";
import { useGame } from "../state/GameContext.jsx";
import { scenes } from "../data/scenes.js";
import { isChapterStart } from "../data/chapters.js";
import ProgressTree from "../components/ProgressTree.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import "./ProgressScreen.css";

export default function ProgressScreen() {
  const { state, restartFromScene, resetAllProgress, setScreen } = useGame();
  const [hoveredId, setHoveredId] = useState(null);
  const [restartId, setRestartId] = useState(null); // node waiting for confirmation
  const [confirmReset, setConfirmReset] = useState(false);

  // Escape closes a dialog, or else returns to the story
  useEffect(() => {
    function onKey(e) {
      if (e.key !== "Escape") return;
      if (restartId || confirmReset) {
        setRestartId(null);
        setConfirmReset(false);
      } else setScreen("story");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [restartId, confirmReset, setScreen]);

  /** Clicking a restartable node asks for confirmation first. */
  function handleNodeClick(sceneId) {
    setConfirmReset(false);
    setRestartId(sceneId);
  }

  // What shows at the bottom: a dialog, or the hovered scene's summary
  let bottom = null;
  if (restartId) {
    bottom = (
      <ConfirmDialog
        title={`RESTART AT ${scenes[restartId].locationTitle}?`}
        note="Your progress will be saved."
        onCancel={() => setRestartId(null)}
        onConfirm={() => restartFromScene(restartId)}
      />
    );
  } else if (confirmReset) {
    bottom = (
      <ConfirmDialog
        title="ERASE ALL PROGRESS?"
        note="Every path and title will be lost."
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          setConfirmReset(false);
          resetAllProgress();
        }}
      />
    );
  } else if (hoveredId) {
    const scene = scenes[hoveredId];
    const canRestart = isChapterStart(hoveredId) && state.snapshots[hoveredId];
    bottom = (
      <p className="progress-summary fade-in" key={hoveredId}>
        {scene.summary}
        {canRestart && <span className="progress-summary-hint">[click to restart here]</span>}
      </p>
    );
  }

  return (
    <div className="progress-overlay fade-in" onClick={(e) => e.stopPropagation()}>
      <ProgressTree state={state} hoveredId={hoveredId} onHover={setHoveredId} onNodeClick={handleNodeClick} />
      <div className="progress-bottom">{bottom}</div>
      <button
        className="progress-reset"
        onClick={() => {
          setRestartId(null);
          setConfirmReset(true);
        }}
      >
        [RESET ALL PROGRESS]
      </button>
    </div>
  );
}
