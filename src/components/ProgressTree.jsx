// ============================================================
// PROGRESS TREE
// Draws the chapter columns, every scene node, every branch,
// and the [TITLES] column on the Progress screen.
//
//   White solid line + white node = a path you have taken
//   Pink dotted line + pink dot   = a path you haven't taken yet
//   White box, red title          = an ending you've unlocked
//   ◆ LOCKED ◆ in red             = an ending you haven't reached
//
// Positions come from src/data/progressLayout.js.
// ============================================================

import { scenes } from "../data/scenes.js";
import { chapters, isChapterStart } from "../data/chapters.js";
import { endings } from "../data/endings.js";
import { sceneY, endingRows, CANVAS } from "../data/progressLayout.js";
import { getSceneExits } from "../state/gameLogic.js";
import "./ProgressTree.css";

const C = CANVAS;
const TREE_H = C.treeBottom - C.treeTop;
const CHAPTER_W = (C.treeRight - C.treeLeft) / chapters.length;
const TITLES_X = (C.treeRight + C.titlesRight) / 2; // center of [TITLES]

// ---------- Layout helpers ----------

/** Works out the x/y of every scene node. */
function getScenePositions() {
  const pos = {};
  chapters.forEach((chapter, ci) => {
    const start = C.treeLeft + ci * CHAPTER_W;
    chapter.scenes.forEach((id, i) => {
      pos[id] = {
        x: start + (CHAPTER_W * (i + 0.5)) / chapter.scenes.length,
        y: C.treeTop + (sceneY[id] ?? 0.5) * TREE_H,
      };
    });
  });
  return pos;
}

/** The y of each ending's row: evenly spaced, top to bottom. */
function getEndingRowY(endingId) {
  const k = endingRows.indexOf(endingId);
  return C.treeTop + ((k + 0.5) / endingRows.length) * TREE_H;
}

/** Every connection in the story, read from scenes.js. */
function getEdges() {
  const edges = [];
  for (const [from, scene] of Object.entries(scenes)) {
    getSceneExits(scene).forEach((to) => edges.push({ from, to }));
  }
  return edges;
}

/** Splits a chapter title into two balanced lines, e.g. "THE EAST / SEA". */
function splitInTwo(text) {
  const words = text.split(" ");
  if (words.length < 2) return [text];
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const longest = Math.max(a.length, b.length);
    // on a tie, prefer the longer first line ("THE EAST / SEA")
    if (!best || longest <= best.longest) best = { lines: [a, b], longest };
  }
  return best.lines;
}

/** Splits a title into lines of about `max` characters. */
function wrapText(text, max) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && (line + " " + word).length > max) {
      lines.push(line);
      line = word;
    } else line = line ? line + " " + word : word;
  }
  if (line) lines.push(line);
  return lines;
}

// ---------- The component ----------

