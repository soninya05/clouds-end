// ============================================================
// CHARACTERS
// Shown on the Characters screen, in this order (left to right).
// A character unlocks once the player reaches a scene that lists
// them in its `characters` (see scenes.js).
//
// - name / epithet: the big heading and the line under it
// - description / ability: the text on the right of the screen
// - ring: the character's status ring, each value from 0 to 1
//   (measured from the ring-sizing design; drawn by StatusRing.jsx)
//     rank      – outer radius of the ring (higher rank = bigger)
//     longevity – spire length, as a share of the radius
//     power     – spire density (more decision-making power = more spires)
//   The ring is drawn behind the character's art everywhere they appear.
//   Wukong's ring can change during the game (state.wukongRing).
// - art: the character's illustration in public/assets/characters/
// - placeholderColor: shown instead of art for characters without any
// ============================================================

export const characterOrder = [
  "wukong",
  // "old_gibbon" — no art yet, so he is hidden. To bring him back,
  // add "old_gibbon" here and restore his entry below.
  "dragon_king",
  "golden_star",
  "jade_emperor",
  "king_li",
  "nezha",
  "queen_mother",
  "laojun",
  "erlang",
  "buddha",
];

export const characters = {
  wukong: {
    name: "Wukong",
    epithet: "The Monkey King",
    description:
      "You were born from a stone on Flower Fruit Mountain, with no parents and no place in any order. You became king of the monkeys by leading them to a new home behind the Water Curtain Cave. Heaven's court gives you no rank: to them, you are an unregistered nuisance, and soon a problem to manage. You are clever and direct, and you will not accept a place you did not choose. Your monkeys depend on you, and you mean to protect them for as long as you can. So you set out to find the one thing that would let you stay with them forever: immortality.",
    ability:
      "72 transformations, a cloud somersault that crosses thousands of miles in one leap, and the power to multiply himself from strands of his hair.",
    ring: { rank: 0.11, longevity: 0.11, power: 0.13 },
    art: "/assets/characters/wukong.png",
    // before he takes the staff in Scene 2-1 (see getCharacterArt)
    artNoWeapon: "/assets/characters/wukong_noweapon.png",
    placeholderColor: "#c9963a",
  },
  // The Old Gibbon is hidden until he has art (he still speaks in
  // the dialogue). His entry, ready to restore:
  // old_gibbon: {
  //   name: "The Old Gibbon",
  //   epithet: "",
  //   description:
  //     "The Old Gibbon is the eldest monkey on Flower Fruit Mountain and your most trusted advisor. He serves as one of the mountain's marshals, keeping order and training the monkey troops. He has no standing in Heaven at all; to the court, he is one of countless nameless creatures below the clouds. He is cautious, loyal, and wise with age. It was he who first told you that even kings must die, the warning that sent you searching for a way past death.",
  //   ability: "None, other than his wisdom and collected personality.",
  //   ring: { rank: 0.1, longevity: 0.55, power: 0.15 },
  //   placeholderColor: "#8a7a5a",
  // },
  dragon_king: {
    name: "The Dragon King of the East Sea",
    epithet: "",
    description:
      "The Dragon King of the East Sea, is the eldest of the four dragon kings who rule the oceans. He governs his waters from a crystal palace beneath the waves and answers to the Jade Emperor, who decides when and where he may send rain. He is proud, wealthy, and careful to follow protocol, and he resents anyone who disturbs his order.",
    ability: "Command over water, waves, and rain.",
    ring: { rank: 0.33, longevity: 0.72, power: 0.5 },
    art: "/assets/characters/dragon_king.png",
    placeholderColor: "#3f6f8a",
  },
  golden_star: {
    name: "The Golden Star of Venus",
    epithet: "",
    description:
      "The Golden Star of Venus, is an elderly official of the Heavenly Court and the Jade Emperor's envoy. He carries Heaven's messages and handles matters the court would rather settle with words than soldiers. Gentle, patient, and persuasive, he believes troublemakers are best controlled by bringing them inside the system.",
    ability: "None.",
    ring: { rank: 0.36, longevity: 0.29, power: 0.63 },
    art: "/assets/characters/golden_star.png",
    placeholderColor: "#d8c27a",
  },
  jade_emperor: {
    name: "The Jade Emperor",
    epithet: "",
    description:
      "The Jade Emperor is the ruler of the Heavenly Court. Every immortal, official, and spirit in the heavens, on earth, and in the seas holds a rank he grants and can take away. He is formal, ceremonial, and cautious, rarely acting himself and relying on advisors and generals to carry out his will. He is responsible for keeping every being in its proper place, and he sees Wukong first as a minor matter, then as a threat to the entire order.",
    ability: "None.",
    ring: { rank: 0.62, longevity: 0.93, power: 0.81 },
    art: "/assets/characters/jade_emperor.png",
    placeholderColor: "#5f8a6a",
  },
  king_li: {
    name: "The Pagoda-Bearing Heavenly King Li",
    epithet: "",
    description:
      "Heavenly King Li, also known as the Pagoda-Bearing Heavenly King, is the supreme commander of Heaven's armies. When the court decides force is needed, he leads its hundred thousand heavenly soldiers. He is disciplined, dutiful, and proud of his rank, carrying out orders without question. He is the father of Prince Nezha, who serves under him as vanguard.",
    ability: "He carries a golden pagoda, a treasure that can trap and subdue those who defy him.",
    ring: { rank: 0.58, longevity: 0.56, power: 0.81 },
    art: "/assets/characters/king_li.png",
    placeholderColor: "#8a6a3f",
  },
  nezha: {
    name: "Nezha",
    epithet: "The Fire-Dipped Child",
    description:
      "Prince Nezha, also called the Third Prince, is the son of Heavenly King Li and the vanguard of Heaven's army. Despite his child-like appearance, he is one of the court's fiercest warriors, always sent first into battle. He is bold, quick-tempered, and eager to prove himself to his father and the throne. He is the first of Heaven's commanders to pose a threat to you one on one.",
    ability: "He can take a form with three heads and six arms and rides wheels of fire.",
    ring: { rank: 0.27, longevity: 0.45, power: 0.06 },
    art: "/assets/characters/nezha.png",
    placeholderColor: "#b8412a",
  },
  queen_mother: {
    name: "The Queen Mother of the West",
    epithet: "",
    description:
      "The Queen Mother of the West is among the highest-ranking deities in Heaven. She keeps the Peach Garden, where the peaches of immortality ripen only once every few thousand years, and hosts the Peach Banquet to share them. She is stately, gracious to those of rank, and exclusive by design: her guest list shows exactly whom Heaven considers important. You are placed in charge of her garden but are not invited to her feast.",
    ability: "Her peaches grant long life and immortality to those who eat them.",
    ring: { rank: 0.56, longevity: 0.78, power: 0.81 },
    art: "/assets/characters/queen_mother.png",
    placeholderColor: "#e59aa4",
  },
  laojun: {
    name: "The Supreme Venerable Sovereign",
    epithet: "",
    description:
      "The Supreme Venerable Sovereign is the eldest and most revered sage in Heaven. He lives apart in the Tushita Palace at the highest level of the heavens, where he refines elixirs of immortality in his furnace. Even the Jade Emperor honors him, though his standing comes from wisdom rather than command. He is calm, methodical, and patient. His golden elixirs take thousands of years to refine, and a single pill grants immortality, so he guards them as Heaven's most precious treasure.",
    ability:
      "Mastery of alchemy, the Eight Trigrams Furnace, and a diamond snare that can strike down even the strongest warrior.",
    ring: { rank: 0.54, longevity: 0.77, power: 0.81 },
    art: "/assets/characters/laojun.png",
    placeholderColor: "#c86a3a",
  },
  erlang: {
    name: "Erlang",
    epithet: "The Illustrious Sage",
    description:
      "The Illustrious Sage, also known as Lord Erlang, is the Jade Emperor's nephew and one of Heaven's greatest warriors. Yet he keeps his distance from the court, living at his own temple by the river and answering requests rather than commands. He is proud, highly skilled, and independent, serving Heaven on his own terms. When Heaven's armies fail, he is called in to face you.",
    ability: "A third eye that sees through disguises, 72 transformations, and a loyal hunting hound.",
    ring: { rank: 0.49, longevity: 0.41, power: 0.38 },
    art: "/assets/characters/erlang.png",
    placeholderColor: "#617036",
  },
  buddha: {
    name: "The Buddha",
    epithet: "",
    description:
      "The Buddha, also called Tathagata, dwells in the Western Paradise, outside and above Heaven's court. He holds no post among the Jade Emperor's ranks; Heaven turns to him only when its own power has run out. He is calm, patient, and completely certain, speaking softly and never hurrying. He is the supreme authority of the Buddhist realm, so when Heaven calls for help against you, he answers by proposing a wager.",
    ability: "Cosmic scale, reality and bodily manipulation. His Eye of Wisdom grants complete knowledge.",
    ring: { rank: 1, longevity: 0.92, power: 1 },
    art: "/assets/characters/buddha.png",
    placeholderColor: "#5a72b8",
  },
};

/** A character's ring. Wukong's can be changed by the game
 *  (state.wukongRing); everyone else's is fixed. */
export function getCharacterRing(id, state) {
  if (id === "wukong" && state?.wukongRing) return state.wukongRing;
  return characters[id]?.ring;
}

/** A character's art. Wukong appears without his staff until he
 *  takes it from the Dragon King in Scene 2-1 (flags.staff). */
export function getCharacterArt(id, state) {
  const c = characters[id];
  if (id === "wukong" && c.artNoWeapon && !state?.flags?.staff) return c.artNoWeapon;
  return c?.art;
}
