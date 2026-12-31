import { motion } from "framer-motion";
import {
  Compass,
  Map,
  ScrollText,
  Trophy,
  Backpack,
  Settings,
  Home,
} from "lucide-react";

export type QuestTab =
  | "world"
  | "quests"
  | "achievements"
  | "inventory";

interface QuestSidebarProps {
  activeTab: QuestTab;
  onTabChange: (tab: QuestTab) => void;
}

const navigation = [
  { id: "world", label: "Explore World", icon: Compass },
  { id: "quests", label: "Quest Journal", icon: ScrollText },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "inventory", label: "Inventory", icon: Backpack },
] as const;

export default function QuestSidebar({
  activeTab,
  onTabChange,
}: QuestSidebarProps) {
  return (
    <motion.aside
      className="aq-sidebar"
      initial={{ x: -35, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.15 }}
    >
      <div className="aq-sidebar-section">
        <span className="aq-sidebar-heading">ADVENTURE</span>

        {navigation.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;

          return (
            <button
              key={item.id}
              className={`aq-nav-item ${active ? "active" : ""}`}
              onClick={() => onTabChange(item.id)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
              {active && <motion.div layoutId="aq-nav-glow" className="aq-nav-indicator" />}
            </button>
          );
        })}
      </div>

      <div className="aq-sidebar-bottom">
        <button className="aq-nav-item" onClick={() => onTabChange("world")}>
          <Map size={19} />
          <span>World Map</span>
        </button>

        <button className="aq-nav-item">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="aq-sidebar-version">
          <Home size={13} />
          <span>ALGOSCOPE UNIVERSE</span>
        </div>
      </div>
    </motion.aside>
  );
}