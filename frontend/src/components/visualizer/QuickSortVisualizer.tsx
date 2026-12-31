import type { SimulationState } from "../../types/simulation";
import "./QuickSortVisualizer.css";

interface QuickSortVisualizerProps {
  state: SimulationState;
}

function getNumber(
  variables: Record<string, number | boolean | string>,
  key: string
): number | undefined {
  const value = variables[key];
  return typeof value === "number" ? value : undefined;
}

export default function QuickSortVisualizer({
  state,
}: QuickSortVisualizerProps) {
  const currentEvent = state.events[state.currentEventIndex];

  const variables = currentEvent?.variables ?? {};

  const low = getNumber(variables, "low");
  const high = getNumber(variables, "high");
  const i = getNumber(variables, "i");
  const j = getNumber(variables, "j");
  const pivot = getNumber(variables, "pivot");
  const pivotIndex =
    getNumber(variables, "pivotIndex") ?? high;

  const hasPartition =
    low !== undefined &&
    high !== undefined &&
    pivot !== undefined;

  const pivotPlaced = variables.pivotPlaced === true;

  function getCellStatus(index: number): string {
    if (!hasPartition || low === undefined || high === undefined) {
      return "inactive";
    }

    if (index < low || index > high) {
      return "inactive";
    }

    if (index === pivotIndex) {
      return pivotPlaced ? "pivot-placed" : "pivot";
    }

    if (index === j) {
      return "current";
    }

    if (i !== undefined && index <= i) {
      return "smaller";
    }

    if (i !== undefined && j !== undefined && index < j) {
      return "greater";
    }

    return "unprocessed";
  }

  function getPointerLabels(index: number): string[] {
    const labels: string[] = [];

    if (i === index) labels.push("i");
    if (j === index) labels.push("j");

    if (pivotIndex === index && hasPartition) {
      labels.push("P");
    }

    return labels;
  }

  return (
    <section className="quick-visualizer">
      <div className="quick-visualizer-header">
        <div>
          <span className="quick-eyebrow">PARTITION VISUALIZATION</span>
          <h2>Quick Sort Workspace</h2>
          <p>Watch how the pivot divides the array into smaller sections.</p>
        </div>

        <div className="quick-pivot-info">
          <span>Current Pivot</span>
          <strong>{hasPartition ? pivot : "—"}</strong>
        </div>
      </div>

      <div className="quick-array-container">
        <div className="quick-array">
          {state.array.map((value, index) => {
            const status = getCellStatus(index);
            const pointers = getPointerLabels(index);

            return (
              <div className="quick-array-item" key={index}>
                <div className={`quick-cell ${status}`}>
                  <span className="quick-cell-value">{value}</span>
                  <span className="quick-cell-index">{index}</span>
                </div>

                <div className="quick-pointer-labels">
                  {pointers.map((pointer) => (
                    <span
                      className={`quick-pointer quick-pointer-${pointer.toLowerCase()}`}
                      key={pointer}
                    >
                      {pointer}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="quick-partition-details">
        <div className="quick-detail">
          <span>Low Boundary</span>
          <strong>{low ?? "—"}</strong>
        </div>

        <div className="quick-detail">
          <span>High Boundary</span>
          <strong>{high ?? "—"}</strong>
        </div>

        <div className="quick-detail">
          <span>Pointer i</span>
          <strong>{i ?? "—"}</strong>
        </div>

        <div className="quick-detail">
          <span>Pointer j</span>
          <strong>{j ?? "—"}</strong>
        </div>
      </div>

      <div className="quick-legend">
        <span><i className="legend-pivot" /> Pivot</span>
        <span><i className="legend-current" /> Current element</span>
        <span><i className="legend-smaller" /> Smaller / equal</span>
        <span><i className="legend-greater" /> Greater</span>
        <span><i className="legend-unprocessed" /> Unprocessed</span>
        <span><i className="legend-inactive" /> Outside partition</span>
      </div>

      <div className="quick-explanation">
        {currentEvent?.explanation ??
          "Start the simulation to see how Quick Sort partitions the array."}
      </div>
    </section>
  );
}