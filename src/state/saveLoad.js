// ============================================================
// SAVE / LOAD
// Saves progress in your browser (localStorage), so it survives
// closing the tab or stopping the localhost server.
// Only the full reset button erases it.
// ============================================================

const SAVE_KEY = "jttw-progress-v1";

/** Saves the game. Called after every scene change and choice. */
export function saveProgress(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Saving can fail in private browsing; the game still works.
  }
}

/** Loads saved progress, or returns null if there's none. */
export function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Deletes saved progress. Used only by the full reset. */
export function clearProgress() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}
