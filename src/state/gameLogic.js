// ============================================================
// GAME LOGIC
// The rules of the game. Each function takes the current game
// state and returns a NEW state — it never changes the old one.
// GameContext.jsx calls these when the player does something.
//
// A scene is a list of `moments` (see scenes.js). Each click
// reveals the next moment. Some moments wait for the player first:
// an information popup to close, an object to click, the test,
// or a decision.
//
// The game state looks like this:
// {
//   screen:         "landing" | "story" | "progress" | "characters"
//                   (a new game starts on the landing page)
//   sceneId:        the current scene, e.g. "weapon"
//   momentIndex:    which moment of the scene is showing
//   log:            everything shown in the right panel this scene
//   waiting:        null, or what the current moment waits for:
//                   "information" | "interact" | "test" | "decision"
//   clicked:        objects clicked in the current interact moment
//   pendingEnding:  an ending to show on the next click, or null
//   newUnlocks:     characters just unlocked (for the banner)
//   detail:         a ring detail swapped in mid-scene, or null for
//                   the scene background's usual detail
//   flags:          values set by choices, e.g. { skilled: true }
//   wukongRing:     Wukong's current status ring, or null for his
//                   starting ring in characters.js
//   currentEnding:  the ending being shown, or null
//   visitedScenes, pathsTaken, endingsReached, metCharacters,
//   snapshots:      progress kept across playthroughs
// }
// ============================================================

import { scenes, FIRST_SCENE } from "../data/scenes.js";
import { isEnding } from "../data/endings.js";
import { isChapterStart } from "../data/chapters.js";
import { INITIAL_FLAGS, checkCondition } from "./conditions.js";

/** Begins a brand-new game with nothing remembered. */
export function startNewGame() {
  const fresh = {
    screen: "landing", // the Cloud's End title page; a click starts the story
    sceneId: FIRST_SCENE,
    flags: { ...INITIAL_FLAGS },
    wukongRing: null,
    currentEnding: null,
    visitedScenes: [],
    pathsTaken: [],
    endingsReached: [],
    metCharacters: [],
    snapshots: {},
  };
  return saveChapterSnapshot(markVisited(enterScene(fresh, FIRST_SCENE), FIRST_SCENE), FIRST_SCENE);
}

/** The moment currently showing. */
export function getCurrentMoment(state) {
  return scenes[state.sceneId]?.moments[state.momentIndex];
}

/** What the screen should show right now:
 *  "ending" | "information" | "interact" | "test" | "decision" | "continue" */
export function getSceneStatus(state) {
  if (state.currentEnding) return "ending";
  return state.waiting ?? "continue";
}

/** A click on the story: reveals the next moment, or moves on.
 *  Does nothing while a popup, object, test or decision is waiting. */
export function advanceLine(state) {
  if (state.currentEnding || state.waiting) return state;
  if (state.pendingEnding) return moveTo(state, state.pendingEnding);
  const scene = scenes[state.sceneId];
  if (state.momentIndex < scene.moments.length - 1) {
    return enterMoment(state, state.momentIndex + 1);
  }
  return scene.next ? moveTo(state, scene.next) : state;
}

/** Closes an information popup. */
export function closeInformation(state) {
  if (state.waiting !== "information") return state;
  return { ...state, waiting: null };
}

/** Clicks an object in an interact moment (by its position). */
export function interact(state, objectIndex) {
  const moment = getCurrentMoment(state);
  if (moment?.type !== "interact" || state.clicked.includes(objectIndex)) return state;
  if (moment.mode === "pick" && state.clicked.length > 0) return state;
  const obj = moment.objects[objectIndex];
  const detail = obj.detail ?? state.detail; // an object can change the ring's detail
  // Show the object's results, or the object's own text if it has none
  const shown = obj.result?.length
    ? obj.result
    : [obj.speaker ? { type: "dialogue", speaker: obj.speaker, text: obj.label } : { type: "action", text: obj.label }];
  return {
    ...state,
    clicked: [...state.clicked, objectIndex],
    detail,
    waiting: null, // one click is enough to continue
    ...addLines(state, shown),
  };
}

