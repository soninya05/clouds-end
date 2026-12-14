// ============================================================
// LANDING SCREEN — "Cloud's End"
// The title page a new game starts on (and where "reset all
// progress" brings the player back to).
//
// Layers, back to front:
//   1. dark green page
//   2. the Heaven court detail art, zoomed in and darkened so it
//      reads as faint line work
//   3. three thin red rings (like the character rings), with a
//      "?" in the middle one
//   4. the CLOUD'S END title art across the top, the subtitle and
//      the "press any key" hint
//
// Click anywhere (or press any key): the rings swell outwards and
// the "?" fades, then the first scene begins.
// ============================================================

import { useEffect, useRef, useState } from "react";
import { useGame } from "../state/GameContext.jsx";
import "./LandingScreen.css";

const TITLE_SRC = "/assets/ui/cloudsend-type.png";
const BACKDROP_SRC = "/assets/backgrounds/heaven/detail-court.webp";
const LEAVE_MS = 1100; // how long the rings take to swell before the game starts

export default function LandingScreen() {
  const { setScreen } = useGame();
  const [leaving, setLeaving] = useState(false);
  const started = useRef(false);

  /** Plays the exit animation, then opens the first scene. */
  function start() {
    if (started.current) return;
    started.current = true;
    setLeaving(true);
    setTimeout(() => setScreen("story"), LEAVE_MS);
  }

  // Any key starts the game too
  useEffect(() => {
    window.addEventListener("keydown", start);
    return () => window.removeEventListener("keydown", start);
  });

  return (
    <main className={`landing ${leaving ? "is-leaving" : ""}`} onClick={start}>
      <img className="landing-backdrop" src={BACKDROP_SRC} alt="" aria-hidden="true" />

      {/* three rings, centred on the screen */}
      <svg className="landing-rings" viewBox="-100 -100 200 200" aria-hidden="true">
        <circle className="landing-ring landing-ring--1" r="37" />
        <circle className="landing-ring landing-ring--2" r="66" />
        <circle className="landing-ring landing-ring--3" r="99" />
      </svg>
      <span className="landing-question" aria-hidden="true">?</span>

      <h1 className="landing-title">
        <img src={TITLE_SRC} alt="Cloud's End" />
      </h1>

      <div className="landing-bottom">
        <p className="landing-subtitle">
          a new tale of
          <br />
          the Monkey King
        </p>
        <p className="landing-hint">[PRESS ANY KEY TO START GAME]</p>
      </div>
    </main>
  );
}
