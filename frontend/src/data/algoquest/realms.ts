
import type { Realm } from "../../types/algoquest";

export const REALMS: Realm[] = [
  {
    id: "kingdom-of-arrays",
    name: "Kingdom of Arrays",
    description:
      "An ancient kingdom where the foundations of algorithms are hidden within forgotten temples.",
    theme: "fantasy",
    difficulty: "beginner",
    topics: [
      "Arrays",
      "Linear Search",
      "Binary Search",
      "Two Pointers",
      "Sliding Window",
    ],
    requiredLevel: 1,
    stages: [
      "array-awakening",
      "forest-of-elements",
      "searchers-trial",
      "two-pointer-temple",
      "guardian-of-arrays",
    ],
    environment: {
      background: "#101a25",
      fogColor: "#9bbd9c",
      ambientColor: "#b9d9b0",
      lighting: "warm",
    },
  },

  {
    id: "sorting-wilds",
    name: "The Sorting Wilds",
    description:
      "An enchanted wilderness where chaotic elements must be brought into order.",
    theme: "enchanted",
    difficulty: "beginner",
    topics: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort",
      "Quick Sort",
    ],
    requiredLevel: 3,
    stages: [
      "forgotten-grove",
      "bubble-stream",
      "selection-ruins",
      "merge-tree",
      "sorting-guardian",
    ],
    environment: {
      background: "#101827",
      fogColor: "#497c68",
      ambientColor: "#78d6a5",
      lighting: "cool",
    },
  },

  {
    id: "cyber-nexus",
    name: "Cyber Nexus",
    description:
      "A futuristic digital civilization powered by data structures and intelligent machines.",
    theme: "cyberpunk",
    difficulty: "intermediate",
    topics: [
      "Stacks",
      "Queues",
      "Hash Maps",
      "Heaps",
    ],
    requiredLevel: 6,
    stages: [
      "neon-entry",
      "stack-tower",
      "queue-district",
      "hash-laboratory",
      "cyber-guardian",
    ],
    environment: {
      background: "#080c20",
      fogColor: "#222b69",
      ambientColor: "#5ceaff",
      lighting: "cool",
    },
  },

  {
    id: "titan-highlands",
    name: "Titan Highlands",
    description:
      "An ancient mountainous realm filled with enormous trees, forgotten fortresses and powerful guardians.",
    theme: "mountain",
    difficulty: "intermediate",
    topics: [
      "Binary Trees",
      "BST",
      "Tree Traversals",
      "AVL Trees",
    ],
    requiredLevel: 10,
    stages: [
      "highland-arrival",
      "tree-of-knowledge",
      "traversal-path",
      "balanced-fortress",
      "titan-guardian",
    ],
    environment: {
      background: "#141d2c",
      fogColor: "#8ca7b9",
      ambientColor: "#b2d7eb",
      lighting: "neutral",
    },
  },

  {
    id: "quantum-frontier",
    name: "Quantum Frontier",
    description:
      "The final frontier: a mysterious cosmic dimension governed by interconnected systems and complex decisions.",
    theme: "cosmic",
    difficulty: "advanced",
    topics: [
      "Graphs",
      "BFS",
      "DFS",
      "Dijkstra",
      "Dynamic Programming",
    ],
    requiredLevel: 15,
    stages: [
      "cosmic-arrival",
      "network-of-worlds",
      "shortest-path",
      "quantum-labyrinth",
      "final-guardian",
    ],
    environment: {
      background: "#090719",
      fogColor: "#30205c",
      ambientColor: "#ad82ff",
      lighting: "cool",
    },
  },
];

export const getRealmById = (id: string) =>
  REALMS.find((realm) => realm.id === id);

export const getRealmByStageId = (stageId: string) =>
  REALMS.find((realm) => realm.stages.includes(stageId));
