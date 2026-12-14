# Havoc in Heaven: Project Structure Guide

This guide explains every folder and file in the project in plain language. Use it to find where something lives before you open the code.

**The one rule to remember:** the story lives in the `data` folder, and the code lives everywhere else. To change writing, choices, endings, or backgrounds, you edit files in `src/data/` and never need to touch the code that runs the game.

**How it runs:** the game runs only on your own computer, through localhost in VS Code. It isn't published online. Open the JTTW folder in VS Code, open the terminal, run `npm install` once, then run `npm run dev` each time and open the `http://localhost:5173` link it prints.

---

## The full file tree

```
JTTW/
├── PROJECT_STRUCTURE.md        ← this guide
├── README.md                   ← how to start the game on your computer
├── package.json                ← list of tools the project uses
├── vite.config.js              ← settings for the tool that runs the game
├── index.html                  ← the single web page the game loads into
│
├── public/                     ← files the game loads as-is (art, animation)
│   └── assets/
│       ├── README.md           ← what goes in each asset folder, and file naming rules
│       ├── rive/
│       │   ├── background.riv  ← (add later) the ONE background animation file
│       │   └── rings.riv       ← (add later) character status rings
│       ├── characters/         ← character art, one PNG per character id (wukong.png, …)
│       ├── backgrounds/        ← ring art per setting (web-sized copies of background-art/)
│       │   ├── flower_fruit_mountain/  ← ring + details: monkeys, waterfall
│       │   └── heaven/                 ← ring + details: court, stables (before/after freeing), peachgarden, furnace, palm
│       ├── ui/                 ← (add later) icons, textures, decorative pieces
│       └── fonts/              ← (add later) custom fonts
│
└── src/                        ← everything that makes the game work
    ├── main.jsx                ← starting point; launches the app
    ├── App.jsx                 ← switches between the three screens
    │
    ├── data/                   ← THE STORY (edit these freely)
    │   ├── chapters.js         ← the 6 chapters and which scenes belong to each
    │   ├── scenes.js           ← every scene: text, location, background, choices
    │   ├── endings.js          ← the 8 endings: titles, descriptions, requirements
    │   ├── characters.js       ← character names, descriptions, ring states
    │   ├── backgrounds.js      ← color palettes (from COLOR_GUIDE) + each background's environment
    │   └── progressLayout.js   ← where each node and ending row sits on the Progress tree
    │
    ├── state/                  ← THE GAME'S MEMORY
    │   ├── GameContext.jsx     ← holds the player's progress and shares it with every screen
    │   ├── gameLogic.js        ← the rules: what happens when you click, choose, or restart
    │   ├── conditions.js       ← checks requirements like "skilled" (passed the 1-2 test)
    │   ├── saveLoad.js         ← saves progress in the browser; full reset erases it
    │   └── devTools.js         ← testing shortcuts: jump to any scene with ?scene=
    │
    ├── screens/                ← THE THREE MAIN SCREENS
    │   ├── StoryScreen.jsx     ← the main game view (ring, narration, choices)
    │   ├── StoryScreen.css
    │   ├── LandingScreen.jsx   ← the CLOUD'S END title page (new game / after reset)
    │   ├── ProgressScreen.jsx  ← overlay: tree of paths taken + titles unlocked
    │   ├── ProgressScreen.css
    │   ├── CharactersScreen.jsx← overlay: browse characters, their rings and descriptions
    │   └── CharactersScreen.css
    │
    ├── components/             ← REUSABLE PIECES used inside the screens
    │   ├── NavMenu.jsx         ← the [PROGRESS] and [CHARACTERS] links, top left
    │   ├── Background.jsx      ← the full-screen background (gradient now, Rive later)
    │   ├── RingFrame.jsx       ← the large center ring and the location title above it
    │   ├── DialogPanel.jsx     ← the [DIALOG] column on the right
    │   ├── DialogLine.jsx      ← one line of text (narration or spoken dialogue)
    │   ├── ChoiceButtons.jsx   ← the decision buttons that appear after certain lines
    │   ├── InteractLayer.jsx   ← clickable objects (placeholders) in the center of the ring
    │   ├── InfoPopup.jsx       ← the "information" note that opens over the ring
    │   ├── UnlockBanner.jsx    ← the "new character" notice in the side bar
    │   ├── LocationBadge.jsx   ← location name + Sea/Earth/Heaven ring diagram, bottom of the side bar
    │   ├── SequenceTest.jsx    ← the button-sequence test in Scene 1-2
    │   ├── EndingCard.jsx      ← the flippable title card shown when the player reaches an ending
    │   ├── CardFrame.jsx       ← (placeholder) the decorative frame around the title card
    │   ├── ProgressTree.jsx    ← draws the chapter columns, nodes, branches and [TITLES]
    │   ├── ConfirmDialog.jsx   ← the white "RESTART AT ...?" box with CANCEL / YES
    │   ├── StatusRing.jsx      ← draws a character's ring from rank/longevity/power
    │   ├── CharacterFigure.jsx ← a character's art with their own ring behind it
    │   ├── RingBackdrop.jsx    ← the fixed red reference rings behind every character
    │   ├── RingLegend.jsx      ← the "how to read a ring" box on the left
    │   └── *.css               ← each component's own styling file, same name
    │
    └── styles/
        ├── global.css          ← colors, fonts, and spacing shared by everything
        └── transitions.css     ← fades and slides between scenes and screens
```

