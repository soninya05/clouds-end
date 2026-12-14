# Assets

Drop finished art here. Use **lowercase letters, numbers and underscores** in every file name.

## rive/

### background.riv (add later)
The ONE Rive file for all backgrounds. The code expects:

- **State machine name:** `BackgroundMachine`
- **Input:** a Number input called `bgIndex`
- **States:** one per background, triggered when `bgIndex` equals:

| bgIndex | Background name |
| --- | --- |
| 0 | earth_trees |
| 1 | earth_monkeys |
| 2 | sea_palace |
| 3 | heaven_court |
| 4 | heaven_stables |
| 5 | heaven_peachgarden |
| 6 | heaven_furnace |

Build your transition animations between these states in Rive.

**To switch it on:** put `background.riv` in this folder, then open `src/data/backgrounds.js` and change `USE_RIVE = false` to `USE_RIVE = true`. If you named the state machine or input differently, change the names in `RIVE_BACKGROUND` in the same file.

### rings.riv (add later)
Character status rings. Not connected yet; the ring area currently shows dashed placeholder circles.

## characters/, ui/, fonts/
Still images, decorative pieces and fonts, if you use any outside Rive. Reference them in code as `/assets/characters/your_file.png`.
