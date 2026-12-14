# Havoc in Heaven

A choice-based browser game, run locally through VS Code. See `PROJECT_STRUCTURE.md` for what every file does.

## First time only

1. Install **Node.js** (the LTS version) from nodejs.org if you haven't already.
2. Open the `JTTW` folder in VS Code.
3. Open the terminal: **Terminal → New Terminal**.
4. Type `npm install` and press Enter. This downloads the tools the game needs into a `node_modules` folder. It takes a minute.

## Every time you work on the game

1. In the VS Code terminal, type `npm run dev` and press Enter.
2. The game opens in your browser at `http://localhost:5173`. If it doesn't, click that link in the terminal.
3. Save any file and the browser updates automatically.
4. To stop, click in the terminal and press **Ctrl + C**.

## Testing shortcuts

Add these to the end of the address while the game is running:

| Address | What it does |
| --- | --- |
| `localhost:5173/?scene=palm` | Jumps straight to a scene (use any scene id from `scenes.js`) |
| `localhost:5173/?scene=equal&skilled=true` | Jumps to a scene with a value set — here, Monkey beats Nezha |
| `localhost:5173/?scene=equal&skilled=false` | Same scene, but Monkey loses to Nezha |
| `localhost:5173/?scene=ending7_subversive` | Shows an ending card directly |
| `localhost:5173/?reset=1` | Erases all saved progress |

Test jumps show a red "TEST JUMP" label and are never saved. Go back to plain `localhost:5173` to return to your real progress.

## Clicking through the story

Click anywhere (or press Space / Enter) to show the next line.
