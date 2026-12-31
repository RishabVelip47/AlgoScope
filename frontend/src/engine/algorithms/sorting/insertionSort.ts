
import type {
  SimulationEvent,
  SimulationResult,
} from "../../../types/simulation";

export function insertionSort(input: number[]): SimulationResult {
  const arr = [...input];
  const events: SimulationEvent[] = [];
  let eventId = 0;

  for (let i = 1; i < arr.length; i++) {
    let j = i;

    while (j > 0) {
      const current = arr[j];
      const previous = arr[j - 1];

      events.push({
        id: eventId++,
        type: "compare",
        indices: [j - 1, j],
        explanation: `Comparing ${previous} with ${current}.`,
        codeLine: 5,
        variables: {
          i,
          j,
          current,
          previous,
        },
      });

      if (previous > current) {
        [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];

        events.push({
          id: eventId++,
          type: "swap",
          indices: [j - 1, j],
          explanation: `Moving ${current} left because it is smaller than ${previous}.`,
          codeLine: 7,
          variables: {
            i,
            j,
            current,
            previous,
          },
        });

        j--;
      } else {
        break;
      }
    }
  }

  events.push({
    id: eventId++,
    type: "complete",
    explanation: "Insertion Sort has finished sorting the array.",
    codeLine: 11,
  });

  return {
    initialArray: [...input],
    finalArray: arr,
    events,
  };
}
