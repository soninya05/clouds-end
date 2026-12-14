// ============================================================
// APP
// Shows the landing page, or one of the three game screens,
// based on state.screen.
// Progress and Characters are overlays drawn on top of the Story screen.
// The background stays mounted behind every screen.
// ============================================================

import { useGame } from "./state/GameContext.jsx";
import { scenes } from "./data/scenes.js";
import Background from "./components/Background.jsx";
import StoryScreen from "./screens/StoryScreen.jsx";
import ProgressScreen from "./screens/ProgressScreen.jsx";
import CharactersScreen from "./screens/CharactersScreen.jsx";
import LandingScreen from "./screens/LandingScreen.jsx";

export default function App() {
  const { state, isTestJump } = useGame();
  const scene = scenes[state.sceneId];

  // New game (or after "reset all progress"): the title page only
  if (state.screen === "landing") return <LandingScreen />;

  return (
    <>
      {/* The stage's shape (from the UI mockups): a wide band plus a taller
          rounded rectangle. The background and ring art are cut to it. */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <clipPath id="stage-shape" clipPathUnits="objectBoundingBox">
            <rect x="0" y="0.082" width="1" height="0.83" />
            <rect x="0.075" y="0.018" width="0.85" height="0.958" rx="0.064" ry="0.085" />
          </clipPath>
        </defs>
      </svg>
      <Background name={scene.background} />
      {/* The Story screen always stays underneath the overlays */}
      <StoryScreen />
      {state.screen === "progress" && <ProgressScreen />}
      {state.screen === "characters" && <CharactersScreen />}
      {isTestJump && <div className="test-badge">TEST JUMP · not saved</div>}
    </>
  );
}
