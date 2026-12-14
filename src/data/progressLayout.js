// ============================================================
// PROGRESS LAYOUT
// Where things sit on the Progress screen's tree. Edit these
// numbers to reshape the tree; the lines between nodes are drawn
// automatically from the choices in scenes.js.
//
// HORIZONTAL: each chapter is a column. A chapter's width is split
// evenly between its scenes, and each node sits in the middle of
// its slice. (A 3-scene chapter: nodes at 1/6, 3/6 and 5/6.)
//
// VERTICAL: `sceneY` places each scene node, from 0 (top of the
// tree) to 1 (bottom). Endings always sit on evenly spaced rows,
// in the order of `endingRows` (top to bottom).
// ============================================================

export const sceneY = {
  birth: 0.5,
  immortality: 0.5,
  weapon: 0.5,
  message: 0.84,
  first_court: 0.84,
  stables: 0.72,
  equal: 0.6,
  emptyrole: 0.5,
  maybepeach: 0.5,
  banquet: 0.5,
  furnace: 0.5,
  escape: 0.4375,
  palm: 0.4375, // level with the banished row, so that branch runs straight
};

// Top to bottom. Ordered so branches don't cross the main path.
export const endingRows = [
  "ending1_flowerking", // branches up from 2-1
  "ending5_peachwatch", // up from 5-1
  "ending7_subversive", // up from 6-2
  "ending8_banished", // straight across from 6-2
  "ending6_immortalized", // down from 6-1 (the furnace)
  "ending4_greatsage", // down from 4-2
  "ending3_martyr", // down from 4-1
  "ending2_horsewatcher", // down from 3-1
];

// The canvas the tree is drawn on (it scales to fit the window)
export const CANVAS = {
  width: 1400,
  height: 760,
  treeLeft: 120, // left edge of chapter 1
  treeRight: 1040, // where the [TITLES] column begins
  titlesRight: 1330,
  headerY: 70, // chapter number line
  treeTop: 200,
  treeBottom: 700,
};
