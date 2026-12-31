
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Volume2,
  VolumeX,
  Music2,
  Play,
  Pause,
  Settings2,
} from "lucide-react";

interface AudioControlsProps {
  isPlaying: boolean;
  isMuted: boolean;
  musicVolume: number;
  sfxVolume: number;
  setMusicVolume: (value: number) => void;
  setSfxVolume: (value: number) => void;
  toggleMusic: () => void;
  toggleMute: () => void;
}

export default function AudioControls({
  isPlaying,
  isMuted,
  musicVolume,
  sfxVolume,
  setMusicVolume,
  setSfxVolume,
  toggleMusic,
  toggleMute,
}: AudioControlsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="aq-audio-controls">
      <button
        className={`aq-audio-icon ${isPlaying ? "active" : ""}`}
        onClick={toggleMusic}
        title={isPlaying ? "Pause music" : "Play music"}
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>

      <button
        className="aq-audio-icon"
        onClick={toggleMute}
        title={isMuted ? "Unmute audio" : "Mute audio"}
        aria-label={isMuted ? "Unmute audio" : "Mute audio"}
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>

      <button
        className={`aq-audio-icon ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((previous) => !previous)}
        title="Audio settings"
        aria-label="Audio settings"
      >
        <Settings2 size={18} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="aq-audio-panel"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
          >
            <div className="aq-audio-panel-header">
              <Music2 size={18} />
              <span>AUDIO SETTINGS</span>
            </div>

            <div className="aq-audio-setting">
              <div className="aq-audio-label">
                <span>Background music</span>
                <span>{Math.round(musicVolume * 100)}%</span>
              </div>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={musicVolume}
                onChange={(event) =>
                  setMusicVolume(Number(event.target.value))
                }
                disabled={isMuted}
              />
            </div>

            <div className="aq-audio-setting">
              <div className="aq-audio-label">
                <span>Sound effects</span>
                <span>{Math.round(sfxVolume * 100)}%</span>
              </div>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={sfxVolume}
                onChange={(event) =>
                  setSfxVolume(Number(event.target.value))
                }
                disabled={isMuted}
              />
            </div>

            <button
              className="aq-audio-mute"
              onClick={toggleMute}
            >
              {isMuted ? (
                <>
                  <Volume2 size={16} /> Enable all audio
                </>
              ) : (
                <>
                  <VolumeX size={16} /> Mute all audio
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
