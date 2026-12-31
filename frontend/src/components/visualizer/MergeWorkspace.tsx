
import type { SimulationEvent } from "../../types/simulation";
import "./MergeWorkspace.css";

interface MergeWorkspaceProps {
  events: SimulationEvent[];
  currentEventIndex: number;
}

export default function MergeWorkspace({
  events,
  currentEventIndex,
}: MergeWorkspaceProps) {
  const currentEvent = events[currentEventIndex];

  const isMergeEvent =
    currentEvent?.type === "merge-start" ||
    currentEvent?.type === "compare" ||
    currentEvent?.type === "write" ||
    currentEvent?.type === "merge-complete";

  if (!isMergeEvent) {
    return (
      <div className="merge-empty">
        <div className="merge-empty-icon">⌁</div>
        <h3>Merge Workspace</h3>
        <p>
          Step through the simulation to watch two sorted
          sections merge.
        </p>
      </div>
    );
  }

  // Find the most recent merge-start event.
  let mergeStartIndex = -1;

  for (let i = currentEventIndex; i >= 0; i--) {
    if (events[i].type === "merge-start") {
      mergeStartIndex = i;
      break;
    }
  }

  if (mergeStartIndex === -1) return null;

  const mergeStart = events[mergeStartIndex];

  if (mergeStart.type !== "merge-start") return null;

  const mergeEvents = events.slice(
    mergeStartIndex + 1,
    currentEventIndex + 1
  );

  // Reconstruct the output array from previous write events.
  const output: (number | null)[] = Array(
    mergeStart.leftArray.length + mergeStart.rightArray.length
  ).fill(null);

  let leftPointer = 0;
  let rightPointer = 0;
  let outputPointer = 0;

  for (const event of mergeEvents) {
    if (
      event.type === "compare" ||
      event.type === "write"
    ) {
      const variables = event.variables;

      if (variables) {
        if (typeof variables.leftPointer === "number") {
          leftPointer = variables.leftPointer;
        }

        if (typeof variables.rightPointer === "number") {
          rightPointer = variables.rightPointer;
        }

        if (typeof variables.outputPointer === "number") {
          outputPointer =
            variables.outputPointer - mergeStart.start;
        }
      }
    }

    if (event.type === "write") {
      const relativeIndex = event.index - mergeStart.start;

      if (relativeIndex >= 0 && relativeIndex < output.length) {
        output[relativeIndex] = event.value;
      }
    }
  }

  const isComplete = currentEvent.type === "merge-complete";

  return (
    <div className="merge-workspace">
      <div className="merge-workspace-header">
        <div>
          <span className="merge-eyebrow">MERGE OPERATIONS</span>
          <h3>Merge Workspace</h3>
        </div>

        <span className="merge-step">
          STEP {currentEventIndex + 1}
        </span>
      </div>

      <div className="merge-sections">
        <section className="merge-section">
          <span className="merge-section-label">
            LEFT SUBARRAY
          </span>

          <div className="merge-cells">
            {mergeStart.leftArray.map((value, index) => (
              <div className="merge-cell-wrapper" key={index}>
                <div
                  className={`merge-cell merge-left ${
                    leftPointer === index && !isComplete
                      ? "merge-active"
                      : ""
                  }`}
                >
                  {value}
                </div>

                <span className="merge-pointer">
                  {leftPointer === index && !isComplete
                    ? "LEFT"
                    : ""}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="merge-section">
          <span className="merge-section-label">
            RIGHT SUBARRAY
          </span>

          <div className="merge-cells">
            {mergeStart.rightArray.map((value, index) => (
              <div className="merge-cell-wrapper" key={index}>
                <div
                  className={`merge-cell merge-right ${
                    rightPointer === index && !isComplete
                      ? "merge-active"
                      : ""
                  }`}
                >
                  {value}
                </div>

                <span className="merge-pointer">
                  {rightPointer === index && !isComplete
                    ? "RIGHT"
                    : ""}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="merge-output">
        <div className="merge-output-header">
          <span className="merge-section-label">
            OUTPUT ARRAY
          </span>

          <span className="merge-output-count">
            {output.filter((value) => value !== null).length}
            {" / "}
            {output.length} WRITTEN
          </span>
        </div>

        <div className="merge-cells">
          {output.map((value, index) => (
            <div className="merge-cell-wrapper" key={index}>
              <div
                className={`merge-cell ${
                  value !== null
                    ? "merge-written"
                    : "merge-unwritten"
                } ${
                  outputPointer === index && !isComplete
                    ? "merge-output-active"
                    : ""
                }`}
              >
                {value !== null ? value : "·"}
              </div>

              <span className="merge-pointer">
                {outputPointer === index && !isComplete
                  ? "WRITE"
                  : ""}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="merge-live-status">
        <span className="merge-live-dot" />
        {currentEvent.explanation}
      </div>
    </div>
  );
}
