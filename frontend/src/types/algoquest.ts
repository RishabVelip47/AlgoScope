
/* =========================================
   ALGOQUEST - CORE GAME TYPES
========================================= */

// All playable realms in the game.

export type RealmId =
  | "hub"
  | "kingdom-of-arrays"
  | "sorting-wilds"
  | "cyber-nexus"
  | "titan-highlands"
  | "quantum-frontier";

export type RealmTheme =
  | "fantasy"
  | "enchanted"
  | "cyberpunk"
  | "mountain"
  | "cosmic";

export type RealmStatus = "locked" | "unlocked" | "completed";


// =========================================
// REALM
// =========================================

export interface Realm {
  id: RealmId;
  name: string;
  description: string;
  theme: RealmTheme;

  difficulty: "beginner" | "intermediate" | "advanced";

  topics: string[];

  requiredLevel: number;

  stages: string[];

  environment: {
    background: string;
    fogColor: string;
    ambientColor: string;
    lighting: "warm" | "cool" | "neutral";
  };
}


// =========================================
// STAGE
// =========================================

export type StageStatus =
  | "locked"
  | "available"
  | "in-progress"
  | "completed";

export interface Stage {
  id: string;
  realmId: RealmId;

  name: string;
  description: string;

  order: number;

  topic: string;

  requiredStageId?: string;

  questIds: string[];

  reward: Reward;

  bossQuestId?: string;
}


// =========================================
// QUEST
// =========================================

export type QuestType =
  | "main"
  | "side"
  | "daily"
  | "boss";

export type QuestStatus =
  | "locked"
  | "available"
  | "in-progress"
  | "completed";

export interface QuestObjective {
  id: string;
  description: string;
  requiredAmount: number;
}

export interface Quest {
  id: string;

  realmId: RealmId;
  stageId: string;

  title: string;
  description: string;

  type: QuestType;

  objectives: QuestObjective[];

  challengeId?: string;

  giverNpcId?: string;

  reward: Reward;

  requiredQuestIds?: string[];
}


// =========================================
// REWARDS
// =========================================

export interface Reward {
  xp: number;
  coins: number;

  achievementId?: string;

  unlockRealmId?: RealmId;

  unlockStageId?: string;
}


// =========================================
// NPC
// =========================================

export type NPCType =
  | "mentor"
  | "quest-giver"
  | "merchant"
  | "guide"
  | "guardian";

export interface NPC {
  id: string;

  name: string;
  title: string;

  realmId: RealmId;

  type: NPCType;

  description: string;

  dialogueIds: string[];

  questIds?: string[];

  position: [number, number, number];
}


// =========================================
// DIALOGUE
// =========================================

export interface DialogueOption {
  id: string;
  text: string;
  nextDialogueId?: string;
  action?: "accept-quest" | "open-shop" | "show-hint";
}

export interface Dialogue {
  id: string;
  npcId: string;

  text: string;

  options?: DialogueOption[];
}


// =========================================
// PLAYER PROGRESSION
// =========================================

export interface PlayerProgress {
  level: number;
  xp: number;
  coins: number;

  unlockedRealmIds: RealmId[];

  completedQuestIds: string[];
  completedStageIds: string[];

  unlockedAchievementIds: string[];

  currentRealmId: RealmId;
  currentStageId: string | null;
}


// =========================================
// ACHIEVEMENTS
// =========================================

export interface Achievement {
  id: string;

  name: string;
  description: string;

  icon: string;

  reward: Reward;
}
