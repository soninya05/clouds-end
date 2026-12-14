// ============================================================
// CHAPTERS
// The 6 chapters in order, and which scenes belong to each.
// Scene ids must match the ids in scenes.js exactly.
// ============================================================

export const chapters = [
  { number: 1, title: "Cosmic Birth", scenes: ["birth", "immortality"] },
  { number: 2, title: "The East Sea", scenes: ["weapon", "message"] },
  { number: 3, title: "Heavenly Horses", scenes: ["first_court", "stables"] },
  { number: 4, title: "The Offer", scenes: ["equal", "emptyrole", "maybepeach"] },
  { number: 5, title: "The Grand Feast", scenes: ["banquet", "furnace"] },
  { number: 6, title: "The Wager", scenes: ["escape", "palm"] },
];

/**
 * isChapterStart("weapon") → true
 * The first scene of each chapter is a restart point: the Progress
 * screen can send players back to it once they've visited it.
 */
export function isChapterStart(sceneId) {
  return chapters.some((chapter) => chapter.scenes[0] === sceneId);
}