Files marked **(add later)** are empty slots. The game uses placeholder shapes and gradients until you drop the real file in with the exact same name.

---

## Top-level files

| File | What it does | Will you edit it? |
| --- | --- | --- |
| `PROJECT_STRUCTURE.md` | This guide. | Update it if the structure changes. |
| `README.md` | Step-by-step instructions to run the game on localhost from VS Code. | Rarely. |
| `package.json` | A list of the tools the project depends on (React, Vite, the Rive player). | No. Your terminal updates it. |
| `vite.config.js` | Settings for Vite, the tool that runs the game while you work on it. | No. |
| `index.html` | The one web page everything loads into. Holds the page title. | Only to change the browser tab title. |

---

## `public/assets/`: art and animation

Anything here is loaded directly by the game. This is your drop-in folder for finished art.

- **`rive/background.riv`**: the single Rive file for all backgrounds. Its state machine should contain one state per background name listed in `src/data/backgrounds.js` (for example `earth_trees`, `sea_palace`, `heaven_court`). When the scene changes, the game tells this file which state to play, and your transition animation runs.
- **`rive/rings.riv`**: the status rings behind characters, with one state per ring status.
- **`characters/`, `ui/`, `fonts/`**: any still images, decorative pieces, or fonts.
- **`README.md`**: lists the exact file names and Rive state names the code expects.

**Naming rule:** use lowercase letters, numbers, and underscores only (`heaven_court`, not `Heaven Court`). The code must match file names exactly, so consistent lowercase avoids broken links.

---

## `src/data/`: the story

This is the folder you'll work in most. Each file is a structured list that the code reads.

### `chapters.js`
Lists the six chapters in order, each with its number, title, and scene IDs. The **first scene of each chapter is a restart point**: once visited, the Progress screen can send the player back to it (`isChapterStart()`).

| Chapter | Title | Scenes |
| --- | --- | --- |
| 1 | Cosmic Birth | birth, immortality |
| 2 | The East Sea | weapon, message |
| 3 | Heavenly Horses | first_court, stables |
| 4 | The Offer | equal, emptyrole, maybepeach |
| 5 | The Grand Feast | banquet, furnace |
| 6 | The Wager | escape, palm |

### `scenes.js`
Every scene's script, generated from **Dialogue_filled.numbers**. You can edit the text here directly. Each scene has its settings (chapter, title, summary, location, background, characters shown in the ring), `next` (the scene that follows), and `moments`: what happens, in order. Each click reveals one moment.

| Moment type | What the player sees |
| --- | --- |
| `lines` | Narration or dialogue added to the right panel. A `{ type: "unlock", character }` line shows the "new character" banner and unlocks that character on the Characters screen. |
| `information` | A note that opens over the ring. The player closes it to continue. |
| `interact` | Objects to click in the center of the ring. Each object's `result` lines go to the right panel. An object with no result adds its own text, as your line if its speaker is "You". `mode: "explore"`: every object can be clicked. `mode: "pick"`: clicking one hides the others. |
| `test` | The transformation test. Passing sets `skilled`; `pass` / `fail` lines follow. |
| `decision` | Choice buttons. A choice with `to` shows its `result` lines, then ends the game with that ending. Other choices carry on with the scene. |
| `branch` | Checks `skilled` and shows `ifTrue` or `ifFalse` lines. `ifFalseTo` ends the game with that ending. |

