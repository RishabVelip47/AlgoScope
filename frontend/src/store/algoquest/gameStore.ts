
import { create } from "zustand";
import { STAGES } from "../../data/algoquest/stages";
import type {
  PlayerProgress,
  RealmId,
  Reward,
} from "../../types/algoquest";

import { REALMS } from "../../data/algoquest/realms";

interface GameStore {
  // Player information
  player: PlayerProgress;

  // Current game location
  currentRealmId: RealmId;
  currentStageId: string | null;

  // Progress tracking
  unlockedStageIds: string[];
  completedRealmIds: RealmId[];

  // Player actions
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;

  acceptedQuestIds: string[];

  // Realm actions
  selectRealm: (realmId: RealmId) => boolean;
  unlockRealm: (realmId: RealmId) => void;
  completeRealm: (realmId: RealmId) => void;

  // Stage actions
  selectStage: (stageId: string) => boolean;
  unlockStage: (stageId: string) => void;
  completeStage: (stageId: string) => void;

  // Quest actions
  acceptQuest: (questId: string) => void;
  completeQuest: (questId: string, reward: Reward) => void;

  // Utility
  resetGame: () => void;
}

const initialPlayer: PlayerProgress = {
  level: 1,
  xp: 0,
  coins: 100,

  unlockedRealmIds: ["kingdom-of-arrays"],

  completedQuestIds: [],
  completedStageIds: [],

  unlockedAchievementIds: [],

  currentRealmId: "kingdom-of-arrays",
  currentStageId: null,
};

const initialStages = [
  "array-awakening",
];

