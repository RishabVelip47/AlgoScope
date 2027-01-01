import { STAGES } from "../data/algoquest/stages";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  X,
  Star,
} from "lucide-react";
import StageSelection from "../components/algoquest/interface/StageSelection";

// AUDIO SYSTEM
import { useGameAudio } from "../hooks/useGameAudio";
import AudioControls from "../components/algoquest/interface/AudioControls";

// GAME COMPONENTS
import QuestWorld from "../components/algoquest/world/QuestWorld";
import GameHUD from "../components/algoquest/interface/GameHUD";
import QuestSidebar, {
  type QuestTab,
} from "../components/algoquest/interface/QuestSidebar";
import PlayerProfile from "../components/algoquest/interface/PlayerProfile";

import "./AlgoQuest.css";

import { ArrowLeft, Lock } from "lucide-react";
import { REALMS } from "../data/algoquest/realms";
import type { RealmId } from "../types/algoquest";
import NPCDialogue from "../components/algoquest/interface/NPCDialogue";

import { NPCS } from "../data/algoquest/npcs";
import {
  DIALOGUES,
  getNPCStartingDialogue,
} from "../data/algoquest/dialogues";

import type { DialogueOption } from "../types/algoquest";

import { useGameStore } from "../store/algoquest/gameStore";
// ======================================================
// QUEST DATA
// TODO: Move quest definitions into a separate data file.
// Future additions: prerequisites, world IDs, XP, coins,
// challenge IDs, completion requirements and descriptions.
// ======================================================

const quests = [
  {
    title: "The First Steps",
    description: "Complete your first algorithm challenge.",
    reward: 100,
    difficulty: "EASY",
  },
  {
    title: "Sorting Initiate",
    description: "Solve three sorting challenges.",
    reward: 250,
    difficulty: "MEDIUM",
  },
  {
    title: "The Array Guardian",
    description: "Master the fundamentals of arrays.",
    reward: 400,
    difficulty: "HARD",
  },
];


// ======================================================
// MAIN GAME PAGE
// ======================================================

