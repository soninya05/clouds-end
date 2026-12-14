// ============================================================
// INTERACT LAYER
// The clickable objects in the center of the ring during an
// "interact" moment, and the transformation test.
//
// Each object is a diamond button (white, with a red diamond inside
// that fills out on hover) with its text on a card underneath.
// Clicked objects dim. In "pick" moments the other objects
// disappear after one is clicked.
//
// To use artwork for an object later, replace InteractMarker.
// ============================================================

import { useGame } from "../state/GameContext.jsx";
import { getCurrentMoment } from "../state/gameLogic.js";
import SequenceTest from "./SequenceTest.jsx";
import "./InteractLayer.css";

/** The diamond marker for an object. */
function InteractMarker() {
  return (
    <span className="interact-marker" aria-hidden="true">
      <span className="interact-marker-core" />
    </span>
  );
}

export default function InteractLayer() {
  const { state, interact } = useGame();
  const moment = getCurrentMoment(state);
  if (state.currentEnding || !moment) return null;

  if (moment.type === "test" && state.waiting === "test") {
    return (
      <div className="interact-layer" onClick={(e) => e.stopPropagation()}>
        <SequenceTest test={moment} />
      </div>
    );
  }

  if (moment.type !== "interact") return null;
  const picked = moment.mode === "pick" && state.clicked.length > 0;
  if (picked) return null; // the choice is made: objects go away

  /** Clicking an object shows its text in the right panel. */
  function handleClick(index, event) {
    event.stopPropagation(); // don't also count as "click to continue"
    interact(index);
  }

  return (
    <div className={`interact-layer interact-layer--${moment.objects.length > 2 ? "many" : "few"}`}>
      {moment.objects.map((obj, i) => {
        const done = state.clicked.includes(i);
        return (
          <button
            key={i}
            className={`interact-object ${done ? "is-done" : ""}`}
            style={{ animationDelay: `${0.1 * i}s` }}
            onClick={(e) => handleClick(i, e)}
            disabled={done}
          >
            <InteractMarker />
            <span className="interact-label">{obj.label}</span>
          </button>
        );
      })}
    </div>
  );
}
