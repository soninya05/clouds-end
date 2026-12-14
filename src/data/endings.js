// ============================================================
// ENDINGS
// The 8 endings. The key (e.g. "ending1_flowerking") is the id
// that choices in scenes.js point to.
//
// - title: shown large on the front of the title card
// - description: shown on the back of the card
// - requirement: a note for you; the actual logic lives in scenes.js
// - card.environment: Wukong's resting place, which picks the card's
//     gradient, used for the banner's outline (see backgrounds.js)
// - card.fill: the banner's solid fill — "pink", "gold", "red" or
//     "teal" (colors are set in EndingCard.jsx, BANNER_FILLS)
// - card.wukongRing: Wukong's final status ring, 0–1 values like the
//     rings in characters.js (rank = size, longevity = spire length,
//     power = spire density)
//
// The ending's number on the card ("ENDING #3/8") is its position
// in this list.
// ============================================================

export const endings = {
  ending1_flowerking: {
    title: "The Handsome Monkey King",
    description: 
      "You turn down the pillar. After returning home with an ordinary weapon, you encountered a stronger demon that your ordinary weapon could not defend against, causing your downfall like every king before you. Your monkeys remember you as a handsome, well-loved king..",
    requirement: "Choose B in Scene 2-1 (weapon)",
    card: {
      fill: "pink", // banner fill: pink, gold, red or teal
      environment: "flower_fruit_mountain",
      // Never left home: a modest king, mortal, choosing only for his mountain.
      wukongRing: { rank: 0.3, longevity: 0.1, power: 0.35 },
    },
  },
  ending2_horsewatcher: {
    title: "The Keeper of the Heavenly Horses",
    description: 
      "You stay in the stables. The horses grow fat and the days pass quietly, but you never rise above your station. Centuries pass in comfort without you ever learning your true rank. You have already accepted the smallest place Heaven could give.",
    requirement: "Choose A in Scene 3-2 (stables)",
    card: {
      fill: "gold", // banner fill: pink, gold, red or teal
      environment: "heaven",
      // The lowest post in Heaven: no rank to speak of, and no say in anything.
      wukongRing: { rank: 0.15, longevity: 0.2, power: 0.05 },
    },
  },
  ending3_martyr: {
    title: "Wukong, the Martyr King",
    description: 
      "Without the 72 transformations, you cannot match Nezha's six arms. You fall upon your own mountain, beneath the banner you raised. Heaven records you as the Earthly rebel defeated by Prince Nezha and erases your title. Your monkeys remember you as their Great Sage.",
    requirement: "Reach Scene 4-1 (equal) without the skilled state — failed the test in Scene 1-2",
    card: {
      fill: "red", // banner fill: pink, gold, red or teal
      environment: "death",
      // Fell to Nezha: a life cut short, but every choice his own.
      wukongRing: { rank: 0.4, longevity: 0.35, power: 0.6 },
    },
  },
  ending4_greatsage: {
    title: "The Great Sage Equal to Heaven",
    description: 
      "You take the title and move into an empty mansion in the clouds. You hold no post, attend no court, and are paid nothing. Heaven has made you its equal in name, and kept you in your place while centuries pass in comfort. Your monkeys never see you again.",
    requirement: "Choose B in Scene 4-2 (emptyrole)",
    card: {
      fill: "gold", // banner fill: pink, gold, red or teal
      environment: "heaven",
      // A grand title with nothing behind it: wide ring, almost no spires.
      wukongRing: { rank: 0.75, longevity: 0.3, power: 0.1 },
    },
  },
  ending5_peachwatch: {
    title: "The Guardian of the Peach Garden of Immortality",
    description: 
      "You guard the garden faithfully while the banquet goes on without you. The peaches ripen, are picked, and are served to others. Heaven praises your loyalty and gives you nothing more. You will protect the immortality of others forever, but never get the chance to taste it.",
    requirement: "Choose A in Scene 5-1 (banquet)",
    card: {
      fill: "gold", // banner fill: pink, gold, red or teal
      environment: "heaven",
      // A trusted servant of Heaven: some standing, little power.
      wukongRing: { rank: 0.45, longevity: 0.45, power: 0.15 },
    },
  },
  ending6_immortalized: {
    title: "The Immortalized Rebel",
    description:
      "You drank from the mystery vase instead of eating the pearls, so nothing protects you from Laojun's fire. After 49 days, the Eight Trigrams Furnace burns you away. Heaven keeps no record of you, but on Flower Fruit Mountain, the monkey who stole from Heaven is immortalized in story.",
    requirement: "Choose the mystery drink (not the pearls) in Scene 5-2, then die in the furnace in Scene 6-1",
    card: {
      fill: "red", // banner fill: pink, gold, red or teal
      environment: "death",
      // Burned in the furnace: a short life, ended by Heaven.
      wukongRing: { rank: 0.55, longevity: 0.35, power: 0.45 },
    },
  },
  ending7_subversive: {
    title: "The Great Sage Equal to None",
    description: 
      "You refuse to leap. With no contest, there is nothing to lose and nothing for him to win. The Buddha's hand stays open, and you walk off it on your own. No throne, no title, no rank: you answer to no one, and return to your mountain free.",
    requirement: "Choose B in Scene 6-2 (palm)",
    card: {
      fill: "teal", // banner fill: pink, gold, red or teal
      environment: "subversive",
      // Equal to none: outside every rank, his choices entirely his own.
      wukongRing: { rank: 1, longevity: 0.95, power: 1 },
    },
  },
  ending8_banished: {
    title: "The Banished Insurgent",
    description:
      "You've fallen for the Buddha's trick. The five pillars were his fingers, and you never escaped his palm. He punishes you to live 500 years crushed under a mountain, from which you can only escape when the talisman is removed from the peak.",
    requirement: "Choose A in Scene 6-2 (palm)",
    card: {
      fill: "pink", // banner fill: pink, gold, red or teal
      environment: "flower_fruit_mountain",
      // Crushed under the mountain: immortal, but every choice taken away.
      wukongRing: { rank: 0.5, longevity: 0.8, power: 0.25 },
    },
  },
};

// Helper: is this id an ending (rather than a scene)?
export function isEnding(id) {
  return id in endings;
}
