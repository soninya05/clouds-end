// ============================================================
// CONDITIONS
// Checks values set by earlier choices or tests.
//
// Values ("flags") used in this game:
//   skilled – passed the transformations test in Scene 1-2
//             (without it, Nezha wins in Scene 4-1)
//   staff   – took the staff from the Dragon King in Scene 2-1
//             (until then, Wukong's art shows him without it)
//   immune  – ate the mystery pearls (Laojun's elixirs) in Scene 5-2
//             (without it, the furnace in Scene 6-1 is fatal)
// ============================================================

// The values every new game starts with
export const INITIAL_FLAGS = {
  skilled: false,
  staff: false,
  immune: false,
};

/**
 * checkCondition("skilled", flags) → true or false
 * Answers whether a value is currently true.
 */
export function checkCondition(name, flags) {
  return Boolean(flags[name]);
}
