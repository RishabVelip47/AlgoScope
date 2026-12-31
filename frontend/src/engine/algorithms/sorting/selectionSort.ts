
import type {
  SimulationEvent,
  SimulationResult,
} from "../../../types/simulation";

export function selectionSort(input: number[]): SimulationResult {
  const arr = [...input];
  const events: SimulationEvent[] = [];
  let eventId = 0;

  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < arr.length; j++) {
      const currentMin = arr[minIndex];
      const currentValue = arr[j];

      events.push({
        id: eventId++,
        type: "compare",
        indices: [minIndex, j],
        explanation: `Comparing current minimum ${currentMin} with ${currentValue}`,
        codeLine: 4,
        variables: {
          i,
          j,
          minIndex,
          currentMin,
          currentValue,
        },
      });

      if (currentValue < currentMin) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      const first = arr[i];
      const second = arr[minIndex];

      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];

      events.push({
        id: eventId++,
        type: "swap",
        indices: [i, minIndex],
        explanation: `Swapped ${first} with ${second}. The smallest remaining element is now in position ${i}.`,
        codeLine: 7,
        variables: {
          i,
          minIndex,
          first,
          second,
        },
      });
    }
  }

  events.push({
    id: eventId++,
    type: "complete",
    explanation: "Selection Sort has finished sorting the array.",
    codeLine: 9,
  });

  return {
    initialArray: [...input],
    finalArray: arr,
    events,
  };
}
