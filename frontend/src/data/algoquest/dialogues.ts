
import type { Dialogue } from "../../types/algoquest";

export const DIALOGUES: Dialogue[] = [

  // =========================================
  // ELDER ALDRIC - WIZARD MENTOR
  // =========================================

  {
    id: "aldric-introduction",
    npcId: "elder-aldric",
    text:
      "Ah, a new adventurer! Welcome to the Kingdom of Arrays. I am Elder Aldric, keeper of ancient knowledge. Every great algorithmist begins with a single element. Are you ready to begin your journey?",
    options: [
      {
        id: "aldric-start",
        text: "I am ready. Teach me!",
        nextDialogueId: "aldric-array-lesson",
      },
      {
        id: "aldric-question",
        text: "What exactly are arrays?",
        nextDialogueId: "aldric-array-explanation",
      },
    ],
  },

  {
    id: "aldric-array-lesson",
    npcId: "elder-aldric",
    text:
      "Excellent! Your first lesson is simple. An array stores multiple elements in an ordered collection. Each element has an index, and in most programming languages, indexing begins at zero. Let us put this knowledge to the test!",
    options: [
      {
        id: "aldric-accept-first-quest",
        text: "I accept my first quest!",
        action: "accept-quest",
      },
      {
        id: "aldric-more-info",
        text: "Tell me more about indexing.",
        nextDialogueId: "aldric-array-explanation",
      },
    ],
  },

  {
    id: "aldric-array-explanation",
    npcId: "elder-aldric",
    text:
      "Imagine a row of magical storage boxes. Each box holds one value, and every box has a numbered position. That is the essence of an array! For example, in [10, 20, 30], the element 10 is at index 0.",
    options: [
      {
        id: "aldric-understood",
        text: "I understand. Let's begin!",
        nextDialogueId: "aldric-array-lesson",
      },
      {
        id: "aldric-exit",
        text: "I will return later.",
      },
    ],
  },

  {
    id: "aldric-quest-hint",
    npcId: "elder-aldric",
    text:
      "Remember, young adventurer: understand the problem before writing your algorithm. Look carefully at the input, output and constraints. The answer often reveals itself.",
    options: [
      {
        id: "aldric-hint-exit",
        text: "Thank you, master.",
      },
    ],
  },


  // =========================================
  // CAPTAIN THERON - QUEST GIVER
  // =========================================

  {
    id: "theron-introduction",
    npcId: "captain-theron",
    text:
      "Halt, adventurer! I am Captain Theron, commander of the Royal Guard. The kingdom needs capable minds. Strength alone cannot defeat the challenges ahead. Show me your skills!",
    options: [
      {
        id: "theron-training",
        text: "I am ready for training.",
        nextDialogueId: "theron-training",
      },
      {
        id: "theron-boss",
        text: "What threatens this kingdom?",
        nextDialogueId: "theron-boss-warning",
      },
    ],
  },

  {
    id: "theron-training",
    npcId: "captain-theron",
    text:
      "Good! Your training begins with searching. Hidden among these elements is a target you must find. Learn to examine each position carefully. Complete your assignment and return to me.",
    options: [
      {
        id: "theron-accept-training",
        text: "Give me the challenge!",
        action: "accept-quest",
      },
      {
        id: "theron-hint",
        text: "I need a hint first.",
        action: "show-hint",
      },
    ],
  },

  {
    id: "theron-boss-warning",
    npcId: "captain-theron",
    text:
      "An ancient guardian watches over the final temple. It tests every skill an adventurer has learned. Searching, traversing, and solving puzzles will all be necessary. Do not approach it unprepared!",
    options: [
      {
        id: "theron-ready",
        text: "I will prepare myself.",
      },
    ],
  },


  // =========================================
  // ELARA - MERCHANT
  // =========================================

  {
    id: "elara-introduction",
    npcId: "merchant-elara",
    text:
      "Well, hello there, traveller! Looking for something useful? I'm Elara. I trade in rare treasures, curious puzzles and knowledge. Sometimes the best rewards are hidden in optional adventures!",
    options: [
      {
        id: "elara-shop",
        text: "Show me your shop.",
        nextDialogueId: "elara-shop",
      },
      {
        id: "elara-secret",
        text: "Do you have any secret challenges?",
        nextDialogueId: "elara-secret-challenge",
      },
    ],
  },

  {
    id: "elara-shop",
    npcId: "merchant-elara",
    text:
      "My shelves hold many useful things. Coins can buy special rewards, but remember: a clever mind is worth more than any treasure!",
    options: [
      {
        id: "elara-open-shop",
        text: "Open the shop.",
        action: "open-shop",
      },
      {
        id: "elara-shop-exit",
        text: "Maybe another time.",
      },
    ],
  },

  {
    id: "elara-secret-challenge",
    npcId: "merchant-elara",
    text:
      "Between you and me, I have heard rumours of hidden indexing puzzles. Solve them and I might have something special for you. Interested?",
    options: [
      {
        id: "elara-accept-secret",
        text: "I love a challenge!",
        action: "accept-quest",
      },
      {
        id: "elara-secret-exit",
        text: "I will think about it.",
      },
    ],
  },
];


// =========================================
// DIALOGUE HELPER FUNCTIONS
// =========================================

export const getDialogueById = (id: string) =>
  DIALOGUES.find((dialogue) => dialogue.id === id);

export const getDialoguesByNPC = (npcId: string) =>
  DIALOGUES.filter((dialogue) => dialogue.npcId === npcId);

export const getNPCStartingDialogue = (npcId: string) =>
  DIALOGUES.find(
    (dialogue) =>
      dialogue.npcId === npcId &&
      dialogue.id.endsWith("introduction")
  );
