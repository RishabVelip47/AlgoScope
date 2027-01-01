
import type { Quest } from "../../types/algoquest";

export const QUESTS: Quest[] = [

  // =========================================
  // STAGE 1 - ARRAY AWAKENING
  // =========================================

  {
    id: "meet-the-array-mentor",
    realmId: "kingdom-of-arrays",
    stageId: "array-awakening",
    title: "The Ancient Mentor",
    description:
      "Meet Elder Aldric and discover the secrets of the ancient array system.",
    type: "main",

    objectives: [
      {
        id: "meet-mentor",
        description: "Speak with Elder Aldric",
        requiredAmount: 1,
      },
    ],

    giverNpcId: "elder-aldric",

    reward: {
      xp: 50,
      coins: 20,
    },
  },

  {
    id: "first-array",
    realmId: "kingdom-of-arrays",
    stageId: "array-awakening",
    title: "Your First Array",
    description:
      "Learn how arrays store multiple elements in a single structure.",
    type: "main",

    objectives: [
      {
        id: "understand-array",
        description: "Complete the array fundamentals lesson",
        requiredAmount: 1,
      },
      {
        id: "create-array",
        description: "Create your first array",
        requiredAmount: 1,
      },
    ],

    challengeId: "array-fundamentals-01",
    giverNpcId: "elder-aldric",

    reward: {
      xp: 100,
      coins: 30,
    },

    requiredQuestIds: [
      "meet-the-array-mentor",
    ],
  },

  {
    id: "array-indexing",
    realmId: "kingdom-of-arrays",
    stageId: "array-awakening",
    title: "The Lost Index",
    description:
      "Find hidden treasures by accessing the correct array positions.",
    type: "side",

    objectives: [
      {
        id: "index-elements",
        description: "Solve 3 array indexing questions",
        requiredAmount: 3,
      },
    ],

    challengeId: "array-indexing-01",
    giverNpcId: "merchant-elara",

    reward: {
      xp: 75,
      coins: 40,
    },
  },


  // =========================================
  // STAGE 2 - FOREST OF ELEMENTS
  // =========================================

  {
    id: "forest-exploration",
    realmId: "kingdom-of-arrays",
    stageId: "forest-of-elements",
    title: "Into the Forest",
    description:
      "Explore the enchanted forest and learn to traverse arrays.",
    type: "main",

    objectives: [
      {
        id: "learn-traversal",
        description: "Complete the array traversal lesson",
        requiredAmount: 1,
      },
    ],

    challengeId: "array-traversal-01",
    giverNpcId: "elder-aldric",

    reward: {
      xp: 100,
      coins: 30,
    },
  },

  {
    id: "element-hunter",
    realmId: "kingdom-of-arrays",
    stageId: "forest-of-elements",
    title: "The Element Hunter",
    description:
      "Search through the forest to locate specific elements.",
    type: "side",

    objectives: [
      {
        id: "find-elements",
        description: "Find 5 target elements",
        requiredAmount: 5,
      },
    ],

    challengeId: "array-search-01",
    giverNpcId: "captain-theron",

    reward: {
      xp: 125,
      coins: 50,
    },
  },

  {
    id: "array-reversal",
    realmId: "kingdom-of-arrays",
    stageId: "forest-of-elements",
    title: "The Reversal Spell",
    description:
      "Restore the ancient sequence by reversing an array.",
    type: "main",

    objectives: [
      {
        id: "reverse-array",
        description: "Successfully reverse an array",
        requiredAmount: 1,
      },
    ],

    challengeId: "array-reversal-01",
    giverNpcId: "elder-aldric",

    reward: {
      xp: 150,
      coins: 45,
    },

    requiredQuestIds: [
      "forest-exploration",
    ],
  },


  // =========================================
  // STAGE 3 - SEARCHER'S TRIAL
  // =========================================

  {
    id: "linear-search-trial",
    realmId: "kingdom-of-arrays",
    stageId: "searchers-trial",
    title: "The Linear Search Trial",
    description:
      "Find a hidden artifact by examining elements one by one.",
    type: "main",

    objectives: [
      {
        id: "linear-search",
        description: "Successfully implement linear search",
        requiredAmount: 1,
      },
    ],

    challengeId: "linear-search-01",
    giverNpcId: "captain-theron",

    reward: {
      xp: 175,
      coins: 50,
    },
  },

  {
    id: "binary-search-trial",
    realmId: "kingdom-of-arrays",
    stageId: "searchers-trial",
    title: "The Binary Search Mystery",
    description:
      "Use the power of divide and conquer to locate the hidden artifact.",
    type: "main",

    objectives: [
      {
        id: "binary-search",
        description: "Successfully solve a binary search challenge",
        requiredAmount: 1,
      },
    ],

    challengeId: "binary-search-01",
    giverNpcId: "elder-aldric",

    reward: {
      xp: 200,
      coins: 60,
    },

    requiredQuestIds: [
      "linear-search-trial",
    ],
  },


  // =========================================
  // STAGE 4 - TWO POINTER TEMPLE
  // =========================================

  {
    id: "two-pointer-challenge",
    realmId: "kingdom-of-arrays",
    stageId: "two-pointer-temple",
    title: "The Twin Guardians",
    description:
      "Master the two-pointer technique to defeat the temple guardians.",
    type: "main",

    objectives: [
      {
        id: "two-pointer",
        description: "Solve a two-pointer problem",
        requiredAmount: 1,
      },
    ],

    challengeId: "two-pointers-01",
    giverNpcId: "captain-theron",

    reward: {
      xp: 225,
      coins: 70,
    },
  },

  {
    id: "sliding-window-challenge",
    realmId: "kingdom-of-arrays",
    stageId: "two-pointer-temple",
    title: "The Moving Window",
    description:
      "Discover the sliding-window technique and solve the temple puzzle.",
    type: "side",

    objectives: [
      {
        id: "sliding-window",
        description: "Solve a sliding-window problem",
        requiredAmount: 1,
      },
    ],

    challengeId: "sliding-window-01",
    giverNpcId: "elder-aldric",

    reward: {
      xp: 200,
      coins: 65,
    },
  },


  // =========================================
  // STAGE 5 - GUARDIAN OF ARRAYS
  // =========================================

  {
    id: "array-guardian-boss",
    realmId: "kingdom-of-arrays",
    stageId: "guardian-of-arrays",
    title: "The Array Guardian",
    description:
      "Face the ancient guardian. Prove your mastery of arrays and earn the right to enter the Sorting Wilds.",
    type: "boss",

    objectives: [
      {
        id: "defeat-guardian",
        description: "Complete the final array mastery challenge",
        requiredAmount: 1,
      },
    ],

    challengeId: "array-guardian-boss-01",
    giverNpcId: "captain-theron",

    reward: {
      xp: 500,
      coins: 250,
      achievementId: "array-master",
      unlockRealmId: "sorting-wilds",
    },

    requiredQuestIds: [
      "linear-search-trial",
      "binary-search-trial",
      "two-pointer-challenge",
    ],
  },
];


// =========================================
// HELPER FUNCTIONS
// =========================================

export const getQuestById = (id: string) =>
  QUESTS.find((quest) => quest.id === id);

export const getQuestsByStage = (stageId: string) =>
  QUESTS.filter((quest) => quest.stageId === stageId);

export const getQuestsByRealm = (realmId: string) =>
  QUESTS.filter((quest) => quest.realmId === realmId);

export const getQuestsByNPC = (npcId: string) =>
  QUESTS.filter((quest) => quest.giverNpcId === npcId);
