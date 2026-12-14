// ============================================================
// SEQUENCE TEST
// The button test in Scene 1-2. The target sequence is shown;
// the player presses the symbols in the same order.
// Pass → skilled = true. One wrong press → fail (skilled = false).
// The sequence and symbols are set in scenes.js (the "test" moment).
// ============================================================

import { useState } from "react";
import { useGame } from "../state/GameContext.jsx";
import "./SequenceTest.css";

export default function SequenceTest({ test }) {
  const { completeTest } = useGame();
  const [pressed, setPressed] = useState([]);

  /** Checks each press against the target sequence. */
  function handlePress(symbol, event) {
    event.stopPropagation();
    const next = [...pressed, symbol];
    const expected = test.sequence[pressed.length];

    if (symbol !== expected) {
      completeTest(false); // wrong press: test failed
      return;
    }
    if (next.length === test.sequence.length) {
      completeTest(true); // whole sequence correct: test passed
      return;
    }
    setPressed(next);
  }

  return (
    <div className="sequence-test fade-in" onClick={(e) => e.stopPropagation()}>
      <p className="sequence-target">
        {test.sequence.map((s, i) => (
          <span key={i} className={i < pressed.length ? "done" : ""}>
            {s}
          </span>
        ))}
      </p>
      <div className="sequence-options">
        {test.options.map((symbol) => (
          <button key={symbol} className="sequence-button" onClick={(e) => handlePress(symbol, e)}>
            {symbol}
          </button>
        ))}
      </div>
    </div>
  );
}
