// ============================================================
// DIALOG PANEL
// The [DIALOG] column on the right. Everything said or done in the
// scene builds up here: narration, dialogue, results of clicking
// objects, and the choice the player made. Decision buttons appear
// under the latest line.
// ============================================================

import { useEffect, useRef } from "react";
import { useGame } from "../state/GameContext.jsx";
import { getCurrentMoment } from "../state/gameLogic.js";
import DialogLine from "./DialogLine.jsx";
import ChoiceButtons from "./ChoiceButtons.jsx";
import "./DialogPanel.css";

// What the hint under the text says for each status
const HINTS = {
  continue: "[PRESS ANY KEY TO ADVANCE]",
  information: "[CLOSE THE NOTE TO CONTINUE]",
  interact: "[CHOOSE SOMETHING IN THE CENTER]",
  test: "[REPEAT THE SEQUENCE IN THE CENTER]",
  decision: "[MAKE YOUR CHOICE]",
};

export default function DialogPanel() {
  const { state, status } = useGame();
  const moment = getCurrentMoment(state);
  const scrollRef = useRef(null);

  /** Keeps the newest line in view as the panel fills up. */
  function scrollToLatest() {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }
  useEffect(scrollToLatest, [state.log.length, status]);

  return (
    <aside className="dialog-panel">
      <h2 className="dialog-heading">DIALOG</h2>

      <div className="dialog-scroll" ref={scrollRef}>
        {/* key resets the list when the scene changes */}
        <div key={state.sceneId}>
          {state.log.map((line) => (
            <DialogLine key={line.key} line={line} />
          ))}
          {status === "decision" && <ChoiceButtons choices={moment.choices} />}
        </div>
      </div>

      {HINTS[status] && <p className="dialog-hint">{HINTS[status]}</p>}
    </aside>
  );
}
