// ============================================================
// GAME CONTEXT
// Holds the player's progress and shares it with every screen.
// Any component can call useGame() to read the state or to
// trigger actions like advancing a line or making a choice.
// ============================================================

import { createContext, useContext, useEffect, useRef, useState } from "react";
import * as logic from "./gameLogic.js";
import { loadProgress, saveProgress, clearProgress } from "./saveLoad.js";
import { readDevShortcut } from "./devTools.js";

const GameContext = createContext(null);

// Decide how the game starts: a test shortcut, a saved game, or new
function getStartingState() {
  const shortcut = readDevShortcut();
  if (shortcut) return shortcut;
  const saved = logic.migrateSave(loadProgress());
  return { state: saved ?? logic.startNewGame(), isTestJump: false };
}

export function GameProvider({ children }) {
  const start = useRef(getStartingState()).current;
  const [state, setState] = useState(start.state);
  const isTestJump = start.isTestJump;

  // Save after every change (but never during a test jump)
  useEffect(() => {
    if (!isTestJump) saveProgress(state);
  }, [state, isTestJump]);

  // Actions any screen can call
  const actions = {
    advanceLine: () => setState((s) => logic.advanceLine(s)),
    makeChoice: (choice) => setState((s) => logic.makeChoice(s, choice)),
    completeTest: (passed) => setState((s) => logic.completeTest(s, passed)),
    interact: (objectIndex) => setState((s) => logic.interact(s, objectIndex)),
    closeInformation: () => setState((s) => logic.closeInformation(s)),
    setWukongRing: (ring) => setState((s) => logic.setWukongRing(s, ring)),
    goToScene: (id) => setState((s) => logic.goToScene(s, id)),
    restartFromScene: (id) => setState((s) => logic.restartFromScene(s, id)),
    setScreen: (screen) => setState((s) => logic.setScreen(s, screen)),
    resetAllProgress: () => {
      clearProgress();
      setState(logic.resetAllProgress());
    },
  };

  const value = {
    state,
    status: logic.getSceneStatus(state),
    isTestJump,
    ...actions,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

/** Use inside any component: const { state, advanceLine } = useGame(); */
export function useGame() {
  return useContext(GameContext);
}
