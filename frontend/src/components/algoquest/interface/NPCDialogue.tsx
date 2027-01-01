
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import type {
  NPC,
  Dialogue,
  DialogueOption,
} from "../../../types/algoquest";

import "./NPCDialogue.css";

interface NPCDialogueProps {
  npc: NPC | null;
  dialogue: Dialogue | null;
  onOptionSelect: (option: DialogueOption) => void;
  onClose: () => void;
}

const NPCDialogue = ({
  npc,
  dialogue,
  onOptionSelect,
  onClose,
}: NPCDialogueProps) => {
  if (!npc || !dialogue) return null;

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((part) => part[0])
      .join("");

  return (
    <AnimatePresence>
      <motion.div
        className="npc-dialogue-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="npc-dialogue-panel"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.25 }}
        >
          <button
            className="npc-dialogue-close"
            onClick={onClose}
            aria-label="Close dialogue"
          >
            <X size={20} />
          </button>

          <div className="npc-dialogue-character">
            <div className="npc-avatar">
              <span>{getInitials(npc.name)}</span>
              <div className="npc-avatar-glow" />
            </div>

            <div className="npc-character-info">
              <span className="npc-character-role">
                {npc.type.replace("-", " ")}
              </span>

              <h2>{npc.name}</h2>

              <p>{npc.title}</p>
            </div>
          </div>

          <div className="npc-dialogue-divider" />

          <div className="npc-dialogue-content">
            <div className="npc-dialogue-heading">
              <MessageCircle size={16} />
              <span>CONVERSATION</span>
            </div>

            <motion.p
              key={dialogue.id}
              className="npc-dialogue-text"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {dialogue.text}
            </motion.p>
          </div>

          {dialogue.options && dialogue.options.length > 0 && (
            <div className="npc-dialogue-options">
              <div className="npc-options-heading">
                <Sparkles size={15} />
                <span>YOUR RESPONSE</span>
              </div>

              {dialogue.options.map((option, index) => (
                <motion.button
                  key={option.id}
                  className="npc-dialogue-option"
                  onClick={() => onOptionSelect(option)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>{option.text}</span>
                  <ChevronRight size={17} />
                </motion.button>
              ))}
            </div>
          )}

          <div className="npc-dialogue-footer">
            <span>ALGOQUEST</span>
            <span>INTERACTION ACTIVE</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default NPCDialogue;