### `endings.js`
One entry per ending: label (e.g. `ending2_horsewatcher`), title, description, requirement, and `card` settings: `environment` (Wukong's resting place, which picks the card gradient) and `wukongRing` (his final ring: rank, longevity, power from 0 to 1). The ending's number on the card is its position in this list. Endings without a title yet show "[to be filled]". There are 8 endings:

| Label | Requirement |
| --- | --- |
| ending1_flowerking | Choose B in Scene 2-1 (weapon) |
| ending2_horsewatcher | Choose A in Scene 3-1 (first_court) |
| ending3_martyr | reach Scene 4-1 (equal) without the skilled state: Monkey dies against Nezha |
| ending4_greatsage | Choose B in Scene 4-2 (emptyrole) |
| ending5_peachwatch | Choose A in Scene 5-1 (banquet) |
| ending6_immortalized | Choose A in Scene 5-2 (furnace): eat the elixir |
| ending7_subversive | Choose A in Scene 6-2 (palm) |
| ending8_banished | Choose B in Scene 6-2 (palm) |

### `characters.js`
Each character's name, epithet, description and ability (from Characters.pdf), plus placeholder ring values from 0 to 1:
- **rank**: the ring's outer radius
- **longevity**: spire length
- **power**: how many spires (decision-making power)

`characterOrder` sets the left-to-right order on the Characters screen.

### `progressLayout.js`
Positions on the Progress tree. `sceneY` sets each node's height (0 = top, 1 = bottom). `endingRows` sets the top-to-bottom order of the titles. Horizontally, each chapter's width is split evenly between its scenes, and each node sits in the middle of its slice. Each scene's hover text is its `summary` in `scenes.js`.

### `backgrounds.js`
The color palettes from COLOR_GUIDE.jpg. Each **environment** (flower_fruit_mountain, heaven, east_sea, plus the title-card-only death and subversive) has a `story` gradient (top to bottom, for the Story screen) and a `card` gradient (left to right, for title cards). Each scene background name maps to an environment, and to a Rive state number for later. Set `USE_RIVE = true` once `background.riv` is added.

**Ring art:** `ringArt` lists each setting's ring illustration and its detail illustrations (from the `background-art` folder; the game uses web-sized `.webp` copies in `public/assets/backgrounds/`). Each background name's `detail` picks which detail sits on the ring, e.g. `earth_monkeys` → `monkeys`. Settings without art keep the plain ring. To add a setting or detail: save it in `public/assets/backgrounds/<setting>/`, add it to `ringArt`, and set `detail` on the backgrounds that use it. A moment or a clickable object in `scenes.js` can also carry `detail` to swap the ring's detail mid-scene (freeing the horses in Scene 3-2 does this).

---

## `src/state/`: the game's memory

These files keep track of where the player is and what they've done. You'll rarely need to open them.

### `GameContext.jsx`
Holds the player's progress and makes it available to every screen, so the Story, Progress, and Characters screens all see the same information.

**What it remembers:**
- the current scene and which line the player is on
- values set by choices or the test (`skilled`, `elixir`)
- every scene and path the player has visited
- every ending reached
- a snapshot of the game at each chapter start the player visited, for restarting

### `gameLogic.js`
The rules of the game, written as small named functions:

| Function | What it does |
| --- | --- |
| `startNewGame()` | Begins at the first scene with empty values. |
| `advanceLine()` | On a click: reveals the next moment, or moves to the next scene or a waiting ending. Does nothing while a note, objects, the test or a decision is waiting. |
| `closeInformation()` | Closes an information note. |
| `interact(index)` | Clicks an object: adds its result (or its own text) to the right panel. |
| `makeChoice(choice)` | Records the choice and shows its result lines. A choice with an ending shows that ending on the next click; others carry on. |
| `getSceneExits(scene)` | Lists the scenes and endings a scene can lead to (used by the Progress tree). |
| `migrateSave(saved)` | Brings a save from an older version of the game up to date. |
| `goToScene(sceneId)` | Loads a scene and tells the background to change if needed. |
| `reachEnding(endingId)` | Shows the ending card and adds the ending to the player's collection. |
| `saveChapterSnapshot(sceneId)` | Remembers the game state when a chapter's first scene is reached. |
| `restartFromScene(sceneId)` | Returns to a restartable scene, restoring values to how they were at that point. Endings already reached stay unlocked. |
| `completeTest(passed)` | Records the Scene 1-2 test result. Passing sets `skilled` to true. |
| `resetAllProgress()` | Erases everything, including endings and visited paths. |
| `setScreen(name)` | Switches between the Story, Progress and Characters screens. |

### `conditions.js`
Checks requirements. `checkCondition("skilled")` answers whether the player passed the button test in Scene 1-2. In Scene 4-1, skilled players survive Nezha; everyone else gets ending3_martyr.

### `devTools.js`
Testing shortcuts that only work on localhost. Add `?scene=palm` to the address to jump to a scene, add values like `&skilled=false` to test both outcomes, or use `?reset=1` to erase saved progress. Test jumps show a red label and are never saved. The full list is in `README.md`.

### `saveLoad.js`
Saves progress in your browser so it survives closing the tab or stopping the localhost server.

| Function | What it does |
| --- | --- |
| `saveProgress(state)` | Saves after every scene change and choice. |
| `loadProgress()` | Restores saved progress when the game opens. |
| `clearProgress()` | Deletes saved progress. Used only by the full reset button. |

---

## `src/screens/`: the three main screens

### `StoryScreen.jsx`
The main game view, matching Story.jpg:
- full-screen **background** behind everything
- **navigation** links at the top left: [PROGRESS] and [CHARACTERS]
- the large **center ring** with the **location title** above it (e.g. HEAVENLY COURT)
- the **[DIALOG] panel** on the right, where lines build up one by one. Narration is left-aligned; spoken dialogue is right-aligned, as in the reference.
- **choice buttons** under the latest line when a decision is reached
- the **ending card** when an ending is reached

Clicking anywhere advances to the next line, except while choices are showing.

### `LandingScreen.jsx`
The title page. A new game, or "reset all progress", starts here. It shows the CLOUD'S END title art (`public/assets/ui/cloudsend-type.png`) across the top, three red rings with a "?" over a zoomed-in, darkened copy of the Heaven court art, and the subtitle. Clicking anywhere or pressing any key swells the rings outwards, then opens the first scene. Saved games skip it, and so do `?scene=` test jumps.

### `ProgressScreen.jsx`
An overlay drawn on top of the Story screen (the story stays faintly visible underneath). It shows:
- the **tree**: one column per chapter, every scene as a node. Paths you've taken are solid white; paths you haven't are dotted pink.
- the **[TITLES] column**: every ending on an evenly spaced row. Unlocked endings show their title on a white tag; the rest say LOCKED.
- **hover** a visited node to see that scene's summary at the bottom.
- **click** a chapter's first node you've visited to get "RESTART AT ...?". YES returns you to that scene with its values restored; endings and paths stay unlocked.
- **[RESET ALL PROGRESS]** at the bottom right erases everything, after asking.
- **[STORY]** or the Escape key closes the overlay.

### `CharactersScreen.jsx`
An overlay on top of the Story screen for browsing characters, in the order of `characterOrder` in `characters.js`.
- **Left:** a legend explaining how to read a ring.
- **Center:** fixed red reference rings (so rings can be compared), the character's status ring, and a colored [character design] box. Both the ring and the design are placeholders for now.
- **Arrows** on either side, or the ← → keys, move between characters.
- **Right:** name, background and ability.
- **Bottom:** one tab per character; the current one is red. Tabs are clickable.
- A character stays **LOCKED** until the player reaches a scene that lists them in its `characters`.

---

## `src/components/`: reusable pieces

| Component | What it does | Key functions |
| --- | --- | --- |
| `NavMenu.jsx` | The bracketed links at the top left that switch screens. | `handleNavigate(screenName)` |
| `Background.jsx` | Fills the screen behind everything. Shows a placeholder gradient now, then plays the Rive background file once added, with a transition when the background name changes. | `getBackgroundVisual(name)`, `playTransition(from, to)` |
| `RingFrame.jsx` | Draws the center ring, its thin outer arcs, and the location title. Will later hold the characters for each scene. | — |
| `DialogPanel.jsx` | The right-hand text column. Keeps lines visible as new ones are added, and scrolls when it fills up. | `scrollToLatest()` |
| `DialogLine.jsx` | Displays a single line, styled as narration or dialogue. Fades in when it appears. | — |
| `ChoiceButtons.jsx` | Shows the decision buttons and reports which one was picked. | `handleChoice(choice)` |
| `InteractLayer.jsx` | Shows an interact moment's objects in the center of the ring (dashed placeholder circles for now), and the transformation test. Replace `PlaceholderObject` with artwork later. | `handleClick(index)` |
| `InfoPopup.jsx` | The note for information moments; [CLOSE], Enter, Space or Escape closes it. | — |
| `UnlockBanner.jsx` | The "[NEW CHARACTER UNLOCKED]" notice in the middle of the side bar, between two red diamond lines. Fades after a few seconds. | — |
| `LocationBadge.jsx` | The current location name, e.g. [THE CELESTIAL STABLES], above a three-ring diagram (inner = Sea, middle = Earth, outer = Heaven). The ring for the current setting lights up. Sits at the bottom of the side bar. | — |
| `SequenceTest.jsx` | The Scene 1-2 test: shows a sequence of symbols and the player presses them in order. One wrong press fails. The symbols are set in `scenes.js`. | `handlePress(symbol)` |
| `ProgressTree.jsx` | Draws the whole Progress tree from `scenes.js` and `progressLayout.js`. Lines between nodes are worked out automatically from each scene's choices. | `getScenePositions()`, `getEndingRowY(id)`, `getEdges()` |
| `ConfirmDialog.jsx` | The white confirm box used for restarting and for full reset. | — |
| `EndingCard.jsx` | The title card. Front: "TITLE RECEIVED", the endings count, the title, and Wukong's final ring (left half only, in the card's rightmost color) over his resting place's gradient. Click to flip. Back: title, "ENDING #n/8" and description. | `handleViewProgress()`, `handleRestart()`, `textColorOn(color)` |
| `CharacterFigure.jsx` | A character's art with their status ring behind it. Used in the story's ring and on the Characters screen, so the ring always travels with the character. Characters without art (the Old Gibbon) show a colored placeholder. | — |
| `CardFrame.jsx` | Placeholder frame around the title card. Set `FRAME_SRC` to your own frame file in `public/assets/ui/`. | — |

