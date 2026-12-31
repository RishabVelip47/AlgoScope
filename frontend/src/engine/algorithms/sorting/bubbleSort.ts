
import type {
  SimulationEvent,
  SimulationResult,
} from "../../../types/simulation";

export function bubbleSort(input: number[]): SimulationResult {
  const arr = [...input];
  const events: SimulationEvent[] = [];

  let eventId = 0;

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {

      // Save the values before making any changes.
      const left = arr[j];
      const right = arr[j + 1];

      // Record comparison.
      events.push({
        id: eventId++,
        type: "compare",
        indices: [j, j + 1],
        explanation: `Comparing ${left} and ${right}`,
        codeLine: 3,
        variables: {
          i,
          j,
          left,
          right,
        },
      });

      // Swap if elements are in the wrong order.
      if (left > right) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        events.push({
          id: eventId++,
          type: "swap",
          indices: [j, j + 1],
          explanation: `Swapped ${left} and ${right} because ${left} > ${right}`,
          codeLine: 5,
          variables: {
            i,
            j,
            left,
            right,
          },
        });
      }
    }
  }

  events.push({
    id: eventId++,
    type: "complete",
    explanation: "Bubble Sort has finished sorting the array.",
    codeLine: 6,
  });

  return {
    initialArray: [...input],
    finalArray: arr,
    events,
  };
}
