import type {
  SimulationEvent,
  SimulationResult,
} from "../../../types/simulation";

export function quickSort(input: number[]): SimulationResult {
  const arr = [...input];
  const events: SimulationEvent[] = [];

  let eventId = 0;

  function partition(low: number, high: number): number {
    // Select the last element as the pivot.
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      const current = arr[j];

      // Record comparison with the pivot.
      events.push({
        id: eventId++,
        type: "compare",
        indices: [j, high],
        explanation: `Comparing ${current} with pivot ${pivot}`,
        codeLine: 5,
        variables: {
          low,
          high,
          i,
          j,
          pivot,
          pivotIndex: high,
          current,
        },
      });

      // Move elements smaller than or equal to pivot to the left.
      if (current <= pivot) {
        i++;

        if (i !== j) {
          const left = arr[i];
          const right = arr[j];

          [arr[i], arr[j]] = [arr[j], arr[i]];

          events.push({
            id: eventId++,
            type: "swap",
            indices: [i, j],
            explanation: `Moved ${right} to the left of pivot ${pivot}`,
            codeLine: 7,
            variables: {
              low,
              high,
              i,
              j,
              pivot,
              pivotIndex: high,
              left,
              right,
            },
          });
        }
      }
    }

    // Place the pivot in its correct sorted position.
    const pivotPosition = i + 1;

    if (pivotPosition !== high) {
      const left = arr[pivotPosition];
      const right = arr[high];

      [arr[pivotPosition], arr[high]] = [
        arr[high],
        arr[pivotPosition],
      ];

      events.push({
        id: eventId++,
        type: "swap",
        indices: [pivotPosition, high],
        explanation: `Placed pivot ${pivot} at its correct position`,
        codeLine: 10,
        variables: {
          low,
          high,
          i: pivotPosition,
          j: high,
          pivot,
          pivotIndex: pivotPosition,
          left,
          right,
          pivotPlaced: true,
        },
      });
    }

    return pivotPosition;
  }

  function quickSortRecursive(low: number, high: number): void {
    if (low < high) {
      const pivotPosition = partition(low, high);

      // Sort the left partition.
      quickSortRecursive(low, pivotPosition - 1);

      // Sort the right partition.
      quickSortRecursive(pivotPosition + 1, high);
    }
  }

  if (arr.length > 1) {
    quickSortRecursive(0, arr.length - 1);
  }

  events.push({
    id: eventId++,
    type: "complete",
    explanation: "Quick Sort has finished sorting the array.",
    codeLine: 15,
  });

  return {
    initialArray: [...input],
    finalArray: arr,
    events,
  };
}