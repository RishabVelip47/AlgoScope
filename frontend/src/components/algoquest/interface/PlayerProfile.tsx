import { motion } from "framer-motion";
import { Crown, Shield, Star, Swords } from "lucide-react";

interface PlayerProfileProps {
  level: number;
  xp: number;
}

export default function PlayerProfile({
  level,
  xp,
}: PlayerProfileProps) {
  return (
    <motion.section
      className="aq-profile-card"
      initial={{ x: 35, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.25 }}
    >
      <div className="aq-profile-top">
        <span>PLAYER PROFILE</span>
        <Crown size={17} />
      </div>

      <div className="aq-profile-avatar">
        <div className="aq-avatar-orbit" />
        <Shield size={34} />
      </div>

      <h3>Code Wanderer</h3>
      <span className="aq-player-title">NOVICE EXPLORER</span>

      <div className="aq-profile-level">
        <span>LEVEL {level}</span>
        <span>{xp} XP</span>
      </div>

      <div className="aq-profile-divider" />

      <div className="aq-profile-stat">
        <Swords size={16} />
        <span>Challenges solved</span>
        <strong>0</strong>
      </div>

      <div className="aq-profile-stat">
        <Star size={16} />
        <span>Worlds discovered</span>
        <strong>1</strong>
      </div>
    </motion.section>
  );
}