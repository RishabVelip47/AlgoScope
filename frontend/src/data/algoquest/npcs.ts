
import type { NPC } from "../../types/algoquest";

export const NPCS: NPC[] = [
  {
    id: "elder-aldric",
    name: "Elder Aldric",
    title: "Keeper of Knowledge",
    realmId: "kingdom-of-arrays",
    type: "mentor",
    description:
      "An ancient wizard who has spent centuries studying the secrets of algorithms. He guides new adventurers.",
    dialogueIds: [
      "aldric-introduction",
      "aldric-array-lesson",
      "aldric-quest-hint",
    ],
    questIds: [
      "meet-the-array-mentor",
      "first-array",
      "forest-exploration",
      "binary-search-trial",
    ],
    position: [-3, 0, 2],
  },

  {
    id: "captain-theron",
    name: "Captain Theron",
    title: "Commander of the Royal Guard",
    realmId: "kingdom-of-arrays",
    type: "quest-giver",
    description:
      "A brave knight responsible for protecting the kingdom and testing the abilities of new adventurers.",
    dialogueIds: [
      "theron-introduction",
      "theron-training",
      "theron-boss-warning",
    ],
    questIds: [
      "element-hunter",
      "linear-search-trial",
      "two-pointer-challenge",
      "array-guardian-boss",
    ],
    position: [3, 0, 1],
  },

  {
    id: "merchant-elara",
    name: "Elara",
    title: "Wandering Merchant",
    realmId: "kingdom-of-arrays",
    type: "merchant",
    description:
      "A travelling merchant who trades rare items and knows many hidden challenges.",
    dialogueIds: [
      "elara-introduction",
      "elara-shop",
      "elara-secret-challenge",
    ],
    questIds: [
      "array-indexing",
      "sliding-window-challenge",
    ],
    position: [1, 0, -3],
  },
];

export const getNPCById = (id: string) =>
  NPCS.find((npc) => npc.id === id);

export const getNPCsByRealm = (realmId: string) =>
  NPCS.filter((npc) => npc.realmId === realmId);

export const getNPCByQuest = (questId: string) =>
  NPCS.find((npc) => npc.questIds?.includes(questId));