Each component has a matching `.css` file with its styling.

---

## `src/styles/`: shared styling

- **`global.css`**: the UI palette (`--ui-pink`, `--ui-red`, `--ui-teal`, `--ui-khaki`, `--ui-olive`, `--ui-ink`), the side bar and dialog panel widths (`--sidebar-w`, `--panel-w`), the project's colors, fonts (the typewriter-style font for text and the condensed serif for titles, as in Story.jpg), and spacing, all defined in one place. Change a color here and it updates everywhere.
- **`transitions.css`**: fades and slides used between lines, scenes, and screens.

---

## How a scene plays, start to finish

1. `goToScene()` loads the scene from `scenes.js` and reveals its first moment.
2. `Background.jsx` checks the scene's background name. If it changed, the transition plays.
3. Each click calls `advanceLine()`, which reveals the next moment:
   - lines go into `DialogPanel.jsx` (unlock lines show `UnlockBanner.jsx` instead)
   - an information note opens `InfoPopup.jsx` until closed
   - objects appear in `InteractLayer.jsx` until one is clicked
   - a decision shows `ChoiceButtons.jsx`
4. After the last moment, the next click moves to the next scene, or to an ending card.
5. `saveProgress()` saves everything after each step.

---

## Decisions made for the build

These came from comparing the scene tree and scene breakdown. Change them in `scenes.js` or `endings.js` if any are wrong.

- 6 chapters and 8 endings.
- Scene 3-1 is called `first_court` everywhere.
- Scene 1-2's button test sets `skilled`. In Scene 4-1, players without it get ending3_martyr.
- ending4_greatsage comes from choice B in Scene 4-2 (accepting the empty title), as the tree shows.
- ending5_peachwatch comes from choice A in Scene 5-1 (guarding the peaches), since B continues the story.
- ending6_immortalized comes from choice A in Scene 5-2.
- Restart points are the first scene of every chapter: 1-1, 2-1, 3-1, 4-1, 5-1 and 6-1.
