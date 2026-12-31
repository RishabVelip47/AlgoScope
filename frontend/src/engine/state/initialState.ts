
import type { SimulationState, SimulationEvent } from "../../types/simulation";

export function createInitialState(
  initialArray: number[],
  events: SimulationEvent[] = []
): SimulationState {
  return {
    initialArray: [...initialArray],
    array: [...initialArray],
    events: [...events],
    activeIndices: [],
    currentEventIndex: -1,
    status: "idle",
  };
}
