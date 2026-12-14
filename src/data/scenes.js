// ============================================================
// SCENES
// Every scene's script, generated from Dialogue_filled.numbers.
// You can edit the text here directly.
//
// Each scene has its settings (chapter, title, location, background,
// characters shown in the ring), `next` (the scene that follows), and
// `moments`: what happens, in order. Each click reveals one moment.
//
// Moment types:
//   lines        – narration / dialogue added to the right panel.
//                  { type: "unlock", character } shows the "new
//                  character" banner and unlocks them on the
//                  Characters screen.
//   information  – a popup in the center; the player closes it.
//   interact     – objects to click in the center of the ring.
//                  Each object's `result` lines go to the right panel
//                  (no result: the object's own text is added, as your
//                  line if speaker is "You").
//                  An object (or any moment) with `detail` swaps the
//                  ring's detail illustration, e.g. freeing the horses.
//                  mode "explore": every object can be clicked.
//                  mode "pick": clicking one hides the others.
//   test         – the transformation test (sets skilled when passed);
//                  `pass` / `fail` lines follow.
//   decision     – choice buttons. A choice with `to` ends the game
//                  with that ending after its `result` lines; the
//                  others carry on with the scene.
//   branch       – checks a value (skilled, immune) and shows ifTrue / ifFalse
//                  lines; ifFalseTo ends the game with that ending.
//
// Restart points: the first scene of each chapter (chapters.js).
// ============================================================

export const FIRST_SCENE = "birth";