/** Records the result of the transformation test (Scene 1-2). */
export function completeTest(state, passed) {
  const moment = getCurrentMoment(state);
  if (moment?.type !== "test") return state;
  return {
    ...state,
    waiting: null,
    flags: { ...state.flags, skilled: passed },
    ...addLines(state, passed ? moment.pass : moment.fail),
  };
}

/** Records a decision: shows the choice and its result lines. A choice
 *  with `to` ends the game on the next click; others carry on. */
export function makeChoice(state, choice) {
  const flags = choice.sets ? { ...state.flags, ...choice.sets } : state.flags;
  const next = {
    ...state,
    flags,
    waiting: null,
    pendingEnding: choice.to ?? null,
    ...addLines(state, [{ type: "choice", text: choice.text }, ...(choice.result ?? [])]),
  };
  return next;
}

/** Goes to a scene (or ending) by id. */
export function goToScene(state, sceneId) {
  return moveTo(state, sceneId);
}

/** Shows an ending and adds it to the player's collection. */
export function reachEnding(state, endingId) {
  return {
    ...state,
    currentEnding: endingId,
    pendingEnding: null,
    endingsReached: addOnce(state.endingsReached, endingId),
  };
}

/** Remembers the values at a chapter's first scene, so the player can
 *  come back to it later. The most recent visit is kept. */
export function saveChapterSnapshot(state, sceneId) {
  if (!isChapterStart(sceneId)) return state;
  return {
    ...state,
    snapshots: { ...state.snapshots, [sceneId]: { flags: { ...state.flags }, wukongRing: state.wukongRing ?? null } },
  };
}

/** Returns to a restartable scene the player has visited, restoring
 *  values to how they were then. Endings, paths and characters stay. */
export function restartFromScene(state, sceneId) {
  const snapshot = state.snapshots[sceneId];
  if (!snapshot) return state; // not visited yet: can't return
  return enterScene(
    { ...state, screen: "story", flags: { ...snapshot.flags }, wukongRing: snapshot.wukongRing ?? null, currentEnding: null },
    sceneId
  );
}

/** Erases everything, including endings and visited paths. */
export function resetAllProgress() {
  return startNewGame();
}

/** Changes Wukong's status ring, e.g. when he gains a title.
 *  `ring` is { rank, longevity, power } (0–1 each), or null to go
 *  back to his starting ring. Every ring of his updates at once. */
export function setWukongRing(state, ring) {
  return { ...state, wukongRing: ring };
}

/** Switches between the Story, Progress and Characters screens. */
export function setScreen(state, screen) {
  return { ...state, screen };
}

/** Brings a save from an older version of the game up to date:
 *  restarts its current scene with the new script, and unlocks the
 *  characters of every scene it had visited. */
export function migrateSave(saved) {
  if (!saved || Array.isArray(saved.log)) return saved;
  const sceneId = scenes[saved.sceneId] ? saved.sceneId : FIRST_SCENE;
  const met = new Set(saved.metCharacters ?? []);
  (saved.visitedScenes ?? []).forEach((id) => scenes[id]?.characters?.forEach((c) => met.add(c)));
  // Saves from before the staff flag existed: give it if they got past Scene 2-1
  const flags = { ...saved.flags };
  if (flags.staff === undefined) flags.staff = (saved.visitedScenes ?? []).includes("message");
  return enterScene({ ...saved, flags, metCharacters: [...met], screen: "story", currentEnding: null }, sceneId);
}

/** Every character the player has met (unlocked by the
 *  "new character" moments). Used by the Characters screen. */
export function getMetCharacters(state) {
  return new Set(state.metCharacters ?? []);
}

