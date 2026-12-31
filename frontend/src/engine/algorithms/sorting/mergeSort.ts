
import type {
  SimulationEvent,
  SimulationResult,
} from "../../../types/simulation";

export function mergeSort(input: number[]): SimulationResult {
  const arr = [...input];
  const events: SimulationEvent[] = [];

  let eventId = 0;

function merge(
  start: number,
  mid: number,
  end: number,
  depth: number
) {
  const left = arr.slice(start, mid + 1);
  const right = arr.slice(mid + 1, end + 1);

  events.push({
    id: eventId++,
    type: "merge-start",
    start,
    mid,
    end,
    depth,
    leftArray: [...left],
    rightArray: [...right],
    explanation: `Merging the two sorted sections from index ${start} to ${end}.`,
    codeLine: 10,
    variables: {
      leftPointer: 0,
      rightPointer: 0,
      outputPointer: start,
      depth,
      start,
      mid,
      end,
    },
  });

  let i = 0;
  let j = 0;
  let k = start;

  // Compare elements from both subarrays.
  while (i < left.length && j < right.length) {
    const leftValue = left[i];
    const rightValue = right[j];

    events.push({
      id: eventId++,
      type: "compare",
      indices: [start + i, mid + 1 + j],
      explanation: `Comparing ${leftValue} from the left section with ${rightValue} from the right section.`,
      codeLine: 11,
      variables: {
        leftPointer: i,
        rightPointer: j,
        outputPointer: k,
        leftValue,
        rightValue,
        depth,
        start,
        mid,
        end,
      },
    });

    let selectedValue: number;

    if (leftValue <= rightValue) {
      selectedValue = leftValue;
      i++;
    } else {
      selectedValue = rightValue;
      j++;
    }

    arr[k] = selectedValue;

    events.push({
      id: eventId++,
      type: "write",
      index: k,
      value: selectedValue,
      explanation: `Writing ${selectedValue} into output position ${k}.`,
      codeLine: 12,
      variables: {
        leftPointer: i,
        rightPointer: j,
        outputPointer: k,
        depth,
        start,
        mid,
        end,
      },
    });

    k++;
  }

  // Copy remaining elements from the left subarray.
  while (i < left.length) {
    const value = left[i];

    arr[k] = value;
    i++;

    events.push({
      id: eventId++,
      type: "write",
      index: k,
      value,
      explanation: `Copying remaining left element ${value} into position ${k}.`,
      codeLine: 15,
      variables: {
        leftPointer: i,
        rightPointer: j,
        outputPointer: k,
        depth,
        start,
        mid,
        end,
      },
    });

    k++;
  }

  // Copy remaining elements from the right subarray.
  while (j < right.length) {
    const value = right[j];

    arr[k] = value;
    j++;

    events.push({
      id: eventId++,
      type: "write",
      index: k,
      value,
      explanation: `Copying remaining right element ${value} into position ${k}.`,
      codeLine: 18,
      variables: {
        leftPointer: i,
        rightPointer: j,
        outputPointer: k,
        depth,
        start,
        mid,
        end,
      },
    });

    k++;
  }

  events.push({
    id: eventId++,
    type: "merge-complete",
    start,
    end,
    depth,
    explanation: `The section from index ${start} to ${end} is now sorted.`,
    codeLine: 20,
  });
}


  function divide(start: number, end: number, depth: number) {
    if (start >= end) {
      return;
    }

    const mid = Math.floor((start + end) / 2);

    events.push({
      id: eventId++,
      type: "split",
      start,
      mid,
      end,
      depth,
      explanation: `Dividing the section [${start}, ${end}] into [${start}, ${mid}] and [${mid + 1}, ${end}].`,
      codeLine: 3,
    });

    divide(start, mid, depth + 1);
    divide(mid + 1, end, depth + 1);

    merge(start, mid, end, depth);
  }

  if (arr.length > 1) {
    divide(0, arr.length - 1, 0);
  }

  events.push({
    id: eventId++,
    type: "complete",
    explanation: "Merge Sort has successfully sorted the entire array.",
    codeLine: 22,
  });

  return {
    initialArray: [...input],
    finalArray: arr,
    events,
  };
}
