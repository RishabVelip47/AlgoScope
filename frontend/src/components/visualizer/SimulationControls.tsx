import "./SimulationControls.css";
import {
  Play,
  Pause,
  SkipForward,
  StepBack,
  StepForward,
  RotateCcw,
} from "lucide-react";

interface SimulationControlsProps {
  status: "idle" | "playing" | "paused" | "completed";
  currentEventIndex: number;
  totalEvents: number;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

export default function SimulationControls({
  status,
  currentEventIndex,
  totalEvents,
  speed,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  onReset,
  onSpeedChange,
}: SimulationControlsProps) {
  const progress =
    totalEvents > 0
      ? ((currentEventIndex + 1) / totalEvents) * 100
      : 0;

  const isPlaying = status === "playing";
  const isCompleted = status === "completed";

  return (
    <section className="simulation-controls">
      <div className="controls-heading">
        <div>
          <span className="eyebrow">PLAYBACK</span>
          <h3>Simulation Controls</h3>
        </div>

        <span className={`control-status ${status}`}>
          {status.toUpperCase()}
        </span>
      </div>

      <div className="playback-buttons">
        <button
          className="control-button"
          onClick={onReset}
          title="Restart"
          disabled={currentEventIndex === -1 && !isPlaying}
        >
          <RotateCcw size={19} />
        </button>

        <button
          className="control-button"
          onClick={onPrevious}
          title="Previous step"
          disabled={currentEventIndex < 0 || isPlaying}
        >
          <StepBack size={19} />
        </button>

        <button
          className="main-play-button"
          onClick={isPlaying ? onPause : onPlay}
          title={isPlaying ? "Pause" : "Play"}
          disabled={isCompleted && !isPlaying}
        >
          {isPlaying ? <Pause size={22} /> : <Play size={22} />}
        </button>

        <button
          className="control-button"
          onClick={onNext}
          title="Next step"
          disabled={currentEventIndex >= totalEvents - 1 || isPlaying}
        >
          <StepForward size={19} />
        </button>

        <button
          className="control-button"
          onClick={onNext}
          title="Skip forward"
          disabled={currentEventIndex >= totalEvents - 1 || isPlaying}
        >
          <SkipForward size={19} />
        </button>
      </div>

      <div className="progress-section">
        <div className="progress-labels">
          <span>EVENT PROGRESS</span>
          <span>
            {Math.max(0, currentEventIndex + 1)} / {totalEvents}
          </span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="speed-section">
        <label htmlFor="simulation-speed">
          Animation Speed
        </label>

        <select
          id="simulation-speed"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
        >
          <option value={0.5}>0.5×</option>
          <option value={1}>1×</option>
          <option value={2}>2×</option>
          <option value={4}>4×</option>
        </select>
      </div>
    </section>
  );
}