/** Every scene or ending a scene can lead to (for the Progress tree). */
export function getSceneExits(scene) {
  const exits = [];
  if (scene.next) exits.push(scene.next);
  for (const m of scene.moments) {
    if (m.type === "decision") m.choices.forEach((c) => c.to && exits.push(c.to));
    if (m.type === "branch") {
      if (m.ifTrueTo) exits.push(m.ifTrueTo);
      if (m.ifFalseTo) exits.push(m.ifFalseTo);
    }
  }
  return [...new Set(exits)];
}

// ------------------------------------------------------------
// Helpers used by the functions above
// ------------------------------------------------------------

// Starts a scene from its first moment, with an empty panel
function enterScene(state, sceneId) {
  return enterMoment(
    {
      ...state,
      sceneId,
      log: [],
      currentEnding: null,
      pendingEnding: null,
      waiting: null,
      clicked: [],
      detail: null,
    },
    0
  );
}

// Reveals one moment
function enterMoment(state, index) {
  const moment = scenes[state.sceneId].moments[index];
  const base = {
    ...state,
    momentIndex: index,
    clicked: [],
    newUnlocks: [],
    waiting: null,
    detail: moment?.detail ?? state.detail ?? null, // a moment can change the ring's detail
  };
  if (!moment) return base;
  switch (moment.type) {
    case "lines":
      return { ...base, ...addLines(base, moment.lines) };
    case "information":
      return { ...base, waiting: "information" };
    case "interact":
      return { ...base, waiting: "interact" };
    case "test":
      return { ...base, waiting: "test" };
    case "decision":
      return { ...base, waiting: "decision" };
    case "branch": {
      const ok = checkCondition(moment.flag, base.flags);
      const shown = ok ? moment.ifTrue : moment.ifFalse;
      const ending = ok ? moment.ifTrueTo : moment.ifFalseTo;
      return { ...base, pendingEnding: ending ?? null, ...addLines(base, shown) };
    }
    default:
      return base;
  }
}

// Adds lines to the panel. "unlock" lines don't show in the panel:
// they unlock a character and trigger the banner instead.
function addLines(state, lines = []) {
  const shown = lines.filter((l) => l.type !== "unlock");
  const unlocked = lines.filter((l) => l.type === "unlock" && l.character).map((l) => l.character);
  return {
    log: [...(state.log ?? []), ...shown.map((l, i) => ({ ...l, key: `${state.momentIndex}-${(state.log ?? []).length + i}` }))],
    metCharacters: unlocked.reduce(addOnce, state.metCharacters ?? []),
    newUnlocks: unlocked.length ? unlocked : state.newUnlocks ?? [],
  };
}

// Moves to a scene or ending, recording the path taken
function moveTo(state, targetId) {
  const withPath = {
    ...state,
    pathsTaken: addOnce(state.pathsTaken, `${state.sceneId}>${targetId}`),
  };
  if (isEnding(targetId)) return reachEnding(withPath, targetId);
  if (!scenes[targetId]) {
    console.warn(`Scene "${targetId}" doesn't exist in scenes.js`);
    return state;
  }
  const next = enterScene(withPath, targetId);
  return saveChapterSnapshot(markVisited(next, targetId), targetId);
}

function markVisited(state, sceneId) {
  return { ...state, visitedScenes: addOnce(state.visitedScenes, sceneId) };
}

function addOnce(list, item) {
  return list.includes(item) ? list : [...list, item];
}

// ------------------------------------------------------------
// WHO IS VISIBLE IN THE RING
// A scene's characters only appear once the player has been
// introduced to them ("new character unlocked"), whether that
// happened earlier in this scene or in a previous one.
// Wukong (the player) is always there.
// ------------------------------------------------------------

/** The character ids to draw in the ring right now. */
export function getVisibleCharacters(state) {
  const ids = scenes[state.sceneId]?.characters ?? [];
  const met = getMetCharacters(state);
  return ids.filter((id) => id === "wukong" || met.has(id));
}
