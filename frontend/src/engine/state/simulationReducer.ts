
import type {
  SimulationEvent,
  SimulationState,
} from "../../types/simulation";

// Actions understood by the simulation manager.
export type SimulationAction =
  | {
      type: "LOAD_SIMULATION";
      initialArray: number[];
      events: SimulationEvent[];
    }
  | { type: "STEP_FORWARD" }
  | { type: "STEP_BACKWARD" }
  | { type: "RESET" }
  | { type: "PLAY" }
  | { type: "PAUSE" };

// Apply an algorithm event to the current state.
function applyEvent(
  state: SimulationState,
  event: SimulationEvent
): SimulationState {
  switch (event.type) {
    case "compare":
      return {
        ...state,
        activeIndices: [...event.indices],
        status: "paused",
      };

    case "swap": {
      const newArray = [...state.array];

      const [first, second] = event.indices;

      [newArray[first], newArray[second]] = [
        newArray[second],
        newArray[first],
      ];

      return {
        ...state,
        array: newArray,
        activeIndices: [...event.indices],
        status: "paused",
      };
    }

case "write": {
  const newArray = [...state.array];

  newArray[event.index] = event.value;

  return {
    ...state,
    array: newArray,
    activeIndices: [event.index],
    status: "paused",
  };
}

case "split":
case "merge-start":
case "merge-complete":
  return {
    ...state,
    activeIndices: [],
    status: "paused",
  };

    case "complete":
      return {
        ...state,
        activeIndices: [],
        status: "completed",
      };

    default:
      return state;
  }
}

// Reconstruct state by replaying events.
function buildStateAtIndex(
  initialArray: number[],
  events: SimulationEvent[],
  targetIndex: number
): SimulationState {
  let state: SimulationState = {
    initialArray: [...initialArray],
    array: [...initialArray],
    events: [...events],
    activeIndices: [],
    currentEventIndex: -1,
    status: "idle",
  };

  for (let i = 0; i <= targetIndex; i++) {
    const event = events[i];

    if (!event) break;

    state = applyEvent(state, event);
    state.currentEventIndex = i;
  }

  return state;
}

// Main simulation reducer.
export function simulationReducer(
  state: SimulationState,
  action: SimulationAction
): SimulationState {
  switch (action.type) {
    case "LOAD_SIMULATION":
      return {
        initialArray: [...action.initialArray],
        array: [...action.initialArray],
        events: [...action.events],
        activeIndices: [],
        currentEventIndex: -1,
        status: "idle",
      };

    case "PLAY":
      if (state.status === "completed") return state;

      return {
        ...state,
        status: "playing",
      };

    case "PAUSE":
      if (state.status !== "playing") return state;

      return {
        ...state,
        status: "paused",
      };

    case "STEP_FORWARD": {
      const nextIndex = state.currentEventIndex + 1;
      const nextEvent = state.events[nextIndex];

      if (!nextEvent) {
        return {
          ...state,
          status: "completed",
        };
      }

      const nextState = applyEvent(state, nextEvent);

      return {
        ...nextState,
        currentEventIndex: nextIndex,
        status:
          nextState.status === "completed"
            ? "completed"
            : state.status === "playing"
              ? "playing"
              : "paused",
      };
    }

    case "STEP_BACKWARD": {
      if (state.currentEventIndex < 0) return state;

      return buildStateAtIndex(
        state.initialArray,
        state.events,
        state.currentEventIndex - 1
      );
    }

    case "RESET":
      return {
        ...state,
        array: [...state.initialArray],
        activeIndices: [],
        currentEventIndex: -1,
        status: "idle",
      };

    default:
      return state;
  }
}
