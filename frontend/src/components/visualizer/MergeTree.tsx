
import type { SimulationEvent } from "../../types/simulation";
import "./MergeTree.css";

interface MergeTreeProps {
  initialArray: number[];
  events: SimulationEvent[];
  currentEventIndex: number;
}

interface TreeNodeData {
  start: number;
  end: number;
  depth: number;
  splitEventIndex: number;
  mergeStartEventIndex: number;
  mergeCompleteEventIndex: number;
  left?: TreeNodeData;
  right?: TreeNodeData;
}

function buildTree(
  start: number,
  end: number,
  depth: number,
  events: SimulationEvent[]
): TreeNodeData {
  const mid = Math.floor((start + end) / 2);

  const splitEventIndex = events.findIndex(
    (event) =>
      event.type === "split" &&
      event.start === start &&
      event.mid === mid &&
      event.end === end &&
      event.depth === depth
  );

  const mergeStartEventIndex = events.findIndex(
    (event) =>
      event.type === "merge-start" &&
      event.start === start &&
      event.mid === mid &&
      event.end === end &&
      event.depth === depth
  );

  const mergeCompleteEventIndex = events.findIndex(
    (event) =>
      event.type === "merge-complete" &&
      event.start === start &&
      event.end === end &&
      event.depth === depth
  );

  const node: TreeNodeData = {
    start,
    end,
    depth,
    splitEventIndex,
    mergeStartEventIndex,
    mergeCompleteEventIndex,
  };

  if (start < end) {
    node.left = buildTree(start, mid, depth + 1, events);
    node.right = buildTree(mid + 1, end, depth + 1, events);
  }

  return node;
}

interface TreeNodeProps {
  node: TreeNodeData;
  initialArray: number[];
  currentEventIndex: number;
  currentEvent?: SimulationEvent;
}

function TreeNode({
  node,
  initialArray,
  currentEventIndex,
  currentEvent,
}: TreeNodeProps) {
  const {
    start,
    end,
    splitEventIndex,
    mergeStartEventIndex,
    mergeCompleteEventIndex,
    left,
    right,
  } = node;

  const isLeaf = start === end;

  const hasSplit =
    splitEventIndex !== -1 &&
    splitEventIndex <= currentEventIndex;

  const hasStartedMerging =
    mergeStartEventIndex !== -1 &&
    mergeStartEventIndex <= currentEventIndex;

  const hasMerged =
    mergeCompleteEventIndex !== -1 &&
    mergeCompleteEventIndex <= currentEventIndex;

  // Identify whether the current operation belongs to this node.
 const eventRange = (() => {
  if (!currentEvent || !("type" in currentEvent)) {
    return undefined;
  }

  // Compare and write events store their range inside variables.
  if (
    currentEvent.type === "compare" ||
    currentEvent.type === "write"
  ) {
    const variables = currentEvent.variables;

    if (
      typeof variables?.start !== "number" ||
      typeof variables?.end !== "number" ||
      typeof variables?.depth !== "number"
    ) {
      return undefined;
    }

    return {
      start: variables.start,
      end: variables.end,
      depth: variables.depth,
    };
  }

  // Split and merge events store their range directly.
  if (
    "start" in currentEvent &&
    "end" in currentEvent &&
    "depth" in currentEvent
  ) {
    return {
      start: currentEvent.start,
      end: currentEvent.end,
      depth: currentEvent.depth,
    };
  }

  return undefined;
})();

const isActive =
  eventRange !== undefined &&
  eventRange.start === start &&
  eventRange.end === end &&
  eventRange.depth === node.depth;

  let status = "waiting";

  if (isLeaf) {
    status = "base";
  }

  if (hasSplit) {
    status = "split";
  }

  if (hasStartedMerging && !hasMerged) {
    status = "merging";
  }

  if (hasMerged) {
    status = "merged";
  }

  if (isActive) {
    status = "active";
  }

  const values = initialArray
    .slice(start, end + 1)
    .join(", ");

  return (
    <div className="merge-tree-node">
      <div
        className={`merge-node-card ${status}`}
        data-depth={node.depth}
      >
        <span className="merge-node-range">
          [{start} - {end}]
        </span>

        <strong>{values}</strong>

        <span className="merge-node-status">
          {status === "base" && "BASE CASE"}
          {status === "waiting" && "WAITING"}
          {status === "split" && "DIVIDED"}
          {status === "merging" && "MERGING"}
          {status === "merged" && "SORTED"}
          {status === "active" && "ACTIVE"}
        </span>
      </div>

      {left && right && (
        <div className="merge-tree-children">
          <TreeNode
            node={left}
            initialArray={initialArray}
            currentEventIndex={currentEventIndex}
            currentEvent={currentEvent}
          />

          <TreeNode
            node={right}
            initialArray={initialArray}
            currentEventIndex={currentEventIndex}
            currentEvent={currentEvent}
          />
        </div>
      )}
    </div>
  );
}

export default function MergeTree({
  initialArray,
  events,
  currentEventIndex,
}: MergeTreeProps) {
  if (initialArray.length === 0) {
    return (
      <section className="merge-tree-panel">
        <h3>Recursive Split Tree</h3>
        <p>Enter an array to begin Merge Sort.</p>
      </section>
    );
  }

  const root = buildTree(
    0,
    initialArray.length - 1,
    0,
    events
  );

  const currentEvent = events[currentEventIndex];

  const currentDepth =
    currentEvent && "depth" in currentEvent
      ? currentEvent.depth
      : 0;

  return (
    <section className="merge-tree-panel">
      <div className="merge-tree-header">
        <div>
          <span className="eyebrow">
            DIVIDE & CONQUER
          </span>

          <h3>Recursive Split Tree</h3>

          <p>
            Follow how the array divides and merges.
          </p>
        </div>

        <div className="merge-tree-depth">
          DEPTH
          <strong>{currentDepth}</strong>
        </div>
      </div>

      <div className="merge-tree-scroll">
        <div className="merge-tree-root">
          <TreeNode
            node={root}
            initialArray={initialArray}
            currentEventIndex={currentEventIndex}
            currentEvent={currentEvent}
          />
        </div>
      </div>

      <div className="merge-tree-legend">
        <span>
          <i className="legend-base" />
          Base case
        </span>

        <span>
          <i className="legend-split" />
          Divided
        </span>

        <span>
          <i className="legend-merging" />
          Merging
        </span>

        <span>
          <i className="legend-merged" />
          Sorted
        </span>
      </div>
    </section>
  );
}