export const scenes = {
  birth: {
    chapter: 1,
    number: "1-1",
    title: "birth",
    summary: "You are born from a stone on Flower Fruit Mountain.",
    location: "Earth",
    locationTitle: "FLOWER FRUIT MOUNTAIN",
    background: "earth_trees",
    characters: ["wukong"],
    next: "immortality",
    moments: [
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "On top of Flower Fruit Mountain sits a stone egg, warmed by the sun and moon since the world began.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "narration", text: "One day, it cracks open. You step out." }] },
      { type: "lines", lines: [{ type: "unlock", character: "wukong" }] },
      {
        type: "information",
        text: "Flower Fruit Mountain sits on an island in the Eastern Sea. Its forests are full of monkeys, and no one rules them.",
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "The monkeys find a waterfall at the top of the mountain. They agree that whoever can jump through it and return will be their king.",
          },
        ],
      },
      {
        type: "interact",
        objects: [
          {
            label: "Jump through the waterfall",
            result: [
              {
                type: "narration",
                text: "Behind the water is a dry cave with stone beds and stone bowls, big enough for every monkey on the mountain.",
              },
            ],
          },
        ],
        mode: "explore",
      },
      {
        type: "lines",
        lines: [{ type: "narration", text: "You lead them inside. They bow and name you their king." }],
      },
      {
        type: "lines",
        lines: [{ type: "narration", text: "For the first time, the monkeys have a home, and you have a place." }],
      },
    ],
  },
  immortality: {
    chapter: 1,
    number: "1-2",
    title: "immortality",
    summary: "You set out to learn the secret of immortality, and are tested on the 72 transformations.",
    location: "Earth",
    locationTitle: "FLOWER FRUIT MOUNTAIN",
    background: "earth_monkeys",
    characters: ["wukong"], // the Old Gibbon speaks but has no art, so he isn't shown
    next: "weapon",
    moments: [
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "Years pass. At a feast, you notice the oldest monkeys moving slowly. Some of them are missing.",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Old Gibbon",
            text: "Our king, even you will grow old one day. Every living thing answers to the King of Death in the end.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "narration", text: "You decide that you will not." }] },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "You cross the sea on a raft and search for ten years. At last, you find a teacher in a mountain temple who agrees to take you in.",
          },
        ],
      },
      {
        type: "information",
        text: "Although some beings are born as immortals, immortality can also be achieved by mortals through years of dedication and discipline. Those who reach immortality are recorded and ranked by Heaven.",
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Your Teacher",
            text: "There are 72 earthly transformations. Learn them, and no form can hold you. Show me what you have learned.",
          },
        ],
      },
      {
        type: "information",
        text: "The 72 transformations allow those who master them to change form into animals, objects, monsters, and deities to outsmart foes and survive cosmic calamities.",
      },
      {
        type: "test",
        sequence: ["☰", "☵", "☲", "☷", "☳"],
        options: ["☰", "☱", "☲", "☳", "☴", "☵", "☶", "☷"],
        pass: [
          {
            type: "narration",
            text: "Your physical form changes as easily as water. You have mastered the 72 transformations.",
          },
        ],
        fail: [
          {
            type: "narration",
            text: "The forms slip away from you. You learn only a handful of the transformations.",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Your Teacher",
            text: "I shall teach you one more thing: The Cloud Somersault. It allows you to travel 54,000 kilometers in a single leap.",
          },
        ],
      },
      {
        type: "lines",
        lines: [{ type: "narration", text: "You use the Cloud Somersault to return to Flower Fruit mountain." }],
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "While you were gone, a demon has been raiding the mountain. You drive him off, but your sword breaks in the fight.",
          },
        ],
      },
      { type: "interact", objects: [{ label: "Seek out a better weapon.", speaker: "You" }], mode: "pick" },
    ],
  },
  weapon: {
    chapter: 2,
    number: "2-1",
    title: "weapon",
    summary: "You seek out the Dragon King for a suitable weapon of your own.",
    location: "Sea",
    locationTitle: "THE EAST SEA",
    background: "sea_palace",
    characters: ["wukong", "dragon_king"],
    next: "message",
    moments: [
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "You arrive at the Dragon King’s underwater palace, in search for a weapon that replaces your previously broken sword.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "unlock", character: "dragon_king" }] },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "You introduce yourself to the old Dragon King sitting upon his throne.",
          },
        ],
      },
      {
        type: "interact",
        objects: [
          {
            label: "I am Sun Wukong, from Flower-Fruit Mountain. I am here to borrow a suitable weapon from you.",
            speaker: "You",
          },
        ],
        mode: "pick",
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "The Dragon King agrees. He offers you the following weapons. Which one would you like to test?",
          },
        ],
      },
      {
        type: "interact",
        objects: [
          {
            label: "A wooden spear",
            result: [{ type: "narration", text: "It instantly snaps upon you bending the shaft." }],
          },
          {
            label: "1800kg crescent blade",
            result: [{ type: "narration", text: "It nearly flies out of your hands upon spinning it." }],
          },
          { label: "3600kg halbert", result: [{ type: "narration", text: "Comfortably light." }] },
        ],
        mode: "explore",
      },
      {
        type: "interact",
        objects: [{ label: "Bring the heaviest weapon you have!", speaker: "You" }],
        mode: "pick",
      },
      {
        type: "lines",
        detail: "compliantrod", // the Pillar appears on the ring
        lines: [
          {
            type: "narration",
            text: "He takes you to the Iron Pillar of the Sea, standing over 15 meters tall. The Dragon King makes a wager: if you can lift this Pillar, the weapon is yours.",
          },
        ],
      },
      {
        type: "information",
        text: "The Iron Pillar of the Sea was originally used to measure the depths of the World Flood. Now, it stands in the East Sea treasury, unused.",
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "With some effort, you lift the Pillar. “if only it was smaller, and easier to grasp!” You think. The Pillar shrinks perfectly to your size!\nYou find an inscription along the Pillar: “Compliant Gold-Hooped Rod. Weight. 7200 kg\". Its weight and length feels like a perfect match for your strength.",
          },
        ],
      },
      {
        type: "decision",
        choices: [{ text: "Take", sets: { staff: true } }, { text: "Choose a previous weapon", to: "ending1_flowerking" }],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Dragon King of the East Sea",
            text: "You can’t just take my weapon! It’s too powerful for you!",
          },
        ],
      },
      {
        type: "interact",
        objects: [
          {
            label: "But you said that if I could lift it, then it belongs to me! Better keep your word.",
            speaker: "You",
          },
        ],
        mode: "pick",
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "You return to Flower Fruit Mountain with the Compliant Gold-Hooped Rod.",
          },
        ],
      },
      { type: "information", text: "You’ve been reported to the Jade Emperor in the Heavens" },
      { type: "lines", lines: [{ type: "unlock", character: "jade_emperor" }] },
    ],
  },
  message: {
    chapter: 2,
    number: "2-2",
    title: "message",
    summary: "A messenger arrives with an invitation to the Heavenly Court.",
    location: "Earth",
    locationTitle: "FLOWER FRUIT MOUNTAIN",
    background: "earth_monkeys",
    characters: ["wukong", "golden_star"],
    next: "first_court",
    moments: [
      {
        type: "lines",
        lines: [{ type: "narration", text: "The Golden Star of Venus bears a message for you." }],
      },
      { type: "lines", lines: [{ type: "unlock", character: "golden_star" }] },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Golden Star of Venus",
            text: "Cosmic monkey of Flower Fruit Mountain! We have heard much about you. You’ve been invited to the Heavenly court, just for a tour",
          },
        ],
      },
      { type: "interact", objects: [{ label: "Go with him and take a look." }], mode: "pick" },
      { type: "lines", lines: [{ type: "narration", text: "…" }] },
      {
        type: "lines",
        lines: [{ type: "narration", text: "Everyone here has a place, and knows exactly where it is." }],
      },
    ],
  },
  first_court: {
    chapter: 3,
    number: "3-1",
    title: "first_court",
    summary: "Heaven offers you the position of Horse Watcher.",
    location: "Heaven",
    locationTitle: "HEAVENLY COURT",
    background: "heaven_court",
    characters: ["wukong", "jade_emperor"],
    next: "stables",
    moments: [
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "You are brought to the Heavenly court, where the Jade Emperor and his officials sit.",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Jade Emperor",
            text: "You must be Sun Wukong of Flower-Fruit Mountain. Where do we lack a governor here? Give him that role.",
          },
        ],
      },
      {
        type: "interact",
        objects: [{ label: "You’ve been assigned Keeper of the Heavenly Horses." }],
        mode: "pick",
      },
      { type: "interact", objects: [{ label: "Take role" }, { label: "Stay suspicious" }], mode: "pick" },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "The Golden Star of Venus takes you to the Imperial stables. Rows and rows of horses, almost a thousand, stand stranded to their posts.",
          },
        ],
      },
      {
        type: "interact",
        objects: [
          {
            label: "These horses need to be well fed, groomed, washed. This is a great responsibility!",
            speaker: "You",
          },
        ],
        mode: "pick",
      },
      {
        type: "lines",
        lines: [{ type: "dialogue", speaker: "Golden Star of Venus", text: "Wonderful then!" }],
      },
      { type: "lines", lines: [{ type: "narration", text: "He leaves." }] },
    ],
  },
  stables: {
    chapter: 3,
    number: "3-2",
    title: "stables",
    summary: "You tend Heaven's horses, and revolt when you are insulted.",
    location: "Heaven",
    locationTitle: "THE CELESTIAL STABLES",
    background: "heaven_stables",
    characters: ["wukong"],
    next: "equal",
    moments: [
      {
        type: "lines",
        lines: [{ type: "narration", text: "The horses look dissatisfied, tightly roped to their posts." }],
      },
      { type: "interact", objects: [{ label: "Unleash the horses", detail: "stables-afterfreeing" }], mode: "pick" },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "They roam freely among the clouds and appear to be much more comfortable.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "narration", text: "[1 month passes]" }] },
      { type: "lines", lines: [{ type: "narration", text: "A neighboring general passes by." }] },
      { type: "interact", objects: [{ label: "Ask him exactly what rank you are." }], mode: "pick" },
      {
        type: "lines",
        lines: [{ type: "dialogue", speaker: "Neighboring General", text: "Err.... your position...." }],
      },
      {
        type: "lines",
        lines: [{ type: "dialogue", speaker: "Neighboring General", text: ".... has no rank..." }],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Neighboring General",
            text: "It is below all other ranks in Heaven.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "narration", text: "You contemplate the words he just spoke." }] },
      {
        type: "decision",
        choices: [
          {
            text: "That's not too bad, at least you’re living comfortably in Heaven!",
            to: "ending2_horsewatcher",
          },
          { text: "So it turns out it was a menial, low-ranking job used to mock and control me. I quit." },
        ],
      },
    ],
  },
  equal: {
    chapter: 4,
    number: "4-1",
    title: "equal",
    summary: "You name yourself the Great Sage Equal to Heaven. Heaven descends to fight you.",
    location: "Earth",
    locationTitle: "FLOWER FRUIT MOUNTAIN",
    background: "earth_monkeys",
    characters: ["wukong", "king_li", "nezha"],
    next: "emptyrole",
    moments: [
      {
        type: "lines",
        lines: [{ type: "narration", text: "You return to Flower Fruit Mountain, where your monkeys greet you." }],
      },
      { type: "lines", lines: [{ type: "narration", text: "You hardly recognize the monkeys around you." }] },
      { type: "lines", lines: [{ type: "dialogue", speaker: "You", text: "Where are all my monkeys?" }] },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Old Gibbon",
            text: "Our king, we have waited for you for over thirty years.",
          },
        ],
      },
      {
        type: "information",
        text: "One day in Heaven equates to one year on earth. Your month in the stables cost your fellow monkeys thirty years.",
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "You",
            text: "So Heaven did not only insult me, but they took away my time on earth, too!",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "You",
            text: "All those officials up there are snobs who obsess over titles! I can dictate my own title.",
          },
        ],
      },
      {
        type: "interact",
        objects: [
          {
            label: "Raise a banner on the mountaintop",
            result: [
              {
                type: "narration",
                text: "The banner flies over the mountain: The Great Sage Equal to Heaven.",
              },
            ],
          },
        ],
        mode: "explore",
      },
      { type: "lines", lines: [{ type: "narration", text: "…" }] },
      {
        type: "lines",
        lines: [{ type: "narration", text: "Upon discovering this banner, Heaven descends upon the earth." }],
      },
      {
        type: "lines",
        lines: [{ type: "unlock", character: "king_li" }, { type: "unlock", character: "nezha" }],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Heavenly King Li",
            text: "By order of the Jade Emperor, take down that banner and surrender. You may not insult the Heaven in such a way!",
          },
        ],
      },
      {
        type: "interact",
        objects: [
          {
            label: "You have ridiculed me and taken my time on earth away from my monkeys. No way.",
            speaker: "You",
          },
          {
            label: "If this insults you, then you all are a bunch of sensitive, egotistical prigs.",
            speaker: "You",
          },
        ],
        mode: "pick",
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "Prince Nezha leads the attack. He takes a form with three heads and six arms.",
          },
        ],
      },
      {
        type: "branch",
        flag: "skilled",
        ifTrue: [
          {
            type: "narration",
            text: "With mastery of the 72 transformations, you do the same. Nezha cannot land a single blow, and Heaven's army retreats.",
          },
        ],
        ifFalse: [{ type: "narration", text: "You have been slain by Nezha’s many arms and fiery spear." }],
        ifFalseTo: "ending3_martyr",
      },
    ],
  },
  emptyrole: {
    chapter: 4,
    number: "4-2",
    title: "emptyrole",
    summary: "Heaven offers you your title, for an empty role.",
    location: "Heaven",
    locationTitle: "HEAVENLY COURT",
    background: "heaven_court",
    characters: ["wukong", "golden_star"],
    next: "maybepeach",
    moments: [
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "After the Heavenly King Li and Prince Nezha retreat to Heaven, the Golden Star of Venus returns with an offer.",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Golden Star of Venus",
            text: "The Jade Emperor grants you your title: the Great Sage Equal to Heaven.",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "In return, you are to stay in Heaven. There are no duties, no salary, and no seat at court.",
          },
        ],
      },
      {
        type: "information",
        text: "In Heaven, a title without a post is an honor that carries little true power.",
      },
      {
        type: "decision",
        choices: [
          {
            text: "They must think I’m stupid.",
            result: [{ type: "narration", text: "Still, you go up to Heaven to see what the title is worth." }],
          },
          {
            text: "If it means that I can stay in Heaven with this title, I will take it.",
            to: "ending4_greatsage",
          },
        ],
      },
    ],
  },
  maybepeach: {
    chapter: 4,
    number: "4-3",
    title: "maybepeach",
    summary: "There is talk of a new post: guardian of the peach garden.",
    location: "Heaven",
    locationTitle: "HEAVENLY COURT",
    background: "heaven_court",
    characters: ["wukong", "jade_emperor", "queen_mother"],
    next: "banquet",
    moments: [
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "Your mansion in Heaven is large and empty. With nothing to do, you wander the clouds.",
          },
        ],
      },
      {
        type: "lines",
        lines: [{ type: "narration", text: "The court grows nervous. An idle monkey is an unpredictable one." }],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Golden Star of Venus",
            text: "The Great Sage needs something to keep him busy. Give him the Peach Garden.",
          },
        ],
      },
      {
        type: "lines",
        lines: [{ type: "narration", text: "You are named Guardian of the Peach Garden of Immortality." }],
      },
      {
        type: "information",
        text: "Belonging to the Queen Mother of the West, the peaches of this garden bloom once every 9,000 years, and take another 9,000 years to ripen. It is said that whoever eats one lives as long as Heaven and Earth.",
      },
      { type: "lines", lines: [{ type: "unlock", character: "queen_mother" }] },
      {
        type: "interact",
        objects: [
          {
            label: "Accept the post for now.",
            result: [{ type: "narration", text: "Finally, a real duty. You set out for the garden." }],
          },
        ],
        mode: "explore",
      },
    ],
  },
  banquet: {
    chapter: 5,
    number: "5-1",
    title: "banquet",
    summary: "You guard the Peach Garden as the grand banquet is prepared.",
    location: "Heaven",
    locationTitle: "THE PEACH GARDEN",
    background: "heaven_peachgarden",
    characters: ["wukong", "queen_mother"],
    next: "furnace",
    moments: [
      { type: "lines", lines: [{ type: "narration", text: "You are introduced to the Peach Garden." }] },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "The Queen Mother of the West has sent her maids to pick peaches for her grand banquet.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "narration", text: "…" }] },
      {
        type: "interact",
        objects: [
          {
            label: "Ask the maids who is invited to the grand banquet.",
            result: [
              {
                type: "dialogue",
                speaker: "Peach Maid",
                text: "Buddhas, sages, immortals, every official of rank...",
              },
            ],
          },
        ],
        mode: "explore",
      },
      {
        type: "lines",
        lines: [{ type: "dialogue", speaker: "Peach Maid", text: "We did not hear your name mentioned." }],
      },
      { type: "lines", lines: [{ type: "narration", text: "…" }] },
      { type: "lines", lines: [{ type: "narration", text: "They finish picking the peaches and leave." }] },
      {
        type: "decision",
        choices: [
          {
            text: "Even though I’m not invited, I still have an obligation to keep the peaches safe. Guard the garden carefully.",
            to: "ending5_peachwatch",
          },
          {
            text: "What a joke! Assigning me to watch over this garden, just for me to not be invited. I should be able to at least try a bite.",
            result: [
              {
                type: "narration",
                text: "One bite becomes the whole peach, then becomes whole tree. You wander into the empty banquet hall before it begins and drink the wine set out for the guests.",
              },
              { type: "narration", text: "You start getting dizzy, and pass out." },
            ],
          },
        ],
      },
    ],
  },
  furnace: {
    chapter: 5,
    number: "5-2",
    title: "furnace",
    summary: "As punishment, you are thrown into the Eight Trigrams Furnace.",
    location: "Heaven",
    locationTitle: "TUSHITA PALACE",
    background: "heaven_peachgarden",
    characters: ["wukong", "laojun"],
    next: "escape",
    moments: [
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "You wake up on the banquet floor in a mess of porcelain and cutlery. You're still hungry, so you eat more.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "narration", text: "Two dishes remain untouched." }] },
      {
        type: "interact",
        objects: [
          {
            label: "A bowl of mystery pearls",
            result: [{ type: "narration", text: "Small, golden, and warm. They smell like smoke and metal." }],
          },
          {
            label: "A vase of mystery drink",
            result: [{ type: "narration", text: "It smells impossibly sweet, and much stronger than the wine." }],
          },
        ],
        mode: "explore",
      },
      {
        type: "decision",
        choices: [
          {
            text: "Eat the mystery pearls.",
            sets: { immune: true }, // the pearls are elixirs: you will survive the furnace
            result: [{ type: "narration", text: "Each pearl burns on the way down." }],
          },
          {
            text: "Drink from the mystery vase.",
            result: [{ type: "narration", text: "The drink refreshes you from your self-indulgent feast." }],
            sets: { immune: false } // the drink gives no protection from the furnace,
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "The guests arrive at the banquet, silent and in shock at the mess they see.",
          },
        ],
      },
      {
        type: "lines",
        lines: [{ type: "narration", text: "You return to Flower Fruit Mountain once again." }],
      },
    ],
  },
  escape: {
    chapter: 6,
    number: "6-1",
    title: "escape",
    summary: "You survive the furnace and bring more chaos to Heaven.",
    location: "Heaven",
    locationTitle: "TUSHITA PALACE",
    background: "heaven_furnace",
    characters: ["wukong", "erlang", "laojun"],
    next: "palm",
    moments: [
      {
        type: "lines",
        lines: [{ type: "narration", text: "You have gained a reputation among the Heavenly Court." }],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "Jade Emperor",
            text: "The gall of the hellish monkey! He must be subdued immediately. Send for my nephew, the Illustrious Sage.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "unlock", character: "erlang" }] },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "The Illustrious Sage arrives with his Heavenly Hound. You change into a sparrow, a fish, a temple. Each time, he finds you.",
          },
        ],
      },
      {
        type: "information",
        text: "Erlang's third eye sees through every disguise. It is the one thing your transformations cannot beat.",
      },
      { type: "lines", lines: [{ type: "unlock", character: "laojun" }] },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "From the clouds, Taishang Laojun drops his diamond snare on your head. You are captured.",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "No blade in Heaven can cut you. So Laojun seals you inside his Eight Trigrams Furnace to burn you away.",
          },
        ],
      },
      {
        type: "information",
        text: "The Eight Trigrams Furnace refines elixirs of immortality. Its fire can reduce anything to ash.",
      },
      { type: "lines", lines: [{ type: "narration", text: "[49 days pass]" }] },
      {
        type: "branch",
        flag: "immune", // set in Scene 5-2 by eating the pearls
        ifTrue: [
          { type: "narration", text: "The fire cannot touch you. The pearls you ate at the banquet were Laojun's elixirs of immortality." },
        ],
        ifFalse: [
          { type: "narration", text: "The sweet drink did nothing to protect you. The fire burns hotter each day, until there is nothing left of you to burn." },
        ],
        ifFalseTo: "ending6_immortalized",
      },
      {
        type: "interact",
        objects: [
          {
            label: "Push open the furnace lid",
            result: [
              {
                type: "narration",
                text: "You burst out. The smoke has turned your eyes a fiery gold, and now you can see through anything too.",
              },
            ],
          },
        ],
        mode: "explore",
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "You fight your way to the doors of the Jade Emperor's hall. No one in Heaven can stop you.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "dialogue", speaker: "Jade Emperor", text: "Send for the Buddha." }] },
    ],
  },
  palm: {
    chapter: 6,
    number: "6-2",
    title: "palm",
    summary: "The Buddha captures you, and offers you a wager.",
    location: "Heaven",
    locationTitle: "THE BUDDHA'S PALM",
    background: "heaven_palm",
    characters: ["wukong", "buddha"],
    moments: [
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "The Buddha arrives from the Western Paradise. He is so vast that the clouds part around him, yet his voice is quiet.",
          },
        ],
      },
      { type: "lines", lines: [{ type: "unlock", character: "buddha" }] },
      {
        type: "lines",
        lines: [{ type: "dialogue", speaker: "The Buddha", text: "Why do you want the throne of Heaven?" }],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "You",
            text: "The Jade Emperor hands out titles that mean nothing. I can do better than that.",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "dialogue",
            speaker: "The Buddha",
            text: "Then let us make a wager. If you can leap out of my palm, the throne is yours. If you cannot, you return to earth and accept your place.",
          },
        ],
      },
      {
        type: "lines",
        lines: [
          {
            type: "narration",
            text: "You consider the terms. He chose the contest. He chose the prize. He chose what failure means.",
          },
        ],
      },
      {
        type: "information",
        text: "The Buddha dwells outside and above Heaven's court. Heaven turns to him only when its own power has run out.",
      },
      {
        type: "decision",
        choices: [
          {
            text: "Accept the wager. You've mastered the Cloud Somersault, which means you can escape.",
            to: "ending8_banished",
            result: [
              {
                type: "narration",
                text: "You leap to the edge of the world, where five pink pillars stand. You write your name on one, and leap back.",
              },
              { type: "narration", text: "The Buddha opens his hand. Your name is written on his finger." },
            ],
          },
          {
            text: "Decline the wager. A contest he designed is no contest at all.",
            to: "ending7_subversive",
            result: [
              {
                type: "narration",
                text: "You sit down in the middle of his palm. With no wager, there is nothing to lose, and nothing for him to win.",
              },
              { type: "narration", text: "The Buddha's hand stays open." },
            ],
          },
        ],
      },
    ],
  },
};
