// ============================================================
// DIALOG LINE
// One line in the right panel. Fades in when it appears.
//   narration – centered
//   dialogue  – speaker in [BRACKETS] above, then the quote.
//               Other characters are left-aligned; your own lines
//               ([YOU]) are right-aligned.
//   action    – something you did by clicking an object
//   choice    – the decision you made: ◆ in red
// ============================================================

import "./DialogLine.css";

export default function DialogLine({ line }) {
  if (line.type === "dialogue") {
    const isYou = line.speaker.trim().toLowerCase() === "you";
    return (
      <div className={`dialog-line dialog-line--speech ${isYou ? "is-you" : ""} line-in`}>
        <span className="dialog-speaker">[{line.speaker.toUpperCase()}]</span>
        <p>“{line.text}”</p>
      </div>
    );
  }
  if (line.type === "choice") {
    return (
      <p className="dialog-line dialog-line--choice line-in">
        <span className="choice-diamond" aria-hidden="true" />
        {line.text.toUpperCase()}
      </p>
    );
  }
  if (line.type === "action") {
    return <p className="dialog-line dialog-line--action line-in">{line.text}</p>;
  }
  return <p className="dialog-line dialog-line--narration line-in">{line.text}</p>;
}
