// ============================================================
// STORY SCREEN
// The main game view (matches Story.jpg):
//   side bar (left): nav, new-character notice, location badge
//   ring + location title (center stage)
//   dialog panel (right) · ending card (when an ending is reached)
//   objects to click + information popups (center, over the ring)
//
// Clicking anywhere reveals the next moment. Clicks are ignored while
// an information popup, objects to click, the test, a decision, or an
// ending card are waiting.
// Any key also advances.
// ============================================================

import { useEffect } from "react";
import { useGame } from "../state/GameContext.jsx";
import { getCurrentMoment, getVisibleCharacters } from "../state/gameLogic.js";
import { scenes } from "../data/scenes.js";
import NavMenu from "../components/NavMenu.jsx";
import RingFrame from "../components/RingFrame.jsx";
import DialogPanel from "../components/DialogPanel.jsx";
import EndingCard from "../components/EndingCard.jsx";
import InteractLayer from "../components/InteractLayer.jsx";
import InfoPopup from "../components/InfoPopup.jsx";
import UnlockBanner from "../components/UnlockBanner.jsx";
import LocationBadge from "../components/LocationBadge.jsx";
import { getRingArt } from "../data/backgrounds.js";
import "./StoryScreen.css";

export default function StoryScreen() {
  const { state, advanceLine } = useGame();
  const isActive = state.screen === "story"; // false while Progress is open on top
  const scene = scenes[state.sceneId];

  // Keyboard: any key advances, like a visual novel
  // (except Tab, so the buttons can still be reached by keyboard,
  // and keys held with Cmd/Ctrl/Alt, so browser shortcuts still work)
  useEffect(() => {
    function onKey(e) {
      if (!isActive || e.repeat) return;
      if (e.metaKey || e.ctrlKey || e.altKey || ["Tab", "Shift", "Escape"].includes(e.key)) return;
      if (e.key === " " || e.key === "Enter") e.preventDefault();
      advanceLine();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advanceLine, isActive]);

  return (
    <main className="story-screen" onClick={advanceLine}>
      <NavMenu />
      <div className="story-stage">
        {/* characters appear once they've been introduced, and
            hide while objects or the test are in the ring */}
        <RingFrame
          title={scene.locationTitle}
          art={getRingArt(scene.background, state.detail)}
          characterIds={["interact", "test"].includes(getCurrentMoment(state)?.type) ? [] : getVisibleCharacters(state)}
        />
        <InteractLayer />
        <InfoPopup />
      </div>
      <UnlockBanner />
      <LocationBadge background={scene.background} name={scene.locationTitle} />
      <DialogPanel />
      {state.currentEnding && <EndingCard endingId={state.currentEnding} />}
    </main>
  );
}
