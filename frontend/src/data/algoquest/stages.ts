
import type { Stage } from "../../types/algoquest";

export const STAGES: Stage[] = [
  {
    id: "array-awakening",
    realmId: "kingdom-of-arrays",
    name: "Array Awakening",
    description:
      "Discover the ancient structure of arrays and learn how elements are stored and accessed.",
    order: 1,
    topic: "Array Fundamentals",
    questIds: [
      "meet-the-array-mentor",
      "first-array",
      "array-indexing",
    ],
    reward: {
      xp: 150,
      coins: 50,
    },
  },

  {
    id: "forest-of-elements",
    realmId: "kingdom-of-arrays",
    name: "Forest of Elements",
    description:
      "Explore the forest and master traversal and manipulation of array elements.",
    order: 2,
    topic: "Array Traversal",
    requiredStageId: "array-awakening",
    questIds: [
      "forest-exploration",
      "element-hunter",
      "array-reversal",
    ],
    reward: {
      xp: 250,
      coins: 75,
    },
  },

  {
    id: "searchers-trial",
    realmId: "kingdom-of-arrays",
    name: "Searcher's Trial",
    description:
      "Find hidden treasures using linear search and binary search.",
    order: 3,
    topic: "Searching Algorithms",
    requiredStageId: "forest-of-elements",
    questIds: [
      "linear-search-trial",
      "binary-search-trial",
    ],
    reward: {
      xp: 350,
      coins: 100,
    },
  },

  {
    id: "two-pointer-temple",
    realmId: "kingdom-of-arrays",
    name: "Two Pointer Temple",
    description:
      "Enter the ancient temple and solve problems using two pointers and sliding windows.",
    order: 4,
    topic: "Two Pointers",
    requiredStageId: "searchers-trial",
    questIds: [
      "two-pointer-challenge",
      "sliding-window-challenge",
    ],
    reward: {
      xp: 450,
      coins: 125,
    },
  },

  {
    id: "guardian-of-arrays",
    realmId: "kingdom-of-arrays",
    name: "Guardian of Arrays",
    description:
      "Face the guardian and demonstrate your mastery of arrays.",
    order: 5,
    topic: "Array Mastery",
    requiredStageId: "two-pointer-temple",
    questIds: [
      "array-guardian-boss",
    ],
    reward: {
      xp: 750,
      coins: 250,
      unlockRealmId: "sorting-wilds",
    },
    bossQuestId: "array-guardian-boss",
  },
];
