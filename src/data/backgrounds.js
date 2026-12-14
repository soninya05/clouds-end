// ============================================================
// BACKGROUNDS + COLOR PALETTES
// Colors come from COLOR_GUIDE.jpg.
//
// `environments` holds each place's two gradients:
//   story – the Story screen background (top → bottom)
//   card  – the title card background (left → right)
// "death" and "subversive" exist only on title cards.
//
// `backgrounds` maps each scene background name (used in
// scenes.js) to an environment. RIGHT NOW the Story screen shows
// the environment's gradient. LATER: set USE_RIVE to true once
// public/assets/rive/background.riv exists; each background name
// then switches the Rive file to the state numbered `riveIndex`.
// ============================================================

// Flip this to true once background.riv is in public/assets/rive/
export const USE_RIVE = false;

// Names inside your Rive file (must match exactly)
export const RIVE_BACKGROUND = {
  file: "/assets/rive/background.riv",
  stateMachine: "BackgroundMachine", // the state machine's name in Rive
  input: "bgIndex", // a Number input; each background below sets it
};

// Turns a list of colors into an evenly spaced CSS gradient
function gradient(direction, colors) {
  const stops = colors.map((c, i) => `${c} ${Math.round((i / (colors.length - 1)) * 100)}%`);
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

export const environments = {
  flower_fruit_mountain: {
    story: ["#c1d0ed", "#c7c6e6", "#ccbbdf", "#d3b0da", "#d8a4d2", "#de9acb", "#e490c4", "#da95a7", "#c6a678", "#b3b64a", "#8e923b"],
    card: ["#87873f", "#b0b942", "#c5a773", "#d997a3", "#e390c5", "#de9bcb", "#d9a5d3", "#d2b2db", "#ccbce0", "#c7c6e6", "#bfd2f0"],
  },
  heaven: {
    story: ["#8b4e3b", "#df6f61", "#f98595", "#e79295", "#d9a099", "#c8ad9c", "#bab79e", "#bbb79e", "#bbb79e", "#bbb79e", "#bbb6a0"],
    card: ["#794b31", "#d66b5a", "#f8848f", "#ea9195", "#d9a099", "#c8ad9c", "#b9b79e", "#bbb79e", "#bbb79e", "#bbb79e", "#bcb69c"],
  },
  east_sea: {
    story: ["#a4b89b", "#849493", "#64708a", "#5d5f74", "#554e5e", "#4e3e4b", "#472d36", "#472d36", "#472d36", "#472d36", "#472d36"],
    card: ["#a8be98", "#889993", "#68748a", "#5b6074", "#564f61", "#4e3e4b", "#472d36", "#472d36", "#472d36", "#472d36", "#482d36"],
  },
  death: {
    card: ["#957fa3", "#9e5a61", "#914142", "#792f30", "#622c2c", "#4e2827", "#362420", "#231f1c", "#231f1c", "#231f1c", "#231f1c"],
  },
  subversive: {
    card: ["#2b4158", "#334d5c", "#416468", "#4e7b74", "#668f7d", "#86a284", "#a6b58c", "#c4c694", "#c4c694", "#c4c694", "#c4c599"],
  },
};

/** The Story screen gradient for an environment (top → bottom). */
export function storyGradient(env) {
  return gradient("180deg", environments[env].story);
}

/** The title card gradient (left → right), or reversed for the card's back. */
export function cardGradient(env, reversed = false) {
  const colors = environments[env].card;
  return gradient("90deg", reversed ? [...colors].reverse() : colors);
}

/** The rightmost card color: used for the rings drawn on that card. */
export function cardRingColor(env) {
  const colors = environments[env].card;
  return colors[colors.length - 1];
}

// ------------------------------------------------------------
// RING ART (from the background-art folder)
// Each setting has one central ring illustration, plus "detail"
// illustrations that sit on top of it depending on the scene.
// All are drawn on the same canvas, so they line up when stacked.
// Settings without art yet keep the plain placeholder ring.
// ------------------------------------------------------------
export const ringArt = {
  flower_fruit_mountain: {
    ring: "/assets/backgrounds/flower_fruit_mountain/ring.webp",
    details: {
      monkeys: "/assets/backgrounds/flower_fruit_mountain/detail-monkeys.webp",
      waterfall: "/assets/backgrounds/flower_fruit_mountain/detail-waterfall.webp",
    },
  },
  heaven: {
    ring: "/assets/backgrounds/heaven/ring.webp",
    details: {
      court: "/assets/backgrounds/heaven/detail-court.webp",
      "stables-beforefreeing": "/assets/backgrounds/heaven/detail-stables-beforefreeing.webp",
      "stables-afterfreeing": "/assets/backgrounds/heaven/detail-stables-afterfreeing.webp",
      peachgarden: "/assets/backgrounds/heaven/detail-peachgarden.webp",
      furnace: "/assets/backgrounds/heaven/detail-furnace.webp",
      palm: "/assets/backgrounds/heaven/detail-palm.webp",
    },
  },
  east_sea: {
    ring: "/assets/backgrounds/east_sea/ring.webp",
    details: {
      palace: "/assets/backgrounds/east_sea/detail-palace.webp",
      compliantrod: "/assets/backgrounds/east_sea/detail-compliantrod.webp",
    },
  },
};

/** The ring art for a scene background: { ring, detail } or null.
 *  `detailOverride` swaps in another detail of the same setting
 *  (set by the story mid-scene, e.g. after freeing the horses). */
export function getRingArt(backgroundName, detailOverride = null) {
  const bg = backgrounds[backgroundName];
  const art = bg && ringArt[bg.environment];
  if (!art) return null;
  const detail = detailOverride ?? bg.detail;
  return { ring: art.ring, detail: detail ? art.details[detail] : null };
}

// Scene background names → environment (+ Rive state number).
// `detail` picks which detail illustration sits on the ring.
export const backgrounds = {
  earth_trees: { environment: "flower_fruit_mountain", detail: "waterfall", riveIndex: 0 },
  earth_monkeys: { environment: "flower_fruit_mountain", detail: "monkeys", riveIndex: 1 },
  sea_palace: { environment: "east_sea", detail: "palace", riveIndex: 2 },
  heaven_court: { environment: "heaven", detail: "court", riveIndex: 3 },
  heaven_stables: { environment: "heaven", detail: "stables-beforefreeing", riveIndex: 4 },
  heaven_peachgarden: { environment: "heaven", detail: "peachgarden", riveIndex: 5 },
  heaven_furnace: { environment: "heaven", detail: "furnace", riveIndex: 6 },
  heaven_palm: { environment: "heaven", detail: "palm", riveIndex: 7 },
};

// Each background's placeholder gradient, built from its environment
for (const bg of Object.values(backgrounds)) {
  bg.gradient = storyGradient(bg.environment);
}
