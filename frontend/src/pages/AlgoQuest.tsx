
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  X,
} from "lucide-react";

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

  const [activeTab, setActiveTab] = useState<QuestTab>("world");

  const [selectedWorld, setSelectedWorld] = useState<string | null>(null);

  const [completedQuests, setCompletedQuests] = useState<string[]>([]);

  // TODO: Replace temporary player data with persistent
  // player progression using Zustand / backend storage.
  const [player] = useState({
    level: 1,
    xp: 250,
    coins: 120,
    streak: 1,
  });

  // ----------------------------------------------------
  // CENTRAL AUDIO CONTROLLER
  // ----------------------------------------------------

  const gameAudio = useGameAudio();

  // ----------------------------------------------------
  // WORLD SELECTION
  // ----------------------------------------------------

  function handleWorldSelect(world: string) {
    gameAudio.playSound("portal");

    setSelectedWorld(world);

    // TODO: Future world-specific audio:
    // gameAudio.changeMusic(world);
    //
    // Example:
    // Arrays -> ancient fantasy soundtrack
    // Sorting -> energetic orchestral soundtrack
    // Trees -> mysterious forest ambience
    // Graphs -> atmospheric exploration soundtrack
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
        <QuestWorld onSelectWorld={handleWorldSelect} />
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
        streak={player.streak}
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

        <AnimatePresence mode="wait">

          {/* --------------------------------------------
              WORLD EXPLORATION
              -------------------------------------------- */}

          {activeTab === "world" && (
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

      {/* ================================================
          WORLD DISCOVERY MODAL
          ================================================ */}

      <AnimatePresence>

        {selectedWorld && (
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
                onClick={() => {
                  gameAudio.playSound("click");
                  setSelectedWorld(null);
                }}
              >
                <X size={19} />
              </button>

              <Sparkles size={30} />

              <span>REALM DISCOVERED</span>

              <h2>{selectedWorld}</h2>

              <p>
                This realm is waiting to be explored. Your next adventure
                begins here.
              </p>

              <button
                className="aq-enter-button"
                onClick={() => {
                  gameAudio.playSound("click");

                  setSelectedWorld(null);
                  setActiveTab("quests");
                }}
              >
                VIEW QUESTS <ArrowUpRight size={17} />
              </button>

              {/* TODO: Replace this modal with a complete
                  realm information screen.
                  Future additions:
                  - Realm difficulty
                  - Available challenges
                  - Completion percentage
                  - Realm-specific soundtrack
                  - Unlock requirements
                  - Enter realm / travel animation
              */}

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </main>
  );
}

export default AlgoQuest;
