// ============================================================
// DEV TOOLS (testing shortcuts — localhost only)
//
// Jump to any scene by adding it to the address:
//   http://localhost:5173/?scene=palm
//
// Set values at the same time:
//   http://localhost:5173/?scene=equal&skilled=true
//   http://localhost:5173/?scene=equal&skilled=false
//
// Erase all saved progress:
//   http://localhost:5173/?reset=1
//
// Test jumps are NOT saved, so they never mark scenes visited or
// unlock endings. Reload without "?..." to return to your real save.
// ============================================================

import { scenes } from "../data/scenes.js";
import { isEnding } from "../data/endings.js";
import { INITIAL_FLAGS } from "./conditions.js";
import { startNewGame, reachEnding, saveChapterSnapshot, goToScene } from "./gameLogic.js";
import { clearProgress } from "./saveLoad.js";
import { chapters } from "../data/chapters.js";

// True for scenes (and endings) that come after Wukong takes the staff
function hasPassedWeaponScene(target) {
  const order = chapters.flatMap((c) => c.scenes);
  const i = order.indexOf(target);
  if (i >= 0) return i > order.indexOf("weapon");
  return !["ending1_flowerking"].includes(target); // endings: all but refusing the staff
}

/**
 * Reads the address bar. Returns { state, isTestJump } if a
 * shortcut was used, or null if not.
 */
export function readDevShortcut() {
  if (!import.meta.env.DEV) return null; // only while running on localhost
  const params = new URLSearchParams(window.location.search);

  if (params.has("reset")) {
    clearProgress();
    return { state: startNewGame(), isTestJump: false };
  }

  const target = params.get("scene");
  if (!target) return null;

  // Any other ?name=true/false values become flags
  const flags = { ...INITIAL_FLAGS };
  for (const [key, value] of params) {
    if (key !== "scene") flags[key] = value === "true";
  }

  // Jumping past Scene 2-1: Wukong already has his staff (unless ?staff=false)
  if (!params.has("staff") && hasPassedWeaponScene(target)) flags.staff = true;

  const base = { ...startNewGame(), screen: "story", flags }; // skip the landing page

  if (isEnding(target)) {
    return { state: reachEnding(base, target), isTestJump: true };
  }
  if (!scenes[target]) {
    console.warn(`?scene=${target}: no scene with that id in scenes.js`);
    return null;
  }
  // Enter the scene from its first moment (counted as visited, so the
  // Progress screen can restart from it during this test session)
  const jumped = target === base.sceneId ? base : goToScene(base, target);
  return { state: saveChapterSnapshot(jumped, target), isTestJump: true };
}
