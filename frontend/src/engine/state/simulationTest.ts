
import { createInitialState } from "./initialState";
import { simulationReducer } from "./simulationReducer";
import type { SimulationEvent } from "../../types/simulation";

const initialArray = [8, 3, 5, 1];

const events: SimulationEvent[] = [
  {
    id: 0,
    type: "compare",
    indices: [0, 1],
    explanation: "Compare 8 and 3",
  },
  {
    id: 1,
    type: "swap",
    indices: [0, 1],
    explanation: "Swap 8 and 3",
  },
  {
    id: 2,
    type: "complete",
    explanation: "Sorting completed",
  },
];

let state = createInitialState(initialArray, events);

console.log("Initial:", state.array);

state = simulationReducer(state, { type: "STEP_FORWARD" });
console.log("After compare:", state.array, state.activeIndices);

state = simulationReducer(state, { type: "STEP_FORWARD" });
console.log("After swap:", state.array);

state = simulationReducer(state, { type: "STEP_BACKWARD" });
console.log("After stepping backward:", state.array);

state = simulationReducer(state, { type: "RESET" });
console.log("After reset:", state.array);
