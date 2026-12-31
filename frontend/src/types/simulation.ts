
export type SimulationEvent =
  | {
      id: number;
      type: "compare";
      indices: [number, number];
      explanation: string;
      codeLine?: number;
      variables?: Record<string, number | boolean | string>;
    }
  | {
      id: number;
      type: "swap";
      indices: [number, number];
      explanation: string;
      codeLine?: number;
      variables?: Record<string, number | boolean | string>;
    }
  | {
      id: number;
      type: "write";
      index: number;
      value: number;
      explanation: string;
      codeLine?: number;
      variables?: Record<string, number | boolean | string>;
    }
  | {
      id: number;
      type: "split";
      start: number;
      mid: number;
      end: number;
      depth: number;
      explanation: string;
      codeLine?: number;
      variables?: Record<string, number | boolean | string>;
    }
  | {
      id: number;
      type: "merge-start";
      start: number;
      mid: number;
      end: number;
      leftArray: number[];
      rightArray: number[];
      depth: number;
      explanation: string;
      codeLine?: number;
      variables?: Record<string, number | boolean | string>;
    }
  | {
      id: number;
      type: "merge-complete";
      start: number;
      end: number;
      depth: number;
      explanation: string;
      codeLine?: number;
      variables?: Record<string, number | boolean | string>;
    }
  | {
      id: number;
      type: "complete";
      explanation: string;
      codeLine?: number;
      variables?: Record<string, number | boolean | string>;
    };



export interface SimulationResult {
  initialArray: number[];
  finalArray: number[];
  events: SimulationEvent[];
}

export interface SimulationState {
  initialArray: number[];
  array: number[];
  events: SimulationEvent[];
  activeIndices: number[];
  currentEventIndex: number;
  status: "idle" | "playing" | "paused" | "completed";
}
export interface SimulationStats {
  comparisons: number;
  swaps: number;
  passesCompleted: number;
  progress: number;
}