export const useGameStore = create<GameStore>((set, get) => ({
  player: initialPlayer,

  currentRealmId: "kingdom-of-arrays",
  currentStageId: null,
  acceptedQuestIds: [],
  unlockedStageIds: initialStages,
  completedRealmIds: [],

  // =====================================
  // PLAYER PROGRESSION
  // =====================================

  addXP: (amount) => {
    if (amount <= 0) return;

    set((state) => {
      const totalXP = state.player.xp + amount;

      const newLevel = Math.floor(totalXP / 1000) + 1;

      return {
        player: {
          ...state.player,
          xp: totalXP,
          level: newLevel,
        },
      };
    });
  },

  addCoins: (amount) => {
    if (amount <= 0) return;

    set((state) => ({
      player: {
        ...state.player,
        coins: state.player.coins + amount,
      },
    }));
  },

  // =====================================
  // REALM MANAGEMENT
  // =====================================

  
selectRealm: (realmId) => {
  const state = get();

  const realm = REALMS.find((item) => item.id === realmId);

  if (!realm) return false;

  const alreadyUnlocked =
    state.player.unlockedRealmIds.includes(realmId);

  const meetsLevelRequirement =
    state.player.level >= realm.requiredLevel;

  // Prevent entering locked realms.
  if (!alreadyUnlocked && !meetsLevelRequirement) {
    return false;
  }

  set({
    currentRealmId: realmId,
    currentStageId: null,

    player: {
      ...state.player,

      currentRealmId: realmId,
      currentStageId: null,

      // Automatically unlock when the required level is reached.
      unlockedRealmIds: alreadyUnlocked
        ? state.player.unlockedRealmIds
        : [...state.player.unlockedRealmIds, realmId],
    },
  });

  return true;
},


  unlockRealm: (realmId) => {
    set((state) => {
      if (state.player.unlockedRealmIds.includes(realmId)) {
        return state;
      }

      return {
        player: {
          ...state.player,
          unlockedRealmIds: [
            ...state.player.unlockedRealmIds,
            realmId,
          ],
        },
      };
    });
  },

  completeRealm: (realmId) => {
    set((state) => {
      if (state.completedRealmIds.includes(realmId)) {
        return state;
      }

      const currentIndex = REALMS.findIndex(
        (realm) => realm.id === realmId
      );

      const nextRealm = REALMS[currentIndex + 1];

      return {
        completedRealmIds: [
          ...state.completedRealmIds,
          realmId,
        ],

        player: {
          ...state.player,
          unlockedRealmIds: nextRealm
            ? Array.from(
                new Set([
                  ...state.player.unlockedRealmIds,
                  nextRealm.id,
                ])
              )
            : state.player.unlockedRealmIds,
        },
      };
    });
  },

  // =====================================
  // STAGE MANAGEMENT
  // =====================================

  selectStage: (stageId) => {
    const state = get();

    if (!state.unlockedStageIds.includes(stageId)) {
      return false;
    }

    const realm = REALMS.find((item) =>
      item.stages.includes(stageId)
    );

    if (!realm) return false;

    if (!state.player.unlockedRealmIds.includes(realm.id)) {
      return false;
    }

    set({
      currentRealmId: realm.id,
      currentStageId: stageId,

      player: {
        ...state.player,
        currentRealmId: realm.id,
        currentStageId: stageId,
      },
    });

    return true;
  },

  unlockStage: (stageId) => {
    set((state) => {
      if (state.unlockedStageIds.includes(stageId)) {
        return state;
      }

      return {
        unlockedStageIds: [
          ...state.unlockedStageIds,
          stageId,
        ],
      };
    });
  },

  
completeStage: (stageId) => {
  const state = get();

  // Prevent duplicate completion and rewards.
  if (state.player.completedStageIds.includes(stageId)) {
    return;
  }

  const stage = STAGES.find((item) => item.id === stageId);

  if (!stage) return;

  // All quests in this stage must be completed first.
  const allQuestsCompleted = stage.questIds.every((questId) =>
    state.player.completedQuestIds.includes(questId)
  );

  if (!allQuestsCompleted) return;

  const realm = REALMS.find((item) =>
    item.stages.includes(stageId)
  );

  if (!realm) return;

  const stageIndex = realm.stages.indexOf(stageId);
  const nextStageId = realm.stages[stageIndex + 1];

  const totalXP = state.player.xp + stage.reward.xp;

  set({
    player: {
      ...state.player,
      xp: totalXP,
      level: Math.floor(totalXP / 1000) + 1,
      coins: state.player.coins + stage.reward.coins,

      completedStageIds: [
        ...state.player.completedStageIds,
        stageId,
      ],

      unlockedRealmIds: stage.reward.unlockRealmId
        ? Array.from(
            new Set([
              ...state.player.unlockedRealmIds,
              stage.reward.unlockRealmId,
            ])
          )
        : state.player.unlockedRealmIds,
    },

    unlockedStageIds: nextStageId
      ? Array.from(
          new Set([
            ...state.unlockedStageIds,
            nextStageId,
          ])
        )
      : state.unlockedStageIds,
  });
},


  // =====================================
  // QUEST MANAGEMENT
  // =====================================
  
  acceptQuest: (questId) => {
  set((state) => {
    if (
      state.acceptedQuestIds.includes(questId) ||
      state.player.completedQuestIds.includes(questId)
    ) {
      return state;
    }

    return {
      acceptedQuestIds: [
        ...state.acceptedQuestIds,
        questId,
      ],
    };
  });
},
  completeQuest: (questId, reward) => {
    const state = get();

    if (state.player.completedQuestIds.includes(questId)) {
      return;
    }

    set((currentState) => {
      const totalXP = currentState.player.xp + reward.xp;

      return {
        player: {
          ...currentState.player,

          xp: totalXP,
          level: Math.floor(totalXP / 1000) + 1,

          coins: currentState.player.coins + reward.coins,

          completedQuestIds: [
            ...currentState.player.completedQuestIds,
            questId,
          ],

          unlockedAchievementIds: reward.achievementId
            ? Array.from(
                new Set([
                  ...currentState.player.unlockedAchievementIds,
                  reward.achievementId,
                ])
              )
            : currentState.player.unlockedAchievementIds,

          unlockedRealmIds: reward.unlockRealmId
            ? Array.from(
                new Set([
                  ...currentState.player.unlockedRealmIds,
                  reward.unlockRealmId,
                ])
              )
            : currentState.player.unlockedRealmIds,
        },

        unlockedStageIds: reward.unlockStageId
          ? Array.from(
              new Set([
                ...currentState.unlockedStageIds,
                reward.unlockStageId,
              ])
            )
          : currentState.unlockedStageIds,
      };
    });
  },

  // =====================================
  // RESET
  // =====================================

  resetGame: () => {
    set({
      player: {
        ...initialPlayer,
        unlockedRealmIds: [...initialPlayer.unlockedRealmIds],
      },

      currentRealmId: "kingdom-of-arrays",
      currentStageId: null,
      acceptedQuestIds: [],
      unlockedStageIds: [...initialStages],
      completedRealmIds: [],
    });
  },
}));
