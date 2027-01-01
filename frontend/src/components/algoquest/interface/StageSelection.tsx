
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  CheckCircle2,
  Play,
  Star,
  Coins,
  X,
  Crown,
} from "lucide-react";

import { STAGES } from "../../../data/algoquest/stages";
import { useGameStore } from "../../../store/algoquest/gameStore";
import type { RealmId } from "../../../types/algoquest";

interface StageSelectionProps {
  realmId: RealmId;
  onClose: () => void;
  onStartStage: (stageId: string) => void;
}

export default function StageSelection({
  realmId,
  onClose,
  onStartStage,
}: StageSelectionProps) {
  const [selectedStageId, setSelectedStageId] = useState<string | null>(
    null
  );

  const unlockedStageIds = useGameStore(
    (state) => state.unlockedStageIds
  );

  const completedStageIds = useGameStore(
    (state) => state.player.completedStageIds
  );

  const currentStageId = useGameStore(
    (state) => state.currentStageId
  );

  const selectStage = useGameStore(
    (state) => state.selectStage
  );

  const realmStages = STAGES
    .filter((stage) => stage.realmId === realmId)
    .sort((a, b) => a.order - b.order);

  const selectedStage =
    realmStages.find((stage) => stage.id === selectedStageId) ??
    realmStages.find((stage) => stage.id === currentStageId) ??
    realmStages.find((stage) =>
      unlockedStageIds.includes(stage.id)
    ) ??
    realmStages[0];

  const completedCount = realmStages.filter((stage) =>
    completedStageIds.includes(stage.id)
  ).length;

  const progress = realmStages.length
    ? (completedCount / realmStages.length) * 100
    : 0;

 function handleStart() {
  if (!selectedStage) return;

  if (!unlockedStageIds.includes(selectedStage.id)) return;

  const success = selectStage(selectedStage.id);

  if (success) {
    onStartStage(selectedStage.id);
  }
}

  return (
    <motion.div
      className="aq-stage-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.section
        className="aq-stage-window"
        initial={{ opacity: 0, scale: 0.92, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 25 }}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="aq-stage-header">
          <div>
            <span className="aq-stage-eyebrow">
              REALM PROGRESSION
            </span>
            <h2>Choose Your Stage</h2>
            <p>Every challenge brings you closer to mastery.</p>
          </div>

          <button
            className="aq-stage-close"
            onClick={onClose}
            aria-label="Close stage selection"
          >
            <X size={20} />
          </button>
        </header>

        <div className="aq-stage-progress">
          <div className="aq-stage-progress-label">
            <span>REALM COMPLETION</span>
            <strong>{completedCount}/{realmStages.length}</strong>
          </div>

          <div className="aq-stage-progress-track">
            <div
              className="aq-stage-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="aq-stage-layout">
          <div className="aq-stage-list">
            {realmStages.map((stage) => {
              const unlocked = unlockedStageIds.includes(stage.id);
              const completed = completedStageIds.includes(stage.id);
              const isSelected = selectedStage?.id === stage.id;
              const isBoss = Boolean(stage.bossQuestId);

              return (
                <button
                  key={stage.id}
                  className={`aq-stage-node ${
                    isSelected ? "selected" : ""
                  } ${completed ? "completed" : ""} ${
                    !unlocked ? "locked" : ""
                  }`}
                  disabled={!unlocked}
                  onClick={() => setSelectedStageId(stage.id)}
                >
                  <span className="aq-stage-node-icon">
                    {!unlocked ? (
                      <Lock size={19} />
                    ) : completed ? (
                      <CheckCircle2 size={20} />
                    ) : isBoss ? (
                      <Crown size={20} />
                    ) : (
                      <Star size={19} />
                    )}
                  </span>

                  <span className="aq-stage-node-info">
                    <strong>{stage.name}</strong>
                    <small>
                      STAGE {stage.order}
                      {isBoss ? " · BOSS" : ""}
                    </small>
                  </span>

                  <span className="aq-stage-node-status">
                    {completed
                      ? "COMPLETED"
                      : unlocked
                        ? "AVAILABLE"
                        : "LOCKED"}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {selectedStage && (
              <motion.div
                key={selectedStage.id}
                className="aq-stage-details"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
              >
                <span className="aq-stage-detail-eyebrow">
                  STAGE {selectedStage.order}
                  {selectedStage.bossQuestId ? " · BOSS ENCOUNTER" : ""}
                </span>

                <h3>{selectedStage.name}</h3>

                <p className="aq-stage-description">
                  {selectedStage.description}
                </p>

                <div className="aq-stage-topic">
                  <span>LEARNING TOPIC</span>
                  <strong>{selectedStage.topic}</strong>
                </div>

                <div className="aq-stage-rewards">
                  <div>
                    <Star size={18} />
                    <span>
                      <strong>{selectedStage.reward.xp}</strong>
                      <small>XP REWARD</small>
                    </span>
                  </div>

                  <div>
                    <Coins size={18} />
                    <span>
                      <strong>{selectedStage.reward.coins}</strong>
                      <small>COINS</small>
                    </span>
                  </div>
                </div>

                <div className="aq-stage-quest-count">
                  {selectedStage.questIds.length} QUEST
                  {selectedStage.questIds.length === 1 ? "" : "S"} IN THIS STAGE
                </div>

                <button
                  className="aq-stage-start"
                  onClick={handleStart}
                >
                  {completedStageIds.includes(selectedStage.id)
                    ? "REPLAY STAGE"
                    : currentStageId === selectedStage.id
                      ? "CONTINUE STAGE"
                      : "BEGIN STAGE"}
                  <Play size={17} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </motion.div>
  );
}
