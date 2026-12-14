// ============================================================
// CHARACTERS SCREEN
// An overlay on top of the Story screen for browsing characters.
//
//   Left   – legend explaining how to read a ring
//   Center – red reference rings (fixed), and the character's art
//            with their status ring behind it
//   Arrows – previous / next character (keyboard ← → work too)
//   Right  – name, background and ability
//   Bottom – one tab per character; the current one is red
//
// Characters stay LOCKED until their "new character" moment plays
// in the story (scenes.js → { type: "unlock" }).
// ============================================================

import { useEffect, useState } from "react";
import { useGame } from "../state/GameContext.jsx";
import { getMetCharacters } from "../state/gameLogic.js";
import { characters, characterOrder } from "../data/characters.js";
import RingLegend from "../components/RingLegend.jsx";
import RingBackdrop from "../components/RingBackdrop.jsx";
import CharacterFigure from "../components/CharacterFigure.jsx";
import "./CharactersScreen.css";

export default function CharactersScreen() {
  const { state, setScreen } = useGame();
  const met = getMetCharacters(state);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("next"); // which way the slide animates

  const id = characterOrder[index];
  const character = characters[id];
  const unlocked = met.has(id);
  const isFirst = index === 0;
  const isLast = index === characterOrder.length - 1;

  /** Moves to another character by position. */
  function goTo(newIndex) {
    if (newIndex < 0 || newIndex >= characterOrder.length || newIndex === index) return;
    setDirection(newIndex > index ? "next" : "prev");
    setIndex(newIndex);
  }

  // Keyboard: ← → to browse, Escape to return to the story
  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") goTo(index - 1);
      if (e.key === "ArrowRight") goTo(index + 1);
      if (e.key === "Escape") setScreen("story");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="characters-overlay fade-in" onClick={(e) => e.stopPropagation()}>

      <div className="characters-legend">
        <RingLegend />
      </div>

      {/* Center: fixed red rings + the current character */}
      <div className="characters-stage">
        <button className="char-arrow char-arrow--prev" onClick={() => goTo(index - 1)} disabled={isFirst} aria-label="Previous character">
          <svg viewBox="0 0 40 200"><polyline points="38,0 2,100 38,200" /></svg>
        </button>

        <div className="char-ring-area">
          <svg className="char-ring-svg" viewBox="-20 -20 1040 1040">
            <RingBackdrop />
            {/* the character's art with their own ring behind it */}
            {unlocked && (
              <g key={id} className={`char-slide char-slide--${direction}`}>
                <CharacterFigure id={id} asGroup />
              </g>
            )}
          </svg>

          {!unlocked && (
            <div key={id} className={`char-design char-slide char-slide--${direction}`}>
              <p className="char-locked">LOCKED</p>
            </div>
          )}
        </div>

        <button className="char-arrow char-arrow--next" onClick={() => goTo(index + 1)} disabled={isLast} aria-label="Next character">
          <svg viewBox="0 0 40 200"><polyline points="2,0 38,100 2,200" /></svg>
        </button>
      </div>

      {/* Right: name and text */}
      <section key={id} className="char-info fade-in">
        {unlocked ? (
          <>
            <h1 className="char-name">
              {character.name.toUpperCase()}
              {character.epithet && ","}
            </h1>
            {character.epithet && <p className="char-epithet">{character.epithet}</p>}
            <h2 className="char-heading">BACKGROUND</h2>
            <p className="char-text">{character.description}</p>
            <h2 className="char-heading">ABILITY</h2>
            <p className="char-text">{character.ability}</p>
          </>
        ) : (
          <>
            <h1 className="char-name">???</h1>
            <p className="char-text char-text--locked">You have not met this character yet.</p>
          </>
        )}
      </section>

      {/* Bottom: one tab per character */}
      <nav className="char-tabs" aria-label="Characters">
        {characterOrder.map((cid, i) => (
          <button
            key={cid}
            className={`char-tab ${i === index ? "is-current" : ""}`}
            onClick={() => goTo(i)}
            aria-label={met.has(cid) ? characters[cid].name : "Locked character"}
          />
        ))}
      </nav>
    </div>
  );
}
