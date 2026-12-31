
import type { CSSProperties } from "react";
import type { SimulationState } from "../../types/simulation";
import "./ArrayVisualizer.css";

interface ArrayVisualizerProps {
  state: SimulationState;
}

export default function ArrayVisualizer({
  state,
}: ArrayVisualizerProps) {
  const maxValue = Math.max(
    1,
    ...state.array.map((value) => Math.abs(value))
  );

  const currentEvent =
    state.events[state.currentEventIndex];

  const eventType = currentEvent?.type;

  const getBarClass = (index: number) => {
    if (state.status === "completed") {
      return "array-bar sorted";
    }

    if (!state.activeIndices.includes(index)) {
      return "array-bar";
    }

    if (eventType === "compare") {
      return "array-bar comparing";
    }

    if (eventType === "swap") {
      return "array-bar swapping";
    }

    return "array-bar active";
  };

  const explanation =
    currentEvent?.explanation ??
    "Press next step to begin the simulation.";

  return (
    <section className="visualizer-panel">
      <div className="visualizer-heading">
        <div>
          <span className="eyebrow">LIVE SIMULATION</span>
          <h2>Array Visualization</h2>
          <p>Watch the algorithm work through your data.</p>
        </div>

        <div className={`simulation-status ${state.status}`}>
          <span className="status-dot" />
          {state.status.toUpperCase()}
        </div>
      </div>

      <div className="array-stage">
        <div className="array-bars">
          {state.array.map((value, index) => {
            const height = Math.max(
              24,
              (Math.abs(value) / maxValue) * 220
            );

            return (
              <div className="array-column" key={index}>
                <div
                  className={getBarClass(index)}
                  style={
                    {
                      height: `${height}px`,
                      "--bar-index": index,
                    } as CSSProperties
                  }
                  title={`Index ${index}: ${value}`}
                >
                  <span className="bar-value">{value}</span>
                </div>

                <span className="bar-index">{index}</span>
              </div>
            );
          })}
        </div>

        {state.array.length === 0 && (
          <p className="empty-array">
            No elements to visualize.
          </p>
        )}
      </div>

      <div className="visualizer-legend">
        <span><i className="legend-normal" /> Unprocessed</span>
        <span><i className="legend-compare" /> Comparing</span>
        <span><i className="legend-swap" /> Swapping</span>
        <span><i className="legend-sorted" /> Sorted</span>
      </div>

      <div className="event-explanation">
        <div className="explanation-icon">✦</div>
        <div>
          <span className="eyebrow">WHAT'S HAPPENING?</span>
          <p>{explanation}</p>
        </div>
      </div>
    </section>
  );
}
