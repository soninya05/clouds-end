// ============================================================
// CHOICE BUTTONS (major decisions)
// Dark rectangles with a red outline and small diamond notches
// top and bottom. On hover the button turns white with red text,
// side notches appear, and a red circle opens up behind it.
// ============================================================

import { useGame } from "../state/GameContext.jsx";
import "./ChoiceButtons.css";

export default function ChoiceButtons({ choices }) {
  const { makeChoice } = useGame();

  /** Reports which choice was picked. */
  function handleChoice(choice, event) {
    event.stopPropagation(); // don't also count as a "click to advance"
    makeChoice(choice);
  }

  return (
    <div className="choice-buttons">
      {choices.map((choice, i) => (
        <button
          key={choice.text}
          className="choice-button"
          style={{ animationDelay: `${0.12 * i}s` }}
          onClick={(e) => handleChoice(choice, e)}
        >
          <span className="choice-circle" aria-hidden="true" />
          <span className="choice-face">
            <span className="choice-notch choice-notch--left" aria-hidden="true" />
            <span className="choice-notch choice-notch--right" aria-hidden="true" />
            <span className="choice-text">{choice.text.toUpperCase()}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
