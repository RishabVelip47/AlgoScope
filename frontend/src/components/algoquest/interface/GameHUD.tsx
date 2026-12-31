import { motion } from "framer-motion";
import {
  Coins,
  Flame,
  Gem,
  Shield,
  Zap,
} from "lucide-react";

interface GameHUDProps {
  level: number;
  xp: number;
  coins: number;
  streak: number;
}

export default function GameHUD({
  level,
  xp,
  coins,
  streak,
}: GameHUDProps) {
  const xpRequired = 1000;
  const progress = Math.min((xp / xpRequired) * 100, 100);

  return (
    <motion.header
      className="aq-hud"
      initial={{ y: -35, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="aq-brand">
        <div className="aq-brand-icon">
          <Gem size={23} />
        </div>
        <div>
          <strong>ALGOQUEST</strong>
          <span>THE CODEX UNIVERSE</span>
        </div>
      </div>

      <div className="aq-player-progress">
        <div className="aq-level-icon">
          <Shield size={20} />
          <span>{level}</span>
        </div>

        <div className="aq-xp-content">
          <div className="aq-xp-label">
            <span>EXPERIENCE</span>
            <strong>{xp} / {xpRequired} XP</strong>
          </div>

          <div className="aq-xp-track">
            <motion.div
              className="aq-xp-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2 }}
            />
          </div>
        </div>
      </div>

      <div className="aq-currency">
        <div className="aq-currency-item">
          <Coins size={17} />
          <strong>{coins.toLocaleString()}</strong>
        </div>

        <div className="aq-currency-item">
          <Flame size={18} />
          <strong>{streak} days</strong>
        </div>

        <div className="aq-avatar">
          <Zap size={20} />
        </div>
      </div>
    </motion.header>
  );
}