export default function ProgressTree({ state, hoveredId, onHover, onNodeClick }) {
  const pos = getScenePositions();
  const edges = getEdges();
  const taken = (from, to) => state.pathsTaken.includes(`${from}>${to}`);
  const visited = (id) => state.visitedScenes.includes(id);

  // Split edges into the shape each one is drawn with
  const lines = edges.map(({ from, to }) => {
    const a = pos[from];
    const isEndingEdge = to in endings;
    const done = taken(from, to);
    if (!isEndingEdge) {
      return { key: `${from}>${to}`, points: [a, pos[to]], done };
    }
    // Ending branch: diagonal to a dot on the ending's row, then across
    const rowY = getEndingRowY(to);
    const dotX = Math.min(a.x + CHAPTER_W * 0.55, C.treeRight);
    const hasDot = dotX < C.treeRight - 8;
    const dot = { x: dotX, y: rowY };
    return {
      key: `${from}>${to}`,
      points: hasDot ? [a, dot, { x: C.treeRight, y: rowY }] : [a, { x: C.treeRight, y: rowY }],
      dot: hasDot ? dot : null,
      done,
    };
  });

  const toPath = (pts) => pts.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");

  return (
    <svg className="progress-tree" viewBox={`0 0 ${C.width} ${C.height}`} preserveAspectRatio="xMidYMid meet">

      {/* Chapter headings */}
      {chapters.map((chapter, ci) => {
        const cx = C.treeLeft + (ci + 0.5) * CHAPTER_W;
        return (
          <g key={chapter.number} className="tree-header">
            <text x={cx} y={C.headerY} className="tree-chapter-number">
              {chapter.number}
            </text>
            {splitInTwo(chapter.title.toUpperCase()).map((line, i) => (
              <text key={i} x={cx} y={C.headerY + 30 + i * 28} className="tree-chapter-title">
                {line}
              </text>
            ))}
          </g>
        );
      })}
      <text x={TITLES_X} y={C.headerY + 40} className="tree-titles-heading">
        [TITLES]
      </text>

      {/* Divider lines between chapters, and before [TITLES] */}
      {chapters.map((_, ci) =>
        ci === 0 ? null : (
          <line
            key={ci}
            className="tree-divider"
            x1={C.treeLeft + ci * CHAPTER_W}
            x2={C.treeLeft + ci * CHAPTER_W}
            y1={C.treeTop - 40}
            y2={C.treeBottom + 40}
          />
        )
      )}
      <line className="tree-divider" x1={C.treeRight} x2={C.treeRight} y1={C.treeTop - 40} y2={C.treeBottom + 40} />

      {/* Paths not yet taken (dotted pink), drawn underneath */}
      {lines
        .filter((l) => !l.done)
        .map((l) => (
          <path key={l.key} d={toPath(l.points)} className="tree-edge tree-edge--locked" />
        ))}
      {/* Paths taken (solid white) */}
      {lines
        .filter((l) => l.done)
        .map((l) => (
          <path key={l.key} d={toPath(l.points)} className="tree-edge tree-edge--taken" />
        ))}

      {/* Pink dots where untaken ending branches turn */}
      {lines
        .filter((l) => l.dot && !l.done)
        .map((l) => (
          <circle key={l.key} cx={l.dot.x} cy={l.dot.y} r={7} className="tree-node--locked" />
        ))}

      {/* Scene nodes */}
      {Object.entries(pos).map(([id, p]) => {
        const isVisited = visited(id);
        const isStart = id === chapters[0].scenes[0];
        const canRestart = isVisited && isChapterStart(id) && state.snapshots[id];
        return (
          <g
            key={id}
            className={`tree-node ${isVisited ? "is-visited" : ""} ${canRestart ? "is-restartable" : ""}`}
            onMouseEnter={() => isVisited && onHover(id)}
            onMouseLeave={() => onHover(null)}
            onClick={() => canRestart && onNodeClick(id)}
          >
            {/* larger invisible circle makes hovering easier */}
            <circle cx={p.x} cy={p.y} r={18} fill="transparent" />
            {hoveredId === id && <circle cx={p.x} cy={p.y} r={isStart ? 30 : 15} className="tree-hover-ring" />}
            <circle
              cx={p.x}
              cy={p.y}
              r={isStart ? 24 : isVisited ? 8 : 6}
              className={isVisited ? "tree-node--visited" : "tree-node--locked"}
            />
          </g>
        );
      })}

      {/* [TITLES] column: unlocked tags and LOCKED bars, evenly spaced */}
      {endingRows.map((endingId) => {
        const y = getEndingRowY(endingId);
        const unlocked = state.endingsReached.includes(endingId);
        if (!unlocked) {
          // ◆ LOCKED ◆
          const d = (cx) => `M ${cx} ${y - 7} L ${cx + 7} ${y} L ${cx} ${y + 7} L ${cx - 7} ${y} Z`;
          return (
            <g key={endingId} className="tree-locked">
              <path d={d(TITLES_X - 62)} />
              <text x={TITLES_X} y={y + 7} className="tree-locked-text">
                LOCKED
              </text>
              <path d={d(TITLES_X + 62)} />
            </g>
          );
        }
        const lines = wrapText(endings[endingId].title.toUpperCase(), 20);
        const h = 18 + lines.length * 22;
        const l = C.treeRight + 14;
        const r = C.titlesRight - 10;
        const t = y - h / 2;
        const b = y + h / 2;
        const cx = (l + r) / 2;
        // small diamond notches: top, bottom and right, as in the UI guide
        const notch = (x, yy) => (
          <rect x={x - 5} y={yy - 5} width="10" height="10" transform={`rotate(45 ${x} ${yy})`} className="tree-title-notch" />
        );
        return (
          <g key={endingId} className="tree-title-tag fade-in">
            {/* notches first, so the box covers their inner halves */}
            {notch(cx, t)}
            {notch(cx, b)}
            {notch(r, y)}
            <rect x={l} y={t} width={r - l} height={h} className="tree-title-box" />
            {lines.map((line, i) => (
              <text key={i} x={cx} y={y - ((lines.length - 1) * 22) / 2 + i * 22 + 7}>
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
