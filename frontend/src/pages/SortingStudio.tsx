
import { useEffect, useReducer, useState } from "react";
import QuickSortVisualizer from "../components/visualizer/QuickSortVisualizer";
import CodeInspector from "../components/visualizer/CodeInspector";
import VariableInspector from "../components/visualizer/VariableInspector";
import ArrayVisualizer from "../components/visualizer/ArrayVisualizer";
import SimulationControls from "../components/visualizer/SimulationControls";
import ArrayInput from "../components/visualizer/ArrayInput";
import ResizableWorkspace from "../components/visualizer/ResizableWorkspace";
import MergeWorkspace from "../components/visualizer/MergeWorkspace";
import MergeTree from "../components/visualizer/MergeTree";

import { createInitialState } from "../engine/state/initialState";
import { simulationReducer } from "../engine/state/simulationReducer";
import { calculateStats } from "../engine/statistics/calculateStats";

import {
  algorithmRegistry,
  type AlgorithmId,
} from "../engine/algorithms/registry";

import "./SortingStudio.css";

const DEFAULT_ARRAY = [8, 3, 5, 1, 9, 2, 7, 4];

const speedToInterval = (speed: number) => 1000 / speed;

export default function SortingStudio() {
  // Selected algorithm
  const [selectedAlgorithm, setSelectedAlgorithm] =
    useState<AlgorithmId>("bubble");

  // Simulation state
  const [state, dispatch] = useReducer(
    simulationReducer,
    undefined,
    () => {
      const result = algorithmRegistry.bubble.run(DEFAULT_ARRAY);

      return createInitialState(
        result.initialArray,
        result.events
      );
    }
  );

  // Playback speed
  const [speed, setSpeed] = useState(1);

  // Currently selected algorithm
  const algorithm = algorithmRegistry[selectedAlgorithm];

  // Current event
  const currentEvent = state.events[state.currentEventIndex];

  // Statistics
  const stats = calculateStats(
    state.events,
    state.currentEventIndex
  );

  // Apply a custom array
  const handleApplyArray = (values: number[]) => {
    const result = algorithm.run(values);

    dispatch({
      type: "LOAD_SIMULATION",
      initialArray: result.initialArray,
      events: result.events,
    });
  };

  // Change algorithm
  const handleAlgorithmChange = (id: AlgorithmId) => {
    setSelectedAlgorithm(id);

    const result = algorithmRegistry[id].run(state.initialArray);

    dispatch({
      type: "LOAD_SIMULATION",
      initialArray: result.initialArray,
      events: result.events,
    });
  };

  // Automatically advance simulation while playing
  useEffect(() => {
    if (state.status !== "playing") return;

    const timer = window.setInterval(() => {
      dispatch({ type: "STEP_FORWARD" });
    }, speedToInterval(speed));

    return () => window.clearInterval(timer);
  }, [state.status, speed]);

  // Playback controls
  const handlePlay = () => {
    dispatch({ type: "PLAY" });
  };

  const handlePause = () => {
    dispatch({ type: "PAUSE" });
  };

  const handleNext = () => {
    dispatch({ type: "STEP_FORWARD" });
  };

  const handlePrevious = () => {
    dispatch({ type: "STEP_BACKWARD" });
  };

  const handleReset = () => {
    dispatch({ type: "RESET" });
  };

  return (
    <main className="sorting-studio">

      {/* Header */}
      <header className="studio-header">
        <div>
          <span className="eyebrow">ALGOSCOPE / PLAYGROUND</span>

          <h1>Sorting Studio</h1>

          <p>
            Explore how sorting algorithms work, one operation
            at a time.
          </p>
        </div>

        <div className="algorithm-badge">
          <span className="algorithm-dot" />
          {algorithm.name.toUpperCase()}
        </div>
      </header>

      {/* Custom Array Input */}
      <ArrayInput onApply={handleApplyArray} />

      {/* Algorithm Selector */}
      <section className="algorithm-selector-panel">
        <div>
          <span className="eyebrow">ALGORITHM LIBRARY</span>
          <h3>Choose an Algorithm</h3>
        </div>

        <select
          value={selectedAlgorithm}
          onChange={(e) =>
            handleAlgorithmChange(e.target.value as AlgorithmId)
          }
        >
          {Object.values(algorithmRegistry).map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <p>{algorithm.description}</p>
      </section>

      {/* Algorithm Statistics */}
      <section className="algorithm-overview">

        <div className="overview-card">
          <span>COMPARISONS</span>
          <strong>{stats.comparisons}</strong>
          <small>Element comparisons</small>
        </div>

        <div className="overview-card">
          <span>SWAPS</span>
          <strong>{stats.swaps}</strong>
          <small>Element exchanges</small>
        </div>

        <div className="overview-card">
          <span>EXECUTION PROGRESS</span>
          <strong>{stats.progress}%</strong>
          <small>Events processed</small>
        </div>

        <div className="overview-card">
          <span>TOTAL EVENTS</span>
          <strong>{state.events.length}</strong>
          <small>Generated operations</small>
        </div>

      </section>

      {/* Simulation Workspace */}
      <ResizableWorkspace

        visualization={
  <div className="sorting-visualization-stack">
    <ArrayVisualizer state={state} />

    {selectedAlgorithm === "merge" && (
      <>
        <MergeTree
          initialArray={state.initialArray}
          events={state.events}
          currentEventIndex={state.currentEventIndex}
        />

        <MergeWorkspace
          events={state.events}
          currentEventIndex={state.currentEventIndex}
        />
        
      </>
    )}
    {selectedAlgorithm === "quick" && (
  <QuickSortVisualizer state={state} />
)}
  </div>
}

        controls={
          <SimulationControls
            status={state.status}
            currentEventIndex={state.currentEventIndex}
            totalEvents={state.events.length}
            speed={speed}
            onPlay={handlePlay}
            onPause={handlePause}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onReset={handleReset}
            onSpeedChange={setSpeed}
          />
        }

        code={
          <CodeInspector
            currentLine={currentEvent?.codeLine}
            lines={algorithm.pseudocode}
          />
        }

        variables={
          <VariableInspector
            variables={currentEvent?.variables}
          />
        }

        operation={
          <div className="sidebar-card">

            <span className="eyebrow">
              CURRENT OPERATION
            </span>

            <h3>
              {currentEvent?.type?.toUpperCase() ?? "READY"}
            </h3>

            <p>
              {currentEvent?.explanation ??
                "Start the simulation to inspect algorithm execution."}
            </p>

          </div>
        }

      />

    </main>
  );
}