function AlgoQuest() {
  // ----------------------------------------------------
  // GAME STATE
  // ----------------------------------------------------
  
const [showStageMap, setShowStageMap] = useState(false);

const currentStageId = useGameStore(
  (state) => state.currentStageId
);

  const [activeTab, setActiveTab] = useState<QuestTab>("world");

  const [selectedWorld, setSelectedWorld] = useState<string | null>(null);

  const [completedQuests, setCompletedQuests] = useState<string[]>([]);
  const [activeNPCId, setActiveNPCId] = useState<string | null>(null);

const [activeDialogueId, setActiveDialogueId] = useState<string | null>(null);

const [interactionMessage, setInteractionMessage] = useState<string | null>(null);
  // TODO: Replace temporary player data with persistent
  // player progression using Zustand / backend storage.
  const player = useGameStore((state) => state.player);
const [viewMode, setViewMode] = useState<"hub" | "realm">("hub");

const currentRealmId = useGameStore(
  (state) => state.currentRealmId
);

const selectRealm = useGameStore(
  (state) => state.selectRealm
);

const selectedRealm = selectedWorld
  ? REALMS.find((realm) => {
      const worldMap: Record<string, RealmId> = {
        Arrays: "kingdom-of-arrays",
        Sorting: "sorting-wilds",
        Trees: "titan-highlands",
        Graphs: "quantum-frontier",
      };

      return realm.id === worldMap[selectedWorld];
    })
  : undefined;
  // ----------------------------------------------------
  // CENTRAL AUDIO CONTROLLER
  // ----------------------------------------------------

  const gameAudio = useGameAudio();

  const activeNPC =
  NPCS.find((npc) => npc.id === activeNPCId) ?? null;

const activeDialogue =
  DIALOGUES.find(
    (dialogue) => dialogue.id === activeDialogueId
  ) ?? null;

function handleNPCInteract(npcId: string) {
  const npc = NPCS.find((item) => item.id === npcId);

  if (!npc) return;

  const startingDialogue = getNPCStartingDialogue(npcId);

  if (!startingDialogue) return;

  gameAudio.playSound("click");

  setActiveNPCId(npcId);
  setActiveDialogueId(startingDialogue.id);
  setInteractionMessage(null);
}

function handleDialogueOption(option: DialogueOption) {
  if (option.nextDialogueId) {
    setActiveDialogueId(option.nextDialogueId);
    return;
  }

  if (option.action === "accept-quest" && activeNPC) {
    const store = useGameStore.getState();

    const questId = activeNPC.questIds?.find(
      (id) =>
        !store.acceptedQuestIds.includes(id) &&
        !store.player.completedQuestIds.includes(id)
    );

    if (questId) {
      store.acceptQuest(questId);

      setInteractionMessage(
        "Quest accepted! Check your quest journal."
      );
    } else {
      setInteractionMessage(
        "You have no new quests available from this character."
      );
    }

    gameAudio.playSound("questComplete");
    return;
  }

  if (option.action === "show-hint") {
    if (activeNPC?.id === "elder-aldric") {
      setActiveDialogueId("aldric-quest-hint");
    } else {
      setInteractionMessage("Ask your mentor for guidance.");
    }

    return;
  }

  if (option.action === "open-shop") {
    setInteractionMessage(
      "The merchant shop will be available in a future update."
    );
  }
}
function handleStartStage() {
  gameAudio.playSound("click");
  setShowStageMap(false);
  setActiveTab("world");
}
function handleCloseDialogue() {
  setActiveNPCId(null);
  setActiveDialogueId(null);
  setInteractionMessage(null);
}
  // ----------------------------------------------------
  // WORLD SELECTION
  // ----------------------------------------------------

  function handleWorldSelect(world: string) {
  gameAudio.playSound("portal");
  setSelectedWorld(world);
}

function handleEnterRealm() {
  if (!selectedRealm) return;

  // These environments have not been built yet.
  const availableRealms: RealmId[] = [
    "kingdom-of-arrays",
    "sorting-wilds",
    "cyber-nexus",
  ];

  if (!availableRealms.includes(selectedRealm.id)) {
    return;
  }

  const success = selectRealm(selectedRealm.id);

  if (!success) return;

  gameAudio.playSound("portal");

  setSelectedWorld(null);
  setViewMode("realm");
  setActiveTab("world");
}

function handleReturnToHub() {
  gameAudio.playSound("portal");
  setViewMode("hub");
  setActiveTab("world");
}
  // ----------------------------------------------------
  // QUEST COMPLETION
  // ----------------------------------------------------

  function handleCompleteQuest(title: string) {
    if (completedQuests.includes(title)) return;

    setCompletedQuests((previous) => [...previous, title]);

    // Play the quest completion reward sound.
    gameAudio.playSound("questComplete");

    // TODO: Connect actual challenge validation here.
    // A quest should only be completed after the player
    // successfully solves its associated coding challenge.
    //
    // TODO: Award XP and coins.
    // TODO: Check whether a new level has been unlocked.
    // TODO: Trigger achievement unlock notifications.
    // TODO: Save progression to persistent player storage.
  }

  // ----------------------------------------------------
  // NAVIGATION WITH SOUND
  // ----------------------------------------------------

  function handleTabChange(tab: QuestTab) {
    if (tab !== activeTab) {
      gameAudio.playSound("click");
    }

    setActiveTab(tab);
  }

  // ====================================================
  // RENDER GAME
  // ====================================================

  return (
    <main className="aq-game">

      {/* ================================================
          3D GAME WORLD
          ================================================ */}

      <div className="aq-world-background">
  <QuestWorld
  currentRealmId={currentRealmId}
  viewMode={viewMode}
  onSelectWorld={handleWorldSelect}
  onNPCInteract={handleNPCInteract}
/>
      </div>

      {/* ================================================
          AUDIO CONTROLS
          Music, mute, volume and sound settings.
          ================================================ */}

      <AudioControls
        isPlaying={gameAudio.isPlaying}
        isMuted={gameAudio.isMuted}
        musicVolume={gameAudio.musicVolume}
        sfxVolume={gameAudio.sfxVolume}
        setMusicVolume={gameAudio.setMusicVolume}
        setSfxVolume={gameAudio.setSfxVolume}
        toggleMusic={gameAudio.toggleMusic}
        toggleMute={gameAudio.toggleMute}
      />
      

      {/* TODO: Add a compact audio status indicator
          showing the currently playing soundtrack. */}

      <div className="aq-vignette" />

      {/* ================================================
          PLAYER HUD
          ================================================ */}

      <GameHUD
        level={player.level}
        xp={player.xp}
        coins={player.coins}
        streak={1}
      />

      {/* ================================================
          NAVIGATION SIDEBAR
          ================================================ */}

      <QuestSidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      {/* ================================================
          MAIN CONTENT
          ================================================ */}

      <div className="aq-main-content">
        {viewMode === "realm" && activeTab === "world" && (
  <motion.div
    className="aq-stage-launch"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
  >
    <div>
      <span>YOUR CURRENT ADVENTURE</span>
      <strong>
        {currentStageId
          ? STAGES.find((stage) => stage.id === currentStageId)?.name ??
            "No stage selected"
          : "Choose your first stage"}
      </strong>
    </div>

    <button onClick={() => setShowStageMap(true)}>
      <Star size={17} />
      {currentStageId ? "STAGE MAP" : "EXPLORE STAGES"}
    </button>
  </motion.div>
)}
          {viewMode === "realm" && (
  <motion.button
    className="aq-return-hub"
    initial={{ opacity: 0, x: -15 }}
    animate={{ opacity: 1, x: 0 }}
    onClick={handleReturnToHub}
  >
    <ArrowLeft size={17} />
    RETURN TO HUB
  </motion.button>
)}
        <AnimatePresence mode="wait">

          {/* --------------------------------------------
              WORLD EXPLORATION
              -------------------------------------------- */}

  {activeTab === "world" && viewMode === "hub" && (
  <motion.div
    key="world"
    className="aq-world-heading"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
  >
    <span className="aq-location-label">
      <Sparkles size={14} />
      THE KNOWN UNIVERSE
    </span>

    <h1>
      Choose Your <span>Destiny.</span>
    </h1>

    <p>
      Ancient knowledge lies scattered across these realms.
      Explore, conquer challenges and become a master.
    </p>

    <div className="aq-explore-hint">
      <span className="aq-hint-dot" />
      DRAG TO EXPLORE · SCROLL TO ZOOM · SELECT A PORTAL
    </div>
  </motion.div>
)}

          {/* --------------------------------------------
              QUEST JOURNAL
              -------------------------------------------- */}

          {activeTab === "quests" && (
            <motion.div
              key="quests"
              className="aq-section-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <span className="aq-location-label">
                YOUR ADVENTURES
              </span>

              <h1>Quest Journal</h1>

              <p>
                Complete missions and earn experience.
              </p>

              <div className="aq-quest-list">

                {quests.map((quest) => {
                  const completed = completedQuests.includes(
                    quest.title
                  );

                  return (
                    <article
                      className="aq-quest-card"
                      key={quest.title}
                    >
                      <div className="aq-quest-card-icon">
                        {completed ? (
                          <CheckCircle2 size={23} />
                        ) : (
                          <Sparkles size={23} />
                        )}
                      </div>

                      <div className="aq-quest-card-content">

                        <div className="aq-quest-meta">
                          <span>{quest.difficulty}</span>
                          <span>+{quest.reward} XP</span>
                        </div>

                        <h3>{quest.title}</h3>

                        <p>{quest.description}</p>

                      </div>

                      <button
                        className="aq-quest-action"
                        disabled={completed}
                        onClick={() =>
                          handleCompleteQuest(quest.title)
                        }
                      >
                        {completed ? "COMPLETED" : "CLAIM"}
                      </button>

                    </article>
                  );
                })}

              </div>
            </motion.div>
          )}

          {/* --------------------------------------------
              ACHIEVEMENTS
              -------------------------------------------- */}

          {activeTab === "achievements" && (
            <motion.div
              key="achievements"
              className="aq-section-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <span className="aq-location-label">
                YOUR TROPHIES
              </span>

              <h1>Achievements</h1>

              <p>Your journey is just beginning.</p>

              <div className="aq-achievement-grid">

                <div className="aq-achievement">
                  <Sparkles size={30} />
                  <strong>Awakening</strong>
                  <span>Enter the universe</span>
                  <small>UNLOCKED</small>
                </div>

                <div className="aq-achievement locked">
                  <Clock size={30} />
                  <strong>Code Warrior</strong>
                  <span>Solve 10 challenges</span>
                  <small>LOCKED</small>
                </div>

                <div className="aq-achievement locked">
                  <ArrowUpRight size={30} />
                  <strong>Explorer</strong>
                  <span>Discover 5 worlds</span>
                  <small>LOCKED</small>
                </div>

              </div>

              {/* TODO: Add achievement-unlocked animations,
                  reward sounds and achievement progress. */}

            </motion.div>
          )}

          {/* --------------------------------------------
              INVENTORY
              -------------------------------------------- */}

          {activeTab === "inventory" && (
            <motion.div
              key="inventory"
              className="aq-section-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <span className="aq-location-label">
                YOUR COLLECTION
              </span>

              <h1>Inventory</h1>

              <p>
                Your collection of treasures and rewards.
              </p>

              <div className="aq-inventory-grid">

                <div className="aq-inventory-item">
                  <Sparkles size={27} />
                  <strong>Starter Crystal</strong>
                  <span>COMMON · 1 ITEM</span>
                </div>

                <div className="aq-inventory-item locked">
                  <span>?</span>
                  <strong>Unknown Relic</strong>
                  <span>UNDISCOVERED</span>
                </div>

              </div>

              {/* TODO: Add equipment, collectible items,
                  cosmetic upgrades and inventory management. */}

            </motion.div>
          )}

        </AnimatePresence>

      </div>

      {/* ================================================
          RIGHT PLAYER PANEL
          ================================================ */}

      <div className="aq-right-panel">

        <PlayerProfile
          level={player.level}
          xp={player.xp}
        />

        <section className="aq-daily-card">

          <div className="aq-daily-heading">
            <span>DAILY OBJECTIVE</span>
            <Clock size={16} />
          </div>

          <h3>The Awakening</h3>

          <p>
            Begin your journey by completing your first challenge.
          </p>

          <div className="aq-daily-progress">

            <div className="aq-daily-progress-track">
              <div
                className="aq-daily-progress-fill"
                style={{
                  width: completedQuests.length ? "100%" : "0%",
                }}
              />
            </div>

            <span>
              {completedQuests.length ? "1/1" : "0/1"}
            </span>

          </div>

          <div className="aq-daily-reward">
            <Sparkles size={15} />
            <span>100 XP REWARD</span>
          </div>

          {/* TODO: Replace prototype progress with actual
              daily quest requirements and reset schedule. */}

        </section>

      </div>

     
{/* REALM INFORMATION MODAL */}

<AnimatePresence>
  {selectedWorld && selectedRealm && (
    <motion.div
      className="aq-world-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedWorld(null)}
    >
      <motion.div
        className="aq-world-modal"
        initial={{ scale: 0.8, y: 25 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 25 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="aq-modal-close"
          onClick={() => setSelectedWorld(null)}
        >
          <X size={19} />
        </button>

        <Sparkles size={30} />

        <span>REALM GATEWAY</span>

        <h2>{selectedRealm.name}</h2>

        <p>{selectedRealm.description}</p>

        <div className="aq-realm-details">
          <p>
            <strong>Difficulty:</strong>{" "}
            {selectedRealm.difficulty.toUpperCase()}
          </p>

          <p>
            <strong>Required level:</strong>{" "}
            {selectedRealm.requiredLevel}
          </p>

          <p>
            <strong>Topics:</strong>{" "}
            {selectedRealm.topics.join(", ")}
          </p>
        </div>

        {(() => {
          const availableRealms: RealmId[] = [
            "kingdom-of-arrays",
            "sorting-wilds",
            "cyber-nexus",
          ];

          const environmentReady = availableRealms.includes(
            selectedRealm.id
          );

          const unlocked =
            player.unlockedRealmIds.includes(selectedRealm.id) ||
            player.level >= selectedRealm.requiredLevel;

          const canEnter = environmentReady && unlocked;

          return (
            <>
              {!environmentReady && (
                <p className="aq-realm-locked">
                  This realm is still under construction.
                </p>
              )}

              {!unlocked && environmentReady && (
                <p className="aq-realm-locked">
                  <Lock size={15} />
                  Reach level {selectedRealm.requiredLevel} to unlock.
                </p>
              )}

              <button
                className="aq-enter-button"
                disabled={!canEnter}
                onClick={handleEnterRealm}
              >
                {canEnter ? (
                  <>
                    ENTER REALM <ArrowUpRight size={17} />
                  </>
                ) : (
                  <>
                    {environmentReady ? "REALM LOCKED" : "COMING SOON"}
                    <Lock size={16} />
                  </>
                )}
              </button>
            </>
          );
        })()}
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
<AnimatePresence>
  {showStageMap && (
    <StageSelection
      realmId={currentRealmId}
      onClose={() => setShowStageMap(false)}
      onStartStage={handleStartStage}
    />
  )}
</AnimatePresence>
{/* NPC DIALOGUE SYSTEM */}

<NPCDialogue
  npc={activeNPC}
  dialogue={activeDialogue}
  onOptionSelect={handleDialogueOption}
  onClose={handleCloseDialogue}
/>

{interactionMessage && activeNPC && (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    style={{
      position: "fixed",
      bottom: 25,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 1100,
      padding: "13px 22px",
      background: "#21183d",
      border: "1px solid #9870df",
      borderRadius: 10,
      color: "#ffffff",
      fontSize: 13,
    }}
  >
    {interactionMessage}
  </motion.div>
)}
    </main>
  );
}

export default AlgoQuest;
