// ============================================================
// CHARACTER FIGURE
// A character's art with their status ring behind it. The ring
// always travels with the character: this same piece is used in
// the story's ring and on the Characters screen.
//
// Drawn in a 1000 × 1000 box (the same box as StatusRing), so the
// art and ring keep their sizes relative to each other as in the
// ring-sizing design. Characters without art yet would
// show a colored placeholder card.
//
// Use `asGroup` inside another <svg> (the Characters screen);
// otherwise it draws its own <svg>.
// ============================================================

import { useGame } from "../state/GameContext.jsx";
import { characters, getCharacterRing, getCharacterArt } from "../data/characters.js";
import StatusRing from "./StatusRing.jsx";
import "./CharacterFigure.css";

// Art size in the 1000-unit box (the PNGs are 877 × 1312)
const ART_H = 530;
const ART_W = (ART_H * 877) / 1312;

export default function CharacterFigure({ id, asGroup = false, showRing = true, className = "" }) {
  const { state } = useGame();
  const character = characters[id];
  const ring = getCharacterRing(id, state);
  const art = getCharacterArt(id, state); // Wukong: with or without his staff
  if (!character) return null;

  const x = 500 - ART_W / 2;
  const y = 500 - ART_H / 2;

  const content = (
    <g className={`character-figure ${className}`}>
      {showRing && ring && (
        <g className="character-figure-ring">
          <StatusRing ring={ring} />
        </g>
      )}
      {art ? (
        <image href={art} x={x} y={y} width={ART_W} height={ART_H} />
      ) : (
        <g className="character-figure-placeholder">
          <rect x={x} y={y} width={ART_W} height={ART_H} rx={ART_W / 2.2} ry={ART_W / 3} fill={character.placeholderColor} />
          <text x="500" y="510">[character art]</text>
        </g>
      )}
    </g>
  );

  if (asGroup) return content;
  return (
    <svg className="character-figure-svg" viewBox="0 0 1000 1000" aria-label={character.name} role="img">
      {content}
    </svg>
  );
